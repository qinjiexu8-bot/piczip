"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  EyeOff,
  FlipHorizontal2,
  ImageIcon,
  Plus,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Upload,
} from "lucide-react";
import {
  getPassportSpecCopy,
  passportSpecs,
  type PassportLocale,
  type PassportSpec,
} from "@/lib/passport-photo/specs";
import {
  evaluateBackground,
  exportCompliantDigitalJpeg,
  exportPrintable4x6Sheet,
  renderPassportCanvas,
  type BgCheckResult,
  type TransformState,
} from "@/lib/passport-photo/engine";

const uiCopy = {
  en: {
    specLabel: "Document preset",
    searchPlaceholder: "Search country, visa, or exam...",
    noMatches: "No matching presets",
    groupVisa: "Passport & Visa",
    groupExam: "Exams & National IDs",
    dropTitle: "Drop your portrait photo here",
    dropSub: "JPG, PNG, or WebP · Stays 100% on your device",
    chooseBtn: "Choose photo",
    changeBtn: "Change photo",
    dragHint: "Drag photo to align crown & chin inside the green guides",
    showGuides: "Guides",
    zoom: "Zoom",
    rotate: "Straighten",
    flip: "Flip",
    reset: "Reset",
    bgReplace: "Clean / replace background",
    bgColor: "Background",
    bgTolerance: "Strength",
    bgNote: "Best for plain or light walls. Adjust strength to clean shadows without touching hair.",
    checklistTitle: "Compliance checker",
    checks: {
      dimensions: "Exact dimensions",
      resolution: "Source sharpness",
      resolutionOk: "High enough for crisp output",
      resolutionLow: "Source smaller than target—may look soft",
      dpi: "Print resolution",
      size: "File size limit",
      bg: "Background lighting",
      bgOk: "Even & bright edges",
      bgWarn: "Dark or uneven edges—try background clean",
      privacy: "Privacy guarantee",
      privacyOk: "0 bytes uploaded (local browser)",
    },
    downloadDigital: "Download Digital JPG",
    downloadSheet: "Download 4×6 Print Sheet",
    exporting: "Generating...",
    guideCrown: "Crown zone",
    guideEye: "Eye line",
    guideChin: "Chin line",
    bgPresets: [
      { label: "White", hex: "#ffffff" },
      { label: "Light grey", hex: "#f2f4f7" },
      { label: "ID Blue", hex: "#438edb" },
      { label: "ID Red", hex: "#d93025" },
    ],
  },
  zh: {
    specLabel: "证件 / 签证规格",
    searchPlaceholder: "搜索国家、签证或考试（如 美国 / 申根 / 一寸）...",
    noMatches: "未找到匹配规格",
    groupVisa: "签证与护照",
    groupExam: "考试与证件照",
    dropTitle: "拖入或选择你的正面照片",
    dropSub: "支持 JPG、PNG、WebP · 100% 本地浏览器处理，绝不上传",
    chooseBtn: "选择照片",
    changeBtn: "更换照片",
    dragHint: "按住照片拖动，将头顶与下巴对齐到绿色官方参考线内",
    showGuides: "参考线",
    zoom: "缩放",
    rotate: "微调角度",
    flip: "镜像",
    reset: "重置",
    bgReplace: "背景提亮 / 换底色",
    bgColor: "背景色",
    bgTolerance: "柔和度",
    bgNote: "适合纯色或浅色墙面原图，调节柔和度可在去除阴影的同时保留发丝边缘。",
    checklistTitle: "6 项实时合规体检",
    checks: {
      dimensions: "输出像素规格",
      resolution: "原图清晰度",
      resolutionOk: "像素充足，导出清晰",
      resolutionLow: "原图偏小，放大后可能偏糊",
      dpi: "印刷分辨率头",
      size: "文件体积区间",
      bg: "背景光线与均匀度",
      bgOk: "边角明亮均匀",
      bgWarn: "背景偏暗或不均，建议开启换底提亮",
      privacy: "隐私安全",
      privacyOk: "0 字节上传服务器（纯本地）",
    },
    downloadDigital: "下载电子版 JPG",
    downloadSheet: "下载 4×6 寸打印拼版",
    exporting: "正在生成...",
    guideCrown: "头顶区间",
    guideEye: "眼睛基准线",
    guideChin: "下巴基准线",
    bgPresets: [
      { label: "纯白", hex: "#ffffff" },
      { label: "浅灰", hex: "#f2f4f7" },
      { label: "证件蓝", hex: "#438edb" },
      { label: "证件红", hex: "#d93025" },
    ],
  },
  es: {
    specLabel: "Formato de documento",
    searchPlaceholder: "Buscar país, visa o examen (ej. EE. UU., Schengen)...",
    noMatches: "Sin formatos coincidentes",
    groupVisa: "Pasaporte y Visa",
    groupExam: "Exámenes y Carnés",
    dropTitle: "Arrastra tu foto de retrato aquí",
    dropSub: "JPG, PNG o WebP · 100 % local en tu dispositivo",
    chooseBtn: "Elegir foto",
    changeBtn: "Cambiar foto",
    dragHint: "Arrastra la foto para alinear coronilla y barbilla en las guías verdes",
    showGuides: "Guías",
    zoom: "Zoom",
    rotate: "Enderezar",
    flip: "Voltear",
    reset: "Restablecer",
    bgReplace: "Limpiar / cambiar fondo",
    bgColor: "Fondo",
    bgTolerance: "Intensidad",
    bgNote: "Ideal para paredes lisas claras. Ajusta la intensidad para quitar sombras sin afectar el cabello.",
    checklistTitle: "Verificador de cumplimiento",
    checks: {
      dimensions: "Dimensiones exactas",
      resolution: "Nitidez de origen",
      resolutionOk: "Suficiente para salida nítida",
      resolutionLow: "Foto original pequeña; puede verse suave",
      dpi: "Resolución de impresión",
      size: "Límite de tamaño",
      bg: "Iluminación del fondo",
      bgOk: "Bordes claros y uniformes",
      bgWarn: "Bordes oscuros o desiguales; prueba limpiar fondo",
      privacy: "Privacidad garantizada",
      privacyOk: "0 bytes subidos (navegador local)",
    },
    downloadDigital: "Descargar JPG digital",
    downloadSheet: "Descargar hoja 4×6",
    exporting: "Generando...",
    guideCrown: "Zona superior",
    guideEye: "Línea de ojos",
    guideChin: "Línea de barbilla",
    bgPresets: [
      { label: "Blanco", hex: "#ffffff" },
      { label: "Gris claro", hex: "#f2f4f7" },
      { label: "Azul ID", hex: "#438edb" },
      { label: "Rojo ID", hex: "#d93025" },
    ],
  },
  ja: {
    specLabel: "証明写真の規格",
    searchPlaceholder: "国名・ビザ・試験名で検索（例: 日本 / 米国 / 35×45）...",
    noMatches: "一致する規格がありません",
    groupVisa: "パスポート・ビザ",
    groupExam: "試験・標準証明写真",
    dropTitle: "顔写真をここにドロップ",
    dropSub: "JPG・PNG・WebP 対応 · 100% ブラウザ内ローカル処理",
    chooseBtn: "写真を選択",
    changeBtn: "写真を変更",
    dragHint: "写真をドラッグして頭頂部とあごを緑色のガイド線内に合わせてください",
    showGuides: "ガイド線",
    zoom: "拡大",
    rotate: "傾き補正",
    flip: "反転",
    reset: "リセット",
    bgReplace: "背景を明るくする / 色を変更",
    bgColor: "背景色",
    bgTolerance: "強さ",
    bgNote: "無地や明るい壁の写真に最適です。髪の輪郭を保ちながら影を軽減できます。",
    checklistTitle: "6項目コンプライアンス診断",
    checks: {
      dimensions: "出力ピクセル規格",
      resolution: "元画像の解像度",
      resolutionOk: "鮮明な出力に十分な解像度",
      resolutionLow: "元画像が小さく拡大時にぼやける可能性",
      dpi: "印刷解像度ヘッダー",
      size: "ファイルサイズ上限",
      bg: "背景の明るさ・均一性",
      bgOk: "四隅が明るく均一です",
      bgWarn: "背景が暗め・ムラあり（背景補正推奨）",
      privacy: "プライバシー保護",
      privacyOk: "サーバー送信 0 バイト（完全ローカル）",
    },
    downloadDigital: "デジタル JPG を保存",
    downloadSheet: "4×6 印刷シートを保存",
    exporting: "作成中...",
    guideCrown: "頭頂部ゾーン",
    guideEye: "目の位置ライン",
    guideChin: "あごの位置ライン",
    bgPresets: [
      { label: "白", hex: "#ffffff" },
      { label: "淡いグレー", hex: "#f2f4f7" },
      { label: "証明青", hex: "#438edb" },
      { label: "証明赤", hex: "#d93025" },
    ],
  },
};

function defaultTransform(spec: PassportSpec): TransformState {
  return {
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    flipX: false,
    replaceBg: false,
    bgColor: spec.defaultBgHex,
    bgTolerance: 28,
  };
}

function triggerDownload(bytes: Uint8Array, filename: string) {
  const safeBytes = new Uint8Array(bytes.byteLength);
  safeBytes.set(bytes);
  const blob = new Blob([safeBytes], { type: "image/jpeg" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function PassportPhotoApp({
  locale,
  initialSlug,
  allowSpecSwitch = true,
}: {
  locale: PassportLocale;
  initialSlug: string;
  allowSpecSwitch?: boolean;
}) {
  const t = uiCopy[locale];
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const spec = useMemo(
    () => passportSpecs.find((s) => s.slug === selectedSlug) ?? passportSpecs[0],
    [selectedSlug],
  );
  const [transform, setTransform] = useState<TransformState>(() => defaultTransform(spec));
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [bgCheck, setBgCheck] = useState<BgCheckResult | null>(null);
  const [estimatedKb, setEstimatedKb] = useState<number | null>(null);
  const [busyMode, setBusyMode] = useState<"digital" | "sheet" | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const filteredSpecs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return passportSpecs;
    return passportSpecs.filter((item) => {
      const c = getPassportSpecCopy(item, locale);
      const hay = `${c.country} ${c.name} ${c.shortLabel} ${item.physicalLabel} ${item.slug}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, locale]);

  // Sync background default when user switches document spec
  const handleSpecChange = (newSlug: string) => {
    setSelectedSlug(newSlug);
    const next = passportSpecs.find((s) => s.slug === newSlug) ?? passportSpecs[0];
    setTransform((prev) => ({ ...prev, offsetX: 0, offsetY: 0, bgColor: next.defaultBgHex }));
    setMenuOpen(false);
    setSearchQuery("");
  };

  const loadFile = useCallback((file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setImageEl(img);
      setTransform(defaultTransform(spec));
    };
    img.src = url;
  }, [spec]);

  // Redraw canvas & run live background + byte-size estimation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageEl) return;
    renderPassportCanvas(canvas, imageEl, spec, transform);
    setBgCheck(evaluateBackground(canvas));

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const { bytes } = await exportCompliantDigitalJpeg(canvas, spec);
        if (!cancelled) setEstimatedKb(Math.round((bytes.byteLength / 1024) * 10) / 10);
      } catch {
        if (!cancelled) setEstimatedKb(null);
      }
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [imageEl, spec, transform]);

  const sourceSharpOk = useMemo(() => {
    if (!imageEl) return true;
    const coverScale = Math.max(spec.widthPx / imageEl.naturalWidth, spec.heightPx / imageEl.naturalHeight);
    const effectiveScale = coverScale * transform.zoom;
    return effectiveScale <= 1.25;
  }, [imageEl, spec, transform.zoom]);

  const sizeLimitText = spec.minKb
    ? `${spec.minKb}–${spec.maxKb} KB`
    : `≤ ${spec.maxKb} KB`;

  const sizeOk = useMemo(() => {
    if (estimatedKb === null) return true;
    const belowMax = estimatedKb <= spec.maxKb;
    const aboveMin = spec.minKb ? estimatedKb >= spec.minKb : true;
    return belowMax && aboveMin;
  }, [estimatedKb, spec]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!imageEl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: transform.offsetX,
      origY: transform.offsetY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = spec.widthPx / Math.max(1, rect.width);
    const scaleY = spec.heightPx / Math.max(1, rect.height);
    const dx = (e.clientX - dragRef.current.startX) * scaleX;
    const dy = (e.clientY - dragRef.current.startY) * scaleY;
    setTransform((prev) => ({
      ...prev,
      offsetX: Math.round(dragRef.current!.origX + dx),
      offsetY: Math.round(dragRef.current!.origY + dy),
    }));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleDownloadDigital = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageEl) return;
    setBusyMode("digital");
    try {
      renderPassportCanvas(canvas, imageEl, spec, transform);
      const { bytes } = await exportCompliantDigitalJpeg(canvas, spec);
      triggerDownload(bytes, `piczip-${spec.slug}-${spec.widthPx}x${spec.heightPx}.jpg`);
    } finally {
      setBusyMode(null);
    }
  };

  const handleDownloadSheet = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageEl) return;
    setBusyMode("sheet");
    try {
      renderPassportCanvas(canvas, imageEl, spec, transform);
      const { bytes, count } = await exportPrintable4x6Sheet(canvas, spec);
      triggerDownload(bytes, `piczip-${spec.slug}-4x6-print-${count}x.jpg`);
    } finally {
      setBusyMode(null);
    }
  };

  // Official guide percentages for SVG overlay
  const crownTopPct = Math.max(6, Math.round((100 - spec.headMaxPct) / 2) - 4);
  const chinBottomPct = Math.min(92, crownTopPct + Math.round((spec.headMinPct + spec.headMaxPct) / 2));

  return (
    <section className="passport-app-card" aria-label={getPassportSpecCopy(spec, locale).name}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(e) => {
          loadFile(e.target.files?.[0]);
          e.currentTarget.value = "";
        }}
      />

      {allowSpecSwitch ? (
        <div className="passport-spec-bar">
          <span className="passport-spec-label" id="passport-spec-label">{t.specLabel}</span>
          <div className="passport-combobox" ref={menuRef}>
            <button
              type="button"
              className={`passport-combo-trigger ${menuOpen ? "is-open" : ""}`}
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              aria-labelledby="passport-spec-label"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="passport-combo-value">
                <strong>{getPassportSpecCopy(spec, locale).name}</strong>
                <small>{spec.physicalLabel}</small>
              </span>
              <ChevronDown size={16} className="passport-combo-chevron" aria-hidden="true" />
            </button>

            {menuOpen ? (
              <div className="passport-combo-popover" role="listbox" aria-labelledby="passport-spec-label">
                <div className="passport-combo-search">
                  <Search size={14} aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    autoFocus
                  />
                </div>
                <div className="passport-combo-list">
                  {(["visa", "exam"] as const).map((cat) => {
                    const groupItems = filteredSpecs.filter((s) => s.category === cat);
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={cat} className="passport-combo-group">
                        <div className="passport-combo-group-title">
                          {cat === "visa" ? t.groupVisa : t.groupExam}
                        </div>
                        {groupItems.map((item) => {
                          const active = item.slug === selectedSlug;
                          return (
                            <button
                              key={item.slug}
                              type="button"
                              role="option"
                              aria-selected={active}
                              className={`passport-combo-option ${active ? "is-selected" : ""}`}
                              onClick={() => handleSpecChange(item.slug)}
                            >
                              <span className="passport-combo-option-main">
                                <strong>{getPassportSpecCopy(item, locale).name}</strong>
                                <small>{item.physicalLabel}</small>
                              </span>
                              <span className="passport-combo-option-meta">
                                {item.widthPx}×{item.heightPx}px
                              </span>
                              {active ? <Check size={15} className="passport-combo-check" aria-hidden="true" /> : null}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                  {filteredSpecs.length === 0 ? (
                    <p className="passport-combo-empty">{t.noMatches}</p>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
          <span className="passport-spec-pill">
            {spec.widthPx}×{spec.heightPx}px · {spec.dpi} DPI · {sizeLimitText}
          </span>
        </div>
      ) : null}

      <div className="passport-workspace">
        {/* Left: Dropzone or Interactive Frame */}
        <div className="passport-stage-col">
          {!imageEl ? (
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingFile(false);
                loadFile(e.dataTransfer.files?.[0]);
              }}
              className={`dropzone passport-dropzone ${isDraggingFile ? "is-dragging" : ""}`}
            >
              <span>
                <span className="file-art" aria-hidden="true">
                  <ImageIcon strokeWidth={1.1} />
                  <ImageIcon strokeWidth={1.1} />
                </span>
                <span className="drop-title">{t.dropTitle}</span>
                <span className="drop-description">{t.dropSub}</span>
                <span className="choose-button">
                  <Plus size={15} />
                  {t.chooseBtn}
                </span>
              </span>
            </div>
          ) : (
            <div className="passport-preview-wrap">
              <div className="passport-preview-toolbar">
                <span className="passport-drag-hint">{t.dragHint}</span>
                <div className="passport-toolbar-btns">
                  <button
                    type="button"
                    className="passport-mini-btn"
                    onClick={() => setShowGuides((v) => !v)}
                    aria-pressed={showGuides}
                  >
                    {showGuides ? <Eye size={14} /> : <EyeOff size={14} />}
                    {t.showGuides}
                  </button>
                  <button
                    type="button"
                    className="passport-mini-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={14} />
                    {t.changeBtn}
                  </button>
                </div>
              </div>

              <div
                className="passport-canvas-frame"
                style={{ aspectRatio: `${spec.widthPx} / ${spec.heightPx}` }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                <canvas ref={canvasRef} className="passport-canvas" />
                {showGuides ? (
                  <svg
                    className="passport-guides"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {/* Center vertical line */}
                    <line x1="50" y1="0" x2="50" y2="100" stroke="#087f6b" strokeWidth="0.4" strokeDasharray="2 2" opacity="0.65" />
                    {/* Crown top line */}
                    <line x1="0" y1={crownTopPct} x2="100" y2={crownTopPct} stroke="#0a8f76" strokeWidth="0.6" strokeDasharray="3 2" />
                    {/* Eye level line */}
                    <line x1="0" y1={spec.eyeFromTopPct} x2="100" y2={spec.eyeFromTopPct} stroke="#0a8f76" strokeWidth="0.55" strokeDasharray="1.5 1.5" opacity="0.85" />
                    {/* Chin line */}
                    <line x1="0" y1={chinBottomPct} x2="100" y2={chinBottomPct} stroke="#0a8f76" strokeWidth="0.6" strokeDasharray="3 2" />
                    {/* Oval silhouette */}
                    <ellipse
                      cx="50"
                      cy={(crownTopPct + chinBottomPct) / 2}
                      rx="24"
                      ry={(chinBottomPct - crownTopPct) / 2}
                      fill="none"
                      stroke="#0a8f76"
                      strokeWidth="0.7"
                      opacity="0.85"
                    />
                  </svg>
                ) : null}
              </div>

              <div className="passport-controls-grid">
                <label className="passport-slider-field">
                  <span>{t.zoom} ({Math.round(transform.zoom * 100)}%)</span>
                  <input
                    type="range"
                    min={0.6}
                    max={2.6}
                    step={0.02}
                    value={transform.zoom}
                    onChange={(e) => setTransform((p) => ({ ...p, zoom: Number(e.target.value) }))}
                  />
                </label>

                <label className="passport-slider-field">
                  <span>{t.rotate} ({transform.rotation}°)</span>
                  <input
                    type="range"
                    min={-15}
                    max={15}
                    step={0.5}
                    value={transform.rotation}
                    onChange={(e) => setTransform((p) => ({ ...p, rotation: Number(e.target.value) }))}
                  />
                </label>

                <div className="passport-quick-actions">
                  <button
                    type="button"
                    className="passport-mini-btn"
                    onClick={() => setTransform((p) => ({ ...p, flipX: !p.flipX }))}
                  >
                    <FlipHorizontal2 size={14} />
                    {t.flip}
                  </button>
                  <button
                    type="button"
                    className="passport-mini-btn"
                    onClick={() => setTransform(defaultTransform(spec))}
                  >
                    <RotateCcw size={14} />
                    {t.reset}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Compliance Checker + Background Clean + Export */}
        <div className="passport-side-col">
          <div className="passport-checklist">
            <h2 className="passport-panel-title">
              <ShieldCheck size={17} aria-hidden="true" />
              {t.checklistTitle}
            </h2>
            <ul>
              <li data-ok="true">
                <CheckCircle2 size={15} aria-hidden="true" />
                <div>
                  <strong>{t.checks.dimensions}</strong>
                  <span>{spec.widthPx} × {spec.heightPx} px ({spec.physicalLabel})</span>
                </div>
              </li>
              <li data-ok={sourceSharpOk ? "true" : "warn"}>
                {sourceSharpOk ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertTriangle size={15} aria-hidden="true" />}
                <div>
                  <strong>{t.checks.resolution}</strong>
                  <span>{sourceSharpOk ? t.checks.resolutionOk : t.checks.resolutionLow}</span>
                </div>
              </li>
              <li data-ok="true">
                <CheckCircle2 size={15} aria-hidden="true" />
                <div>
                  <strong>{t.checks.dpi}</strong>
                  <span>{spec.dpi} DPI JFIF header</span>
                </div>
              </li>
              <li data-ok={sizeOk ? "true" : "warn"}>
                {sizeOk ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertTriangle size={15} aria-hidden="true" />}
                <div>
                  <strong>{t.checks.size}</strong>
                  <span>
                    {estimatedKb !== null ? `${estimatedKb} KB / ${sizeLimitText}` : sizeLimitText}
                  </span>
                </div>
              </li>
              <li data-ok={!bgCheck || bgCheck.status === "pass" ? "true" : "warn"}>
                {!bgCheck || bgCheck.status === "pass" ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertTriangle size={15} aria-hidden="true" />}
                <div>
                  <strong>{t.checks.bg}</strong>
                  <span>{!bgCheck || bgCheck.status === "pass" ? t.checks.bgOk : t.checks.bgWarn}</span>
                </div>
              </li>
              <li data-ok="true">
                <CheckCircle2 size={15} aria-hidden="true" />
                <div>
                  <strong>{t.checks.privacy}</strong>
                  <span>{t.checks.privacyOk}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="passport-bg-box">
            <label className="passport-bg-toggle">
              <input
                type="checkbox"
                checked={transform.replaceBg}
                disabled={!imageEl}
                onChange={(e) => setTransform((p) => ({ ...p, replaceBg: e.target.checked }))}
              />
              <span>{t.bgReplace}</span>
            </label>
            {transform.replaceBg ? (
              <div className="passport-bg-controls">
                <div className="passport-swatches" role="group" aria-label={t.bgColor}>
                  {t.bgPresets.map((swatch) => (
                    <button
                      key={swatch.hex}
                      type="button"
                      aria-pressed={transform.bgColor === swatch.hex}
                      onClick={() => setTransform((p) => ({ ...p, bgColor: swatch.hex }))}
                    >
                      <span className="swatch-dot" style={{ background: swatch.hex }} />
                      {swatch.label}
                    </button>
                  ))}
                </div>
                <label className="passport-slider-field">
                  <span>{t.bgTolerance}: {transform.bgTolerance}</span>
                  <input
                    type="range"
                    min={10}
                    max={75}
                    value={transform.bgTolerance}
                    onChange={(e) => setTransform((p) => ({ ...p, bgTolerance: Number(e.target.value) }))}
                  />
                </label>
                <p className="field-hint">{t.bgNote}</p>
              </div>
            ) : null}
          </div>

          <div className="passport-export-actions">
            <button
              type="button"
              className="primary-button"
              disabled={!imageEl || busyMode !== null}
              onClick={() => void handleDownloadDigital()}
            >
              <Download size={15} />
              {busyMode === "digital" ? t.exporting : t.downloadDigital}
            </button>
            <button
              type="button"
              className="secondary-button"
              disabled={!imageEl || busyMode !== null}
              onClick={() => void handleDownloadSheet()}
            >
              <Printer size={15} />
              {busyMode === "sheet" ? t.exporting : t.downloadSheet}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
