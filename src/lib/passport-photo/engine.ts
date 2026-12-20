import type { PassportSpec } from "./specs";

export type TransformState = {
  zoom: number; // 1 = cover fit
  offsetX: number; // px in output space
  offsetY: number; // px in output space
  rotation: number; // degrees -15..15
  flipX: boolean;
  replaceBg: boolean;
  bgColor: string;
  bgTolerance: number; // 10..80
};

export type BgCheckResult = {
  status: "pass" | "warn";
  avgLuma: number;
  variance: number;
};

/**
 * Patches the JPEG JFIF APP0 density header to exact DPI (e.g. 300 DPI)
 * so strict government/exam portals (India PAN, Visa) validate DPI cleanly.
 */
export function setJpegDpi(jpegBytes: Uint8Array, dpi: number): Uint8Array {
  if (jpegBytes.length < 20 || jpegBytes[0] !== 0xff || jpegBytes[1] !== 0xd8) {
    return jpegBytes;
  }
  const hi = (dpi >> 8) & 0xff;
  const lo = dpi & 0xff;

  // Check if APP0 JFIF marker already exists at byte 2
  if (
    jpegBytes[2] === 0xff &&
    jpegBytes[3] === 0xe0 &&
    jpegBytes[6] === 0x4a && // 'J'
    jpegBytes[7] === 0x46 && // 'F'
    jpegBytes[8] === 0x49 && // 'I'
    jpegBytes[9] === 0x46 && // 'F'
    jpegBytes[10] === 0x00
  ) {
    const out = new Uint8Array(jpegBytes);
    out[13] = 1; // units = dots per inch
    out[14] = hi;
    out[15] = lo;
    out[16] = hi;
    out[17] = lo;
    return out;
  }

  // Otherwise insert a fresh 18-byte JFIF APP0 segment right after SOI (0xFFD8)
  const app0 = new Uint8Array([
    0xff, 0xe0, 0x00, 0x10,
    0x4a, 0x46, 0x49, 0x46, 0x00,
    0x01, 0x01,
    0x01, // dots per inch
    hi, lo, hi, lo,
    0x00, 0x00,
  ]);
  const out = new Uint8Array(jpegBytes.length + app0.length);
  out.set(jpegBytes.subarray(0, 2), 0);
  out.set(app0, 2);
  out.set(jpegBytes.subarray(2), 2 + app0.length);
  return out;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Flood-fills background pixels starting from top/side corners that match
 * the sampled corner background color within tolerance, with soft edge feathering.
 */
function applyLocalBackgroundReplace(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  targetHex: string,
  tolerance: number,
) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  // Sample top-left & top-right corner average as reference background color
  const samplePoints = [
    [4, 4],
    [width - 5, 4],
    [Math.floor(width * 0.25), 4],
    [Math.floor(width * 0.75), 4],
  ];
  let refR = 0;
  let refG = 0;
  let refB = 0;
  for (const [x, y] of samplePoints) {
    const idx = (y * width + x) * 4;
    refR += data[idx];
    refG += data[idx + 1];
    refB += data[idx + 2];
  }
  refR /= samplePoints.length;
  refG /= samplePoints.length;
  refB /= samplePoints.length;

  const [tr, tg, tb] = hexToRgb(targetHex);
  const hardDist = tolerance * 1.65;
  const softDist = hardDist * 1.45;

  // BFS flood fill from top & upper-side edges so we don't accidentally erase light shirts/eyes
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const enqueue = (x: number, y: number) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const p = y * width + x;
    if (visited[p]) return;
    visited[p] = 1;
    queue[tail++] = p;
  };

  for (let x = 0; x < width; x++) enqueue(x, 0);
  for (let y = 0; y < Math.floor(height * 0.72); y++) {
    enqueue(0, y);
    enqueue(width - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const idx = p * 4;
    const dr = data[idx] - refR;
    const dg = data[idx + 1] - refG;
    const db = data[idx + 2] - refB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);

    if (dist <= softDist) {
      const alpha = dist <= hardDist ? 1 : 1 - (dist - hardDist) / (softDist - hardDist);
      data[idx] = Math.round(data[idx] * (1 - alpha) + tr * alpha);
      data[idx + 1] = Math.round(data[idx + 1] * (1 - alpha) + tg * alpha);
      data[idx + 2] = Math.round(data[idx + 2] * (1 - alpha) + tb * alpha);

      if (dist <= hardDist) {
        const x = p % width;
        const y = (p - x) / width;
        enqueue(x + 1, y);
        enqueue(x - 1, y);
        enqueue(x, y + 1);
        enqueue(x, y - 1);
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

/**
 * Renders the cropped/transformed passport photo onto a target canvas.
 */
export function renderPassportCanvas(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  spec: PassportSpec,
  transform: TransformState,
) {
  canvas.width = spec.widthPx;
  canvas.height = spec.heightPx;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = transform.bgColor || spec.defaultBgHex;
  ctx.fillRect(0, 0, spec.widthPx, spec.heightPx);

  const coverScale = Math.max(spec.widthPx / image.naturalWidth, spec.heightPx / image.naturalHeight);
  const drawScale = coverScale * transform.zoom;

  ctx.save();
  ctx.translate(spec.widthPx / 2 + transform.offsetX, spec.heightPx / 2 + transform.offsetY);
  ctx.rotate((transform.rotation * Math.PI) / 180);
  if (transform.flipX) ctx.scale(-1, 1);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    image,
    (-image.naturalWidth * drawScale) / 2,
    (-image.naturalHeight * drawScale) / 2,
    image.naturalWidth * drawScale,
    image.naturalHeight * drawScale,
  );
  ctx.restore();

  if (transform.replaceBg) {
    applyLocalBackgroundReplace(ctx, spec.widthPx, spec.heightPx, transform.bgColor, transform.bgTolerance);
  }
}

/**
 * Samples top/corner edge pixels to check background brightness & uniformity.
 */
export function evaluateBackground(canvas: HTMLCanvasElement): BgCheckResult {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { status: "pass", avgLuma: 245, variance: 0 };
  const w = canvas.width;
  const h = canvas.height;
  const pts: Array<[number, number]> = [
    [6, 6],
    [w - 7, 6],
    [Math.floor(w * 0.2), 6],
    [Math.floor(w * 0.8), 6],
    [6, Math.floor(h * 0.25)],
    [w - 7, Math.floor(h * 0.25)],
  ];
  const lumas: number[] = [];
  for (const [x, y] of pts) {
    const px = ctx.getImageData(x, y, 1, 1).data;
    lumas.push(0.299 * px[0] + 0.587 * px[1] + 0.114 * px[2]);
  }
  const avg = lumas.reduce((a, b) => a + b, 0) / lumas.length;
  const variance = Math.sqrt(lumas.reduce((s, v) => s + (v - avg) ** 2, 0) / lumas.length);
  const status = avg >= 185 && variance <= 28 ? "pass" : "warn";
  return { status, avgLuma: Math.round(avg), variance: Math.round(variance) };
}

async function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", quality),
  );
  if (!blob) throw new Error("Failed to encode JPEG");
  return new Uint8Array(await blob.arrayBuffer());
}

/**
 * Encodes the passport canvas to a 300 DPI JPEG targeting [minKb, maxKb] via binary search.
 */
export async function exportCompliantDigitalJpeg(
  canvas: HTMLCanvasElement,
  spec: PassportSpec,
): Promise<{ bytes: Uint8Array; quality: number }> {
  // Leave a slight safety margin for decimal-KB portals (e.g. 50,000 bytes for 50KB)
  const maxBytes = Math.floor(spec.maxKb * 990);
  const minBytes = spec.minKb ? Math.ceil(spec.minKb * 1024) : 0;

  let bestBytes = setJpegDpi(await canvasToJpegBytes(canvas, 0.92), spec.dpi);
  let bestQuality = 92;

  if (bestBytes.byteLength <= maxBytes && bestBytes.byteLength >= minBytes) {
    return { bytes: bestBytes, quality: bestQuality };
  }

  if (bestBytes.byteLength > maxBytes) {
    let low = 0.25;
    let high = 0.92;
    let chosen: Uint8Array | null = null;
    let chosenQ = 75;

    for (let i = 0; i < 7; i++) {
      const mid = (low + high) / 2;
      const candidate = setJpegDpi(await canvasToJpegBytes(canvas, mid), spec.dpi);
      if (candidate.byteLength <= maxBytes) {
        chosen = candidate;
        chosenQ = Math.round(mid * 100);
        low = mid;
      } else {
        high = mid;
      }
    }
    if (chosen) {
      bestBytes = chosen;
      bestQuality = chosenQ;
    } else {
      bestBytes = setJpegDpi(await canvasToJpegBytes(canvas, 0.25), spec.dpi);
      bestQuality = 25;
    }
  } else if (bestBytes.byteLength < minBytes) {
    bestBytes = setJpegDpi(await canvasToJpegBytes(canvas, 0.98), spec.dpi);
    bestQuality = 98;
  }

  return { bytes: bestBytes, quality: bestQuality };
}

/**
 * Generates a standard 4×6 inch (1800×1200 px @ 300 DPI) printable sheet
 * tiled with as many exact-scale passport photos as fit cleanly, with cut marks.
 */
export async function exportPrintable4x6Sheet(
  photoCanvas: HTMLCanvasElement,
  spec: PassportSpec,
): Promise<{ bytes: Uint8Array; count: number }> {
  const sheetW = 1800; // 6 in × 300 DPI
  const sheetH = 1200; // 4 in × 300 DPI
  const tileW = Math.round((spec.widthMm / 25.4) * 300);
  const tileH = Math.round((spec.heightMm / 25.4) * 300);
  const gap = 24;

  const cols = Math.max(1, Math.floor((sheetW - gap) / (tileW + gap)));
  const rows = Math.max(1, Math.floor((sheetH - gap) / (tileH + gap)));

  const totalW = cols * tileW + (cols - 1) * gap;
  const totalH = rows * tileH + (rows - 1) * gap;
  const startX = Math.floor((sheetW - totalW) / 2);
  const startY = Math.floor((sheetH - totalH) / 2);

  const sheet = document.createElement("canvas");
  sheet.width = sheetW;
  sheet.height = sheetH;
  const ctx = sheet.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, sheetW, sheetH);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (tileW + gap);
      const y = startY + r * (tileH + gap);
      ctx.drawImage(photoCanvas, x, y, tileW, tileH);
      ctx.strokeRect(x, y, tileW, tileH);
    }
  }

  const raw = await canvasToJpegBytes(sheet, 0.94);
  return { bytes: setJpegDpi(raw, 300), count: cols * rows };
}
