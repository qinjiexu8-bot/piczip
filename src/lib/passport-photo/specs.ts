import { intlPassportCopy } from "./intl-specs";

export const passportLocales = ["en", "zh", "es", "ja"] as const;
export type PassportLocale = (typeof passportLocales)[number];
export type BasePassportLocale = "en" | "zh";

export function isPassportLocale(value: string): value is PassportLocale {
  return (passportLocales as readonly string[]).includes(value);
}

export type PassportSpecCopy = {
  country: string;
  name: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  backgroundLabel: string;
  sizeNote: string;
  steps: [string, string, string];
  tips: Array<{ heading: string; body: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export type PassportSpec = {
  slug: string;
  category: "visa" | "exam";
  widthMm: number;
  heightMm: number;
  physicalLabel: string;
  widthPx: number;
  heightPx: number;
  dpi: number;
  maxKb: number;
  minKb?: number;
  headMinPct: number;
  headMaxPct: number;
  eyeFromTopPct: number;
  defaultBgHex: string;
  copy: Record<BasePassportLocale, PassportSpecCopy>;
};

export const passportSpecs: PassportSpec[] = [
  {
    slug: "us-passport",
    category: "visa",
    widthMm: 50.8,
    heightMm: 50.8,
    physicalLabel: "2 × 2 in (51 × 51 mm)",
    widthPx: 600,
    heightPx: 600,
    dpi: 300,
    maxKb: 240,
    headMinPct: 50,
    headMaxPct: 69,
    eyeFromTopPct: 38,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "United States",
        name: "US Passport Photo (2×2 in)",
        shortLabel: "US Passport",
        metaTitle: "US Passport Photo Maker & Checker (2×2 in, 600×600px, Free Local)",
        metaDescription:
          "Make and check a compliant 2×2 inch (600×600px, 300 DPI) US passport photo locally in your browser without uploading. Export digital JPG or 4×6 printable sheet.",
        h1: "US Passport Photo Maker & Compliance Checker",
        intro:
          "Crop, align head height (50%–69%), verify 600×600px / 300 DPI compliance, and export a digital JPG or 4×6 print sheet—100% locally in your browser with zero uploads.",
        backgroundLabel: "Plain white or off-white",
        sizeNote: "2×2 inch square; head height 1 to 1-3/8 inches (50%–69% of frame).",
        steps: [
          "Drop a well-lit front-facing photo against a plain light wall (no glasses or shadows).",
          "Drag and zoom so your crown sits between the top green guides and your chin meets the bottom guide.",
          "Check the 6-point compliance panel, then download the 600×600px 300 DPI digital JPG or 4×6 printable sheet.",
        ],
        tips: [
          { heading: "No eyeglasses allowed", body: "Since 2016, U.S. Department of State rejects passport photos with eyeglasses, even without glare." },
          { heading: "Neutral expression & even light", body: "Face the window directly so neither side of your face or neck casts a dark shadow on the background." },
          { heading: "Print at 4×6 for pennies", body: "Download the 4×6 inch sheet (6 photos at 300 DPI) and print it as a standard 4×6 photo at CVS, Walgreens, or Walmart." },
        ],
        faqs: [
          { question: "What are the exact US passport photo pixel dimensions?", answer: "Digital US passport photos must be square, between 600×600 and 1200×1200 pixels. PicZip exports an exact 600×600px, 300 DPI JPG under 240KB." },
          { question: "Are my passport photos uploaded to a server?", answer: "No. Everything runs strictly in your browser using local Canvas processing. Your face photo never leaves your device." },
          { question: "How many 2×2 photos fit on the 4×6 printable sheet?", answer: "Six 2×2 inch photos fit cleanly on one 4×6 inch (1800×1200px @ 300 DPI) print sheet with light cutting guides." },
        ],
      },
      zh: {
        country: "美国",
        name: "美国护照照片 (2×2 英寸)",
        shortLabel: "美国护照",
        metaTitle: "美国护照照片在线制作与合规检测（2×2 英寸 / 600×600px 本地免费）",
        metaDescription:
          "免费在浏览器本地制作并检测美国护照 2×2 英寸（600×600px、300 DPI、纯白底）照片，不上传服务器，支持电子版 JPG 与 4×6 寸 6 连打印版导出。",
        h1: "美国护照照片制作与合规检测（2×2 英寸）",
        intro:
          "按美国国务院官方标准（600×600 像素、头高占比 50%–69%、纯白底、300 DPI）本地对齐并导出电子版或 4×6 寸打印排版图，全程不上传原图。",
        backgroundLabel: "纯白或接近纯白",
        sizeNote: "2×2 英寸正方形；头顶到下巴占画面高度 50%–69%。",
        steps: [
          "拖入正面免冠、光线均匀的清晰照片（请勿佩戴任何眼镜）。",
          "拖动并缩放画面，使头顶和下巴落在半透明官方绿色引导线区间内。",
          "确认右侧 6 项合规检测通过，一键下载 600×600px 电子版或 4×6 寸打印拼版。",
        ],
        tips: [
          { heading: "严禁佩戴眼镜", body: "美国护照照片不允许佩戴任何框架或无框眼镜（即使无反光也会被拒）。" },
          { heading: "避免背景阴影", body: "拍摄时面对自然光源并离白墙保持 50cm 距离，可大幅减少颈部和耳后阴影。" },
          { heading: "4×6 寸拼版省钱打印", body: "导出 4×6 寸（6 张一版）300 DPI 拼版图，直接去药店或冲印店按普通照片打印即可。" },
        ],
        faqs: [
          { question: "美国护照电子版需要多少像素？", answer: "要求正方形 600×600 到 1200×1200 像素、体积不超过 240KB。本页默认输出精确的 600×600px、300 DPI JPG。" },
          { question: "上传护照照片会泄露隐私吗？", answer: "不会。所有裁切、检测与导出都在你本机浏览器内存中完成，不经过任何服务器。" },
          { question: "4×6 寸打印版包含几张照片？", answer: "标准 4×6 英寸（1800×1200px @ 300 DPI）纸张可整齐排列 6 张 2×2 英寸照片并附带裁剪线。" },
        ],
      },
    },
  },
  {
    slug: "us-dv-lottery",
    category: "visa",
    widthMm: 50.8,
    heightMm: 50.8,
    physicalLabel: "2 × 2 in (600 × 600 px)",
    widthPx: 600,
    heightPx: 600,
    dpi: 300,
    maxKb: 240,
    headMinPct: 50,
    headMaxPct: 69,
    eyeFromTopPct: 38,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "United States",
        name: "US DV Lottery Photo (Green Card)",
        shortLabel: "US DV Lottery",
        metaTitle: "DV Lottery Photo Checker & Maker (600×600px, Under 240KB, Free)",
        metaDescription:
          "Check and resize your US Diversity Visa (DV Lottery / Green Card) photo to exact 600×600px JPEG under 240KB locally in your browser without uploading.",
        h1: "US DV Lottery (Green Card) Photo Checker & Maker",
        intro:
          "Prepare a compliant Diversity Visa photo—exact 600×600 pixels, sRGB JPEG under 240KB, 50%–69% head height, plain white background—100% locally in your browser.",
        backgroundLabel: "Plain white or off-white",
        sizeNote: "Strict 600×600px JPEG, max 240KB, taken within the last 6 months.",
        steps: [
          "Select a recent, unedited portrait with neutral expression and even lighting.",
          "Align your head height (50%–69%) and eye level using the official DV Lottery guide overlay.",
          "Verify all 6 checks pass (600×600px and ≤ 240KB) and download your compliant JPEG.",
        ],
        tips: [
          { heading: "Never reuse last year's photo", body: "Submitting the same photo from a previous DV Lottery entry causes automatic disqualification." },
          { heading: "Strict 240KB ceiling", body: "The DV entry portal rejects files over 240KB. PicZip automatically tunes JPEG quality just below 240KB." },
          { heading: "Avoid heavy filters or AI retouching", body: "Do not alter facial features or skin texture; only crop, size, and ensure clean lighting." },
        ],
        faqs: [
          { question: "What are the exact DV Lottery photo requirements?", answer: "JPEG format, 600×600 pixels (square), file size ≤ 240KB, head height between 50% and 69% of image height, eyes between 56% and 69% from the bottom, plain white background." },
          { question: "Does PicZip compress below 240KB automatically?", answer: "Yes. Our local binary-search encoder keeps maximum visual sharpness while staying strictly under 240KB." },
          { question: "Is my Green Card photo stored anywhere?", answer: "No. Everything executes locally inside your browser with zero server uploads." },
        ],
      },
      zh: {
        country: "美国",
        name: "美国绿卡抽签照片 (DV Lottery)",
        shortLabel: "美国 DV 抽签",
        metaTitle: "美国绿卡抽签 DV Lottery 照片合规检测与制作（600×600px / ≤240KB）",
        metaDescription:
          "免费在浏览器本地制作并检测美国 DV 绿卡抽签照片：精确 600×600 像素、不超过 240KB JPG、头高 50%–69% 纯白底，绝不上传服务器。",
        h1: "美国绿卡抽签（DV Lottery）照片检测与制作",
        intro:
          "严格匹配美国 DV 抽签官方要求：600×600 像素正方形、JPG 不超过 240KB、头高占比 50%–69%、纯白背景，全程本地浏览器处理。",
        backgroundLabel: "纯白或浅米白",
        sizeNote: "严格 600×600px、≤ 240KB 的 JPG，须为近 6 个月拍摄。",
        steps: [
          "选取近 6 个月内拍摄的正面清晰照片（不戴眼镜、无美颜滤镜）。",
          "按取景框内的头顶/眼睛/下巴引导线对齐人像比例。",
          "确认 600×600px 与 ≤ 240KB 检测全部变绿后下载 JPG 提交。",
        ],
        tips: [
          { heading: "切勿复用往年抽签照片", body: "美国国务院系统会自动比对往年照片，重复使用会被直接取消资格。" },
          { heading: "严格控制 240KB 上限", body: "超过 240KB 会上传报错，本工具会自动搜索 240KB 以内的最高画质。" },
          { heading: "不要过度磨皮或换头", body: "仅做标准裁切与尺寸压缩，保持真实五官和自然肤色。" },
        ],
        faqs: [
          { question: "DV 抽签照片的官方硬指标是什么？", answer: "JPG 格式、600×600 像素、文件 ≤ 240KB、头高占画面 50%–69%、纯白无阴影背景。" },
          { question: "会自动压缩到 240KB 以内吗？", answer: "会的，导出时自动按 240KB 上限匹配最清晰画质。" },
          { question: "照片安全吗？", answer: "100% 浏览器本地处理，零服务器上传。" },
        ],
      },
    },
  },
  {
    slug: "us-visa",
    category: "visa",
    widthMm: 50.8,
    heightMm: 50.8,
    physicalLabel: "2 × 2 in (600 × 600 px)",
    widthPx: 600,
    heightPx: 600,
    dpi: 300,
    maxKb: 240,
    headMinPct: 50,
    headMaxPct: 69,
    eyeFromTopPct: 38,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "United States",
        name: "US Visa Photo (DS-160)",
        shortLabel: "US Visa (DS-160)",
        metaTitle: "US Visa DS-160 Photo Maker & Checker (600×600px, ≤240KB, Free)",
        metaDescription:
          "Format and verify your US Visa DS-160 digital photo (600×600px, ≤240KB JPEG, white background) locally in your browser without uploading.",
        h1: "US Visa (DS-160) Photo Maker & Compliance Checker",
        intro:
          "Generate a DS-160 ready 600×600px JPEG under 240KB with official head-height guides and optional 4×6 print sheet—processed 100% locally in your browser.",
        backgroundLabel: "Plain white",
        sizeNote: "DS-160 requires 600×600 to 1200×1200px JPEG, max 240KB, no glasses.",
        steps: [
          "Drop your recent front-facing portrait into the local editor.",
          "Center your face between the head-height and eye-level guide lines.",
          "Download the 600×600px ≤240KB digital JPG for DS-160 upload (and optional 4×6 sheet for your embassy interview).",
        ],
        tips: [
          { heading: "Bring printed copies to the interview", body: "Even after passing DS-160 online upload, most embassies ask for 1–2 printed 2×2 inch copies at the window." },
          { heading: "Plain white background", body: "Use the built-in background adjustment if your wall looks slightly grey or yellow." },
          { heading: "Check byte size under 240KB", body: "DS-160 rejects files over 240KB; PicZip automatically caps output safely beneath the limit." },
        ],
        faqs: [
          { question: "Will this pass the DS-160 online photo validator?", answer: "PicZip formats exact 600×600px dimensions, sRGB JPEG encoding, 300 DPI metadata, and ≤240KB size. Make sure your source photo has even lighting, no glasses, and a neutral expression." },
          { question: "Can I also get a 2×2 printable sheet for the consulate?", answer: "Yes. Click Download 4×6 Print Sheet to export six 2×2 photos at 300 DPI ready for any photo kiosk." },
          { question: "Is it free and private?", answer: "Yes—free with no watermark and zero server uploads." },
        ],
      },
      zh: {
        country: "美国",
        name: "美国签证照片 (DS-160 / B1/B2 / F1)",
        shortLabel: "美国签证 DS-160",
        metaTitle: "美国签证 DS-160 照片在线制作与检测（600×600px / ≤240KB 免费本地）",
        metaDescription:
          "免费在浏览器本地制作符合美签 DS-160（B1/B2/F1/H1B）上传标准的 600×600px、≤240KB 白底 JPG 照片，附带 4×6 寸面签打印版。",
        h1: "美国签证（DS-160）照片制作与合规检测",
        intro:
          "专为美签 B1/B2、F1、H1B 的 DS-160 表单打造：精确 600×600px、≤240KB 白底 JPG，支持导出面签用 2×2 英寸 4×6 拼版图，全程本地不上传。",
        backgroundLabel: "纯白背景",
        sizeNote: "DS-160 要求 600×600px 正方形 JPG，不超过 240KB，不可戴眼镜。",
        steps: [
          "拖入近 6 个月正面免冠照片（不戴眼镜、露双耳）。",
          "按取景框绿色参考线微调缩放与居中，确保头高占画面 50%–69%。",
          "一键下载 600×600px 电子版上传 DS-160，并可额外保存 4×6 寸打印版带去面签。",
        ],
        tips: [
          { heading: "面签务必带纸质版", body: "即便 DS-160 网页通过，使馆窗口通常仍要求携带 1–2 张 51×51mm 纸质照片。" },
          { heading: "严格 ≤ 240KB", body: "系统会自动将 JPG 体积控制在 240KB 以下，避免 DS-160 报错。" },
          { heading: "不要穿白色上衣融进背景", body: "穿深色或彩色有领衣物，与纯白背景形成清晰轮廓。" },
        ],
        faqs: [
          { question: "导出后能直接上传 DS-160 吗？", answer: "可以，输出严格符合 600×600px、300 DPI、JPG 且 ≤240KB 的技术指标；同时请确保原图光线均匀、无眼镜、表情自然。" },
          { question: "可以导出面签用的 51×51mm 打印版吗？", answer: "可以，点击“下载 4×6 寸打印拼版”即可得到 6 张一版的 300 DPI 打印图。" },
          { question: "会保存我的签证照片吗？", answer: "不会，全部在浏览器本地完成，关闭网页即清除。" },
        ],
      },
    },
  },
  {
    slug: "schengen-visa",
    category: "visa",
    widthMm: 35,
    heightMm: 45,
    physicalLabel: "35 × 45 mm",
    widthPx: 413,
    heightPx: 531,
    dpi: 300,
    maxKb: 200,
    headMinPct: 70,
    headMaxPct: 80,
    eyeFromTopPct: 42,
    defaultBgHex: "#f4f5f7",
    copy: {
      en: {
        country: "Europe (Schengen)",
        name: "Schengen Visa Photo (35×45 mm)",
        shortLabel: "Schengen Visa",
        metaTitle: "Schengen Visa Photo Maker (35×45 mm, 413×531px, 300 DPI, Free)",
        metaDescription:
          "Create a compliant 35×45mm Schengen visa photo (70%–80% face height, 300 DPI) locally in your browser. Export digital JPG and 4×6 printable sheet for free.",
        h1: "Schengen Visa Photo Maker & Checker (35×45 mm)",
        intro:
          "Format 35×45mm photos accepted across France, Germany, Italy, Spain, and all Schengen states—with 70%–80% head-height guides, 300 DPI metadata, and 4×6 print layout.",
        backgroundLabel: "Light grey or plain white",
        sizeNote: "35×45 mm (413×531 px at 300 DPI); face must fill 70%–80% of photo height.",
        steps: [
          "Upload a clear front-facing photo locally—zero server uploads.",
          "Zoom in until your head from chin to crown fills 70%–80% of the vertical frame.",
          "Download the 35×45mm 300 DPI digital JPG or 4×6 inch sheet (8 photos per sheet) for VFS / TLScontact.",
        ],
        tips: [
          { heading: "Larger head ratio than US photos", body: "Schengen rules require the head to occupy 70%–80% (32–36mm) of the 45mm height—noticeably closer than US 2×2 photos." },
          { heading: "Light neutral background", body: "Light grey (#f4f5f7) or plain white with zero patterns or shadows is accepted across all 29 Schengen countries." },
          { heading: "8 photos on one 4×6 sheet", body: "Our 4×6 print sheet fits 8 Schengen 35×45mm photos at exact 300 DPI scale." },
        ],
        faqs: [
          { question: "Does 35×45mm work for France, Germany, Italy, and Spain visas?", answer: "Yes. All Schengen member states follow the ICAO 35×45mm standard with 70%–80% face height." },
          { question: "Why is the Schengen face guide larger than US passport?", answer: "European ICAO biometric standards require 32–36mm head height inside a 45mm frame (70%–80%), compared to 50%–69% for the US." },
          { question: "How many 35×45mm photos fit on a 4×6 print sheet?", answer: "Eight 35×45mm photos fit cleanly on a 4×6 inch (1800×1200px @ 300 DPI) sheet." },
        ],
      },
      zh: {
        country: "欧洲申根区",
        name: "申根签证照片 (35×45 mm)",
        shortLabel: "申根签证",
        metaTitle: "申根签证照片在线制作与检测（35×45mm / 413×531px 免费本地）",
        metaDescription:
          "免费在浏览器本地制作法签、德签、意签、西签等欧洲申根签证 35×45mm 照片（头高 70%–80%、300 DPI），支持 4×6 寸 8 连打印版导出。",
        h1: "申根签证照片制作与合规检测（35×45 mm）",
        intro:
          "适用于法国、德国、意大利、西班牙等全部申根国家签证（VFS / TLScontact 通用）：35×45mm（413×531px @ 300 DPI）、头高 70%–80%，全程本地生成。",
        backgroundLabel: "纯白或浅灰背景",
        sizeNote: "35×45 mm；头部占画面高度 70%–80%（约 32–36mm）。",
        steps: [
          "本地拖入正面免冠清晰照片（不上传服务器）。",
          "缩放使下巴到头顶落入 70%–80% 申根官方绿色引导区。",
          "导出 35×45mm 300 DPI 电子版，或导出 4×6 寸（8 张一版）冲印图。",
        ],
        tips: [
          { heading: "申根人脸占比明显大于美签", body: "申根要求头部占画面 70%–80%（32–36mm），取景要比美国 2×2 寸更贴近面部。" },
          { heading: "白底或浅灰均合规", body: "背景须纯净无纹理无阴影，浅灰或纯白底在各申根使领馆均通用。" },
          { heading: "4×6 寸一版排 8 张", body: "导出 4×6 寸 300 DPI 拼版图，一次可印出 8 张精确 35×45mm 签证照。" },
        ],
        faqs: [
          { question: "法签、德签、意签、瑞士签证都是这个尺寸吗？", answer: "是的，全部申根国家统一采用 35×45mm ICAO 生物识别标准。" },
          { question: "4×6 寸打印版每版有几张？", answer: "标准 4×6 寸可整齐排满 8 张 35×45mm 照片并带裁剪线。" },
          { question: "照片会上传到服务器吗？", answer: "不会，全部在浏览器本地完成处理。" },
        ],
      },
    },
  },
  {
    slug: "uk-passport",
    category: "visa",
    widthMm: 35,
    heightMm: 45,
    physicalLabel: "35 × 45 mm (600 × 750 px)",
    widthPx: 600,
    heightPx: 750,
    dpi: 300,
    maxKb: 500,
    minKb: 50,
    headMinPct: 64,
    headMaxPct: 76,
    eyeFromTopPct: 42,
    defaultBgHex: "#f0f2f4",
    copy: {
      en: {
        country: "United Kingdom",
        name: "UK Passport Digital Photo",
        shortLabel: "UK Passport",
        metaTitle: "UK Passport Digital Photo Maker & Checker (600×750px, Free Local)",
        metaDescription:
          "Create a compliant UK passport digital photo (600×750px, ≥50KB, plain light-grey/cream background) in your browser without uploading.",
        h1: "UK Passport Digital Photo Maker & Checker",
        intro:
          "Format HM Passport Office digital photos (minimum 600×750px, 50KB–10MB, plain light-grey or cream background) locally with zero uploads.",
        backgroundLabel: "Plain light grey or cream",
        sizeNote: "Minimum 600×750 px, file size between 50 KB and 10 MB, light grey/cream background.",
        steps: [
          "Drop a clear photo taken against a plain light-grey or cream wall.",
          "Align your head and shoulders inside the UK guide overlay—leave space above your head and around shoulders.",
          "Verify resolution (600×750px) and size (≥50KB), then download your digital JPG.",
        ],
        tips: [
          { heading: "Light grey or cream beats stark white", body: "HM Passport Office specifically prefers plain light grey or cream backgrounds for clearer contrast." },
          { heading: "Minimum 50KB file size", body: "UK online passport applications reject overly tiny files under 50KB; PicZip keeps quality crisp above 50KB." },
          { heading: "Include upper shoulders", body: "Do not crop too tightly around the face—keep your full head and upper shoulders visible." },
        ],
        faqs: [
          { question: "What are the UK digital passport photo rules?", answer: "At least 600×750 pixels, file size between 50KB and 10MB, plain light-grey or cream background, neutral expression, no shadows." },
          { question: "Can I print this for a paper UK passport form?", answer: "Yes, use the 4×6 print sheet button to export 35×45mm printed photos at 300 DPI." },
          { question: "Does PicZip upload my photo?", answer: "No, all processing happens locally in your browser." },
        ],
      },
      zh: {
        country: "英国",
        name: "英国护照电子照片 (600×750 px)",
        shortLabel: "英国护照",
        metaTitle: "英国护照电子照片在线制作与检测（600×750px / ≥50KB 免费本地）",
        metaDescription:
          "免费在浏览器本地制作符合英国护照署（HM Passport Office）标准的 600×750px、50KB 以上、浅灰/米白底电子照片，不上传服务器。",
        h1: "英国护照电子照片制作与合规检测",
        intro:
          "符合英国护照官网在线申请标准（600×750 像素、体积 ≥ 50KB、浅灰/米白纯色背景），同时支持导出 35×45mm 打印拼版，全程本地处理。",
        backgroundLabel: "纯浅灰或米白背景",
        sizeNote: "电子版至少 600×750 px，体积需在 50 KB 至 10 MB 之间。",
        steps: [
          "拖入光线均匀、背景为浅灰或浅米白的正面照片。",
          "按引导线对齐头部并保留头顶留白与双肩轮廓。",
          "确认分辨率与 ≥50KB 检测通过后下载电子版 JPG。",
        ],
        tips: [
          { heading: "推荐浅灰或米白底", body: "英国护照署官方更推荐浅灰或米白纯色背景，避免过曝。" },
          { heading: "体积不能小于 50KB", body: "英国官网会拒收小于 50KB 的低画质文件，本工具默认保持在 50–500KB 清晰区间。" },
          { heading: "留出头顶与肩部空间", body: "切勿裁得过紧，需完整露出头顶与上肩部。" },
        ],
        faqs: [
          { question: "英国护照在线申请需要什么规格？", answer: "至少 600×750 像素、JPG 格式、文件在 50KB 到 10MB 之间、纯浅灰或米白底。" },
          { question: "也能导出纸质 35×45mm 打印版吗？", answer: "可以，直接点击 4×6 寸打印拼版导出即可。" },
          { question: "照片会上传服务器吗？", answer: "不会，100% 浏览器本地完成。" },
        ],
      },
    },
  },
  {
    slug: "canada-visa",
    category: "visa",
    widthMm: 35,
    heightMm: 45,
    physicalLabel: "35 × 45 mm (420 × 540 px)",
    widthPx: 420,
    heightPx: 540,
    dpi: 300,
    maxKb: 240,
    minKb: 60,
    headMinPct: 68,
    headMaxPct: 78,
    eyeFromTopPct: 42,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "Canada",
        name: "Canada Visa Photo (IRCC 35×45 mm)",
        shortLabel: "Canada Visa",
        metaTitle: "Canada Visa (IRCC) Photo Maker (35×45mm, 420×540px, Free Local)",
        metaDescription:
          "Make a compliant Canada IRCC online visa photo (min 420×540px, 60KB–240KB, white background) locally in your browser without uploading.",
        h1: "Canada Visa (IRCC) Photo Maker & Checker",
        intro:
          "Prepare IRCC digital visa photos (420×540px, 60KB–240KB JPEG, plain white background) and 35×45mm printable sheets 100% locally in your browser.",
        backgroundLabel: "Plain white or light-colored",
        sizeNote: "IRCC online portal: minimum 420×540 px, 60 KB – 240 KB JPEG.",
        steps: [
          "Drop your front-facing portrait into the browser editor.",
          "Align your crown and chin inside the 35×45mm IRCC head guide.",
          "Verify 420×540px and 60–240KB checks pass, then download your JPG or 4×6 print sheet.",
        ],
        tips: [
          { heading: "Minimum 60KB for IRCC", body: "IRCC online portals require digital visa photos to be at least 60KB and under 4MB (240KB is the sweet spot)." },
          { heading: "Passport vs Visa dimensions", body: "Canada digital visas use 35×45mm (420×540px), while paper Canada passport applications use 50×70mm." },
          { heading: "Neutral expression, mouth closed", body: "Do not smile or show teeth; look straight into the camera." },
        ],
        faqs: [
          { question: "What pixel size does IRCC require for online Canada visas?", answer: "IRCC requires a minimum of 420×540 pixels in JPEG format, at least 60KB, with a plain white or light background." },
          { question: "Does PicZip work for Canada study and work permits?", answer: "Yes. Online study permits, work permits, and visitor visas on the IRCC portal all share the 420×540px digital spec." },
          { question: "Are files uploaded?", answer: "Never—all processing runs locally in your browser." },
        ],
      },
      zh: {
        country: "加拿大",
        name: "加拿大签证照片 (IRCC 35×45 mm)",
        shortLabel: "加拿大签证",
        metaTitle: "加拿大签证 IRCC 电子照片制作与检测（420×540px / 60–240KB 免费）",
        metaDescription:
          "免费在浏览器本地制作加拿大旅游签、学签、工签 IRCC 网申照片（420×540px、60–240KB 白底 JPG），支持 4×6 打印版导出。",
        h1: "加拿大签证（IRCC）照片制作与检测",
        intro:
          "适配加拿大 IRCC 网申（旅游签、学签、工签）官方数字规格：420×540px、60KB–240KB 白底 JPG，全程浏览器本地完成。",
        backgroundLabel: "纯白或浅色纯色背景",
        sizeNote: "IRCC 网申要求至少 420×540 px，文件 60 KB – 240 KB（JPG）。",
        steps: [
          "本地拖入正面清晰免冠照片。",
          "按 35×45mm 引导线对齐头部与视线位置。",
          "核对 420×540px 与 60–240KB 达标后下载 JPG。",
        ],
        tips: [
          { heading: "网申不可低于 60KB", body: "IRCC 系统会拒绝低于 60KB 的照片，本工具会自动保持在 60–240KB 区间。" },
          { heading: "区分签证与护照尺寸", body: "加拿大网申签证为 35×45mm（420×540px），纸质护照则为 50×70mm。" },
          { heading: "闭嘴自然表情", body: "不可露齿微笑，双肩摆正平视镜头。" },
        ],
        faqs: [
          { question: "加拿大网申学签/旅游签要求多少像素？", answer: "IRCC 要求至少 420×540 像素、JPG 格式、体积不低于 60KB、白底。" },
          { question: "照片会上传到服务器吗？", answer: "不会，全部在浏览器本地完成。" },
        ],
      },
    },
  },
  {
    slug: "japan-visa",
    category: "visa",
    widthMm: 45,
    heightMm: 45,
    physicalLabel: "45 × 45 mm (531 × 531 px)",
    widthPx: 531,
    heightPx: 531,
    dpi: 300,
    maxKb: 240,
    headMinPct: 68,
    headMaxPct: 78,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "Japan",
        name: "Japan Visa Photo (45×45 mm)",
        shortLabel: "Japan Visa",
        metaTitle: "Japan Visa Photo Maker (45×45 mm, 531×531px, 300 DPI, Free Local)",
        metaDescription:
          "Make a compliant 45×45mm Japan visa or eVISA photo (531×531px @ 300 DPI, white background) locally in your browser with 4×6 print sheet.",
        h1: "Japan Visa Photo Maker & Checker (45×45 mm)",
        intro:
          "Format 45×45mm square Japan visa and eVISA photos at 300 DPI (531×531px, white background) with instant 4×6 printable layout—zero uploads.",
        backgroundLabel: "Plain white",
        sizeNote: "45×45 mm square (or 35×45 mm for some consulates); plain white background.",
        steps: [
          "Drop a recent front-facing photo into the browser tool.",
          "Align your head height to the 45×45mm Japan visa guide lines.",
          "Download the 531×531px 300 DPI digital JPG or 4×6 print sheet (6 photos per sheet).",
        ],
        tips: [
          { heading: "Square 45×45mm for Japan visa", body: "Japan tourist visas and eVISA commonly request 45×45mm (4.5×4.5cm) square photos." },
          { heading: "Clean white background", body: "Ensure no background patterns, shadows, or hair covering your eyes." },
          { heading: "6 photos per 4×6 print sheet", body: "Print at exact 300 DPI scale on standard 4×6 photo paper." },
        ],
        faqs: [
          { question: "What size is a Japan visa photo?", answer: "Standard Japan visa applications use 45×45mm (4.5×4.5cm, 531×531px at 300 DPI) on a plain white background." },
          { question: "Does it work for Japan eVISA online upload?", answer: "Yes, the 531×531px JPEG under 240KB uploads cleanly to the Japan eVISA portal." },
          { question: "Are photos uploaded?", answer: "No—100% browser-local." },
        ],
      },
      zh: {
        country: "日本",
        name: "日本签证照片 (45×45 mm)",
        shortLabel: "日本签证",
        metaTitle: "日本签证照片在线制作与检测（45×45mm / 531×531px 白底免费）",
        metaDescription:
          "免费在浏览器本地制作日本单次/多次旅游签与 eVISA 45×45mm（4.5×4.5cm）纯白底照片，支持 300 DPI 电子版与 4×6 寸 6 连打印版。",
        h1: "日本签证照片制作与检测（45×45 mm）",
        intro:
          "符合日本驻华使领馆及 eVISA 要求的 45×45mm 正方形纯白底照片（531×531px @ 300 DPI），支持一键导出 4×6 寸打印拼版，本地不上传。",
        backgroundLabel: "纯白背景",
        sizeNote: "45×45 mm（4.5×4.5 厘米）正方形，纯白无阴影背景。",
        steps: [
          "本地拖入近 6 个月正面免冠照片。",
          "按 45×45mm 方形参考线居中对齐头部比例。",
          "导出 531×531px 电子版或 4×6 寸（6 张一版）300 DPI 打印图。",
        ],
        tips: [
          { heading: "日签标准为 4.5×4.5cm 正方形", body: "注意区别于国内二寸照，日本签证要求 45×45mm 方形白底。" },
          { heading: "不可有美颜或刘海遮眼", body: "需完整露出眉毛与双耳，避免过度修图。" },
          { heading: "4×6 寸一版排 6 张", body: "直接冲印 4×6 寸照片即可沿浅灰裁剪线剪出 6 张日签照。" },
        ],
        faqs: [
          { question: "日本旅游签证照片尺寸是多少？", answer: "45×45mm（4.5×4.5cm）正方形，300 DPI 下为 531×531 像素，纯白底。" },
          { question: "照片会上传服务器吗？", answer: "不会，全部在浏览器本地处理。" },
        ],
      },
    },
  },
  {
    slug: "australia-passport",
    category: "visa",
    widthMm: 35,
    heightMm: 45,
    physicalLabel: "35 × 45 mm (413 × 531 px)",
    widthPx: 413,
    heightPx: 531,
    dpi: 300,
    maxKb: 300,
    headMinPct: 71,
    headMaxPct: 80,
    eyeFromTopPct: 42,
    defaultBgHex: "#f4f5f7",
    copy: {
      en: {
        country: "Australia",
        name: "Australia Passport & Visa Photo",
        shortLabel: "Australia Passport",
        metaTitle: "Australia Passport & Visa Photo Maker (35×45mm, 300 DPI, Free)",
        metaDescription:
          "Format a compliant 35×45mm Australian passport or ImmiAccount visa photo (32–36mm head height, 300 DPI) locally in your browser without uploading.",
        h1: "Australia Passport & Visa Photo Maker (35×45 mm)",
        intro:
          "Align to Australian Passport Office rules (35×45mm, 32–36mm head height, plain light background) and export a 300 DPI digital JPG or 4×6 print sheet locally.",
        backgroundLabel: "Plain white or light grey",
        sizeNote: "35×45 mm (413×531 px @ 300 DPI); head height 32–36 mm (71%–80%).",
        steps: [
          "Drop your front-facing photo (no glasses, neutral mouth closed) into the browser editor.",
          "Align crown and chin within the 71%–80% Australian head guide.",
          "Download the 300 DPI digital JPG for ImmiAccount or the 4×6 print sheet (8 photos).",
        ],
        tips: [
          { heading: "Strict 32–36mm head height", body: "Australian Passport Office checks head height closely—use the green overlay to stay between 71% and 80%." },
          { heading: "No glasses or head shadows", body: "Glasses are not permitted for Australian passport photos unless medically required." },
          { heading: "Works for ImmiAccount", body: "Digital JPG output fits well under ImmiAccount upload limits." },
        ],
        faqs: [
          { question: "What are the Australian passport photo dimensions?", answer: "35–40mm wide by 45–50mm high (standard 35×45mm), with head height 32–36mm on a plain white or light-grey background." },
          { question: "Is this private?", answer: "Yes, 100% browser-local with zero uploads." },
        ],
      },
      zh: {
        country: "澳大利亚",
        name: "澳大利亚护照与签证照片 (35×45 mm)",
        shortLabel: "澳大利亚签证/护照",
        metaTitle: "澳大利亚护照与签证照片在线制作（35×45mm / 300 DPI 免费本地）",
        metaDescription:
          "免费在浏览器本地制作符合澳洲护照署与 ImmiAccount 标准的 35×45mm（头高 32–36mm）白/浅灰底照片，支持 4×6 打印版导出。",
        h1: "澳大利亚护照与签证照片制作（35×45 mm）",
        intro:
          "严格适配澳洲护照与 ImmiAccount 签证上传规格（35×45mm、头高占比 71%–80%、300 DPI），全程浏览器本地处理不上传。",
        backgroundLabel: "纯白或浅灰背景",
        sizeNote: "35×45 mm（413×531 px @ 300 DPI），头高 32–36 mm。",
        steps: [
          "本地拖入正面免冠无眼镜照片。",
          "按 71%–80% 澳洲官方参考线对齐头部位置。",
          "一键导出电子版 JPG（ImmiAccount 可用）或 4×6 寸 8 连打印版。",
        ],
        tips: [
          { heading: "头高比例要求严格", body: "澳洲官方要求头顶到下巴在 32–36mm 之间，请紧贴引导线调整。" },
          { heading: "不允许戴眼镜", body: "除特殊医疗证明外，澳洲护照照片禁止佩戴眼镜。" },
          { heading: "适合 ImmiAccount 网申", body: "导出 300 DPI 清晰 JPG，体积适中易上传。" },
        ],
        faqs: [
          { question: "澳洲签证和护照照片尺寸一样吗？", answer: "基本通用，均采用 35×45mm、头高 32–36mm、白或浅灰纯色背景。" },
          { question: "照片会上传服务器吗？", answer: "不会，全程本地处理。" },
        ],
      },
    },
  },
  {
    slug: "china-visa",
    category: "visa",
    widthMm: 33,
    heightMm: 48,
    physicalLabel: "33 × 48 mm (390 × 567 px)",
    widthPx: 390,
    heightPx: 567,
    dpi: 300,
    maxKb: 120,
    minKb: 40,
    headMinPct: 58,
    headMaxPct: 69,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "China",
        name: "China Visa Photo (COVA 33×48 mm)",
        shortLabel: "China Visa (COVA)",
        metaTitle: "China Visa COVA Photo Maker & Checker (33×48mm, 40–120KB, Free)",
        metaDescription:
          "Format a compliant China Visa COVA digital photo (33×48mm, 390×567px, 40–120KB, white background) locally in your browser without uploading.",
        h1: "China Visa (COVA) Photo Maker & Compliance Checker",
        intro:
          "Meet strict COVA online portal specs—33×48mm (390×567px), 40KB–120KB JPEG, pure white background, dark clothing contrast—100% locally in your browser.",
        backgroundLabel: "Pure white",
        sizeNote: "COVA online portal: 33×48 mm (354×472 to 420×560+ px), strictly 40 KB – 120 KB JPEG.",
        steps: [
          "Drop a front-facing photo wearing dark or colored clothing (avoid white shirts).",
          "Align head height (28–33mm / ~60%–69%) inside the 33×48mm COVA guide frame.",
          "Confirm size lands cleanly between 40KB and 120KB, then download JPG or 4×6 print sheet.",
        ],
        tips: [
          { heading: "Strict 40KB–120KB window", body: "The China Online Visa Application (COVA) rejects photos under 40KB or over 120KB. PicZip targets this exact band." },
          { heading: "No white shirt, no jewelry", body: "COVA automated checks frequently reject white tops, visible earrings, and eyeglasses." },
          { heading: "Show both ears & forehead", body: "Keep hair tucked behind ears and off your eyebrows." },
        ],
        faqs: [
          { question: "Why does COVA keep rejecting my China visa photo?", answer: "The top 3 causes are file size outside 40–120KB, a non-pure-white background, or wearing a light shirt/glasses. PicZip enforces 390×567px and 40–120KB automatically." },
          { question: "Are my photos uploaded?", answer: "No—everything stays in your local browser." },
        ],
      },
      zh: {
        country: "中国",
        name: "中国签证 / 护照照片 (COVA 33×48 mm)",
        shortLabel: "中国签证/护照",
        metaTitle: "中国签证 COVA / 护照照片制作与检测（33×48mm / 40–120KB 免费本地）",
        metaDescription:
          "免费在浏览器本地制作符合中国签证 COVA 网申与护照标准的 33×48mm（390×567px、40–120KB 纯白底）照片，不上传服务器。",
        h1: "中国签证（COVA）与护照照片制作（33×48 mm）",
        intro:
          "精准匹配中国签证网申（COVA）与护照标准：33×48mm（390×567px）、40KB–120KB 纯白底 JPG，全程本地浏览器完成。",
        backgroundLabel: "纯白背景",
        sizeNote: "33×48 mm（390×567 px @ 300 DPI），COVA 严格要求 40 KB – 120 KB JPG。",
        steps: [
          "拖入穿深色有领衣物、不戴首饰眼镜的正面清晰照片。",
          "按 33×48mm 引导线对齐头部（头高约 28–33mm）与双耳。",
          "核对体积落在 40–120KB 区间后下载 JPG 或 4×6 打印版。",
        ],
        tips: [
          { heading: "严格 40KB–120KB 区间", body: "COVA 系统会拦截小于 40KB 或大于 120KB 的文件，本页已预设精准目标。" },
          { heading: "穿深色衣物、摘首饰眼镜", body: "白底配白衣、戴耳环或粗框眼镜极易触发 COVA 机审不通过。" },
          { heading: "露出额头与双耳", body: "请将刘海拨开并露出两侧耳朵轮廓。" },
        ],
        faqs: [
          { question: "为什么 COVA 总是提示照片审核不通过？", answer: "最常见原因是文件超出 40–120KB、背景不够纯白、穿浅色衣服或头发遮挡眉毛/耳朵。" },
          { question: "本地处理安全吗？", answer: "100% 本地浏览器运行，不上传原图。" },
        ],
      },
    },
  },
  {
    slug: "india-pan-card",
    category: "exam",
    widthMm: 25,
    heightMm: 35,
    physicalLabel: "2.5 × 3.5 cm (295 × 413 px)",
    widthPx: 295,
    heightPx: 413,
    dpi: 300,
    maxKb: 50,
    minKb: 10,
    headMinPct: 60,
    headMaxPct: 75,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "India",
        name: "India PAN Card Photo (NSDL / UTIITSL)",
        shortLabel: "India PAN Card",
        metaTitle: "PAN Card Photo Resizer (2.5×3.5cm, 300 DPI, Under 50KB, Free)",
        metaDescription:
          "Resize and compress your India PAN Card photo to exact 2.5×3.5 cm (295×413px), 300 DPI JPEG under 50KB for NSDL & UTIITSL locally without uploading.",
        h1: "India PAN Card Photo Maker & 300 DPI Resizer",
        intro:
          "Format NSDL and UTIITSL PAN Card photos to exact 2.5×3.5 cm (295×413px), embed 300 DPI metadata, and compress under 50KB—100% locally in your browser.",
        backgroundLabel: "Plain white",
        sizeNote: "NSDL / UTIITSL: 2.5×3.5 cm, 200–300 DPI, JPEG strictly under 50 KB.",
        steps: [
          "Drop your recent front-facing photo (no uploads—stays on your phone or PC).",
          "Align your face inside the 2.5×3.5 cm guide frame.",
          "Click Download Digital Photo—PicZip embeds 300 DPI metadata and caps size under 50KB automatically.",
        ],
        tips: [
          { heading: "Real 300 DPI JPEG header", body: "UTIITSL and NSDL portals inspect the JPEG DPI header. PicZip writes genuine 300 DPI metadata into the exported file." },
          { heading: "Safe buffer under 50KB", body: "Output stays comfortably under 50,000 bytes so both decimal and binary portal validators accept it." },
          { heading: "Need a 20KB signature too?", body: "Switch to our 50KB compressor and type 18 KB with 400px max width for crisp PAN signatures." },
        ],
        faqs: [
          { question: "Does this embed actual 300 DPI metadata for UTIITSL / NSDL?", answer: "Yes! PicZip writes the standard JFIF 300 DPI header directly into the exported JPEG binary so PAN portals validate DPI cleanly." },
          { question: "What is the exact PAN card photo size in pixels and KB?", answer: "2.5×3.5 cm equals 295×413 pixels at 300 DPI (or 213×213px for UTIITSL square forms), and the file must stay under 50KB in JPEG format." },
          { question: "Is my photo uploaded anywhere?", answer: "No, everything runs 100% locally on your device." },
        ],
      },
      zh: {
        country: "印度",
        name: "印度 PAN Card 照片 (2.5×3.5cm / 300 DPI)",
        shortLabel: "印度 PAN Card",
        metaTitle: "印度 PAN Card 照片尺寸与 300 DPI / 50KB 压缩工具（免费本地）",
        metaDescription:
          "免费本地制作符合印度 NSDL / UTIITSL 标准的 PAN Card 2.5×3.5cm、300 DPI、50KB 以内 JPG 照片，不上传服务器。",
        h1: "印度 PAN Card 照片制作与 300 DPI 压缩",
        intro:
          "精确生成 2.5×3.5cm（295×413px）、写入真实 300 DPI JPEG 头并自动压缩至 50KB 以内，本地运行不上传。",
        backgroundLabel: "纯白背景",
        sizeNote: "2.5×3.5 cm，200–300 DPI，JPG 严格 ≤ 50 KB。",
        steps: [
          "本地拖入正面照片。",
          "按 2.5×3.5cm 参考线对齐人像。",
          "直接下载已写入 300 DPI 且 ≤ 50KB 的 JPG 文件。",
        ],
        tips: [
          { heading: "写入真实 300 DPI 元数据", body: "导出时自动写入 JFIF 300 DPI 头部，满足 NSDL/UTIITSL 校验。" },
          { heading: "严格小于 50KB", body: "自动控制体积低于 50,000 字节，避免卡线报错。" },
        ],
        faqs: [
          { question: "导出文件真的带有 300 DPI 属性吗？", answer: "是的，我们在前端直接写入了标准 JPEG JFIF 300 DPI 分辨率头。" },
          { question: "会上传照片吗？", answer: "不会，全程本地浏览器处理。" },
        ],
      },
    },
  },
  {
    slug: "india-ssc-exam",
    category: "exam",
    widthMm: 35,
    heightMm: 45,
    physicalLabel: "3.5 × 4.5 cm (413 × 531 px)",
    widthPx: 413,
    heightPx: 531,
    dpi: 300,
    maxKb: 50,
    minKb: 20,
    headMinPct: 60,
    headMaxPct: 75,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "India",
        name: "India SSC Exam Photo (20–50 KB)",
        shortLabel: "India SSC Exam",
        metaTitle: "SSC Photo Resizer 3.5×4.5cm (20KB to 50KB, Free Local Tool)",
        metaDescription:
          "Resize and compress your SSC CGL, CHSL, MTS, or GD exam photo to exact 3.5×4.5 cm and strictly 20KB–50KB JPEG locally in your browser without uploading.",
        h1: "SSC Exam Photo Resizer & 20–50KB Checker",
        intro:
          "Format SSC CGL, CHSL, MTS, and GD photos to exact 3.5×4.5 cm (413×531px) and cleanly between 20KB and 50KB—100% locally in your browser.",
        backgroundLabel: "Plain white or light",
        sizeNote: "SSC standard: 3.5×4.5 cm JPEG, strictly between 20 KB and 50 KB.",
        steps: [
          "Select your recent front-facing photo (no cap, no spectacles).",
          "Align your head and shoulders inside the 3.5×4.5 cm SSC guide frame.",
          "Verify the compliance check shows 20–50KB and download your ready-to-upload JPG.",
        ],
        tips: [
          { heading: "Stay strictly in 20KB–50KB", body: "SSC portals reject photos smaller than 20KB or larger than 50KB. PicZip automatically targets 35–46KB for a safe margin." },
          { heading: "No spectacles or caps", body: "SSC notifications reject blurred photos or candidates wearing glasses/hats." },
          { heading: "Fast on mobile data", body: "Because compression runs locally on your phone, you don't waste data uploading big photos." },
        ],
        faqs: [
          { question: "What is the exact SSC CGL / CHSL photo size?", answer: "3.5 cm wide × 4.5 cm high in JPEG format, strictly between 20KB and 50KB, with no spectacles or cap." },
          { question: "Will my photo drop below 20KB by mistake?", answer: "No. PicZip respects the 20KB minimum floor and stops at a crisp quality between 20KB and 48KB." },
          { question: "Is it free without sign-up?", answer: "Yes—100% free, unlimited, and zero server uploads." },
        ],
      },
      zh: {
        country: "印度",
        name: "印度 SSC 考试报名照 (3.5×4.5cm / 20–50KB)",
        shortLabel: "印度 SSC 考试",
        metaTitle: "印度 SSC 考试照片尺寸与 20–50KB 压缩工具（免费本地）",
        metaDescription:
          "免费本地制作印度 SSC CGL/CHSL/MTS 考试要求的 3.5×4.5cm、20KB–50KB JPG 报名照，不上传服务器。",
        h1: "印度 SSC 考试照片制作（3.5×4.5cm / 20–50KB）",
        intro:
          "精准输出 3.5×4.5cm（413×531px）并将体积稳定控制在 20KB–50KB 区间，适合 SSC 各类公务员与技能考试网申。",
        backgroundLabel: "纯白或浅色背景",
        sizeNote: "3.5×4.5 cm JPG，体积严格介于 20 KB 至 50 KB。",
        steps: [
          "选择近期正面无眼镜照片。",
          "按 3.5×4.5cm 引导框对齐人像。",
          "核对体积位于 20–50KB 后下载 JPG。",
        ],
        tips: [
          { heading: "严控 20–50KB 上下限", body: "自动保留在 35–46KB 安全区间，不会低于 20KB 也不会超过 50KB。" },
          { heading: "禁戴眼镜与帽子", body: "SSC 考试明确拒收戴眼镜或模糊照片。" },
        ],
        faqs: [
          { question: "会自动控制在 20KB 以上、50KB 以下吗？", answer: "是的，算法会自动避开下限和上限红线。" },
        ],
      },
    },
  },
  {
    slug: "india-upsc-exam",
    category: "exam",
    widthMm: 42.3,
    heightMm: 42.3,
    physicalLabel: "500 × 500 px (350–1000 px)",
    widthPx: 500,
    heightPx: 500,
    dpi: 300,
    maxKb: 300,
    minKb: 20,
    headMinPct: 65,
    headMaxPct: 78,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "India",
        name: "India UPSC Exam Photo (500×500px)",
        shortLabel: "India UPSC Exam",
        metaTitle: "UPSC Photo Resizer (350–1000px, 20KB–300KB, Free Local)",
        metaDescription:
          "Resize and verify your UPSC CSE / NDA / CDS exam photo to 500×500px (within 350–1000px) and 20KB–300KB JPEG locally in your browser.",
        h1: "UPSC Exam Photo Resizer & Compliance Checker",
        intro:
          "Format UPSC CSE, NDA, and CDS photos to a crisp 500×500px square (safely inside 350×350 to 1000×1000px) and 20KB–300KB JPEG—zero uploads.",
        backgroundLabel: "Plain white",
        sizeNote: "UPSC standard: 350×350 to 1000×1000 px, 20 KB – 300 KB JPEG, 3/4 face area.",
        steps: [
          "Drop your recent front-facing photo into the local editor.",
          "Zoom so your face fills roughly three-quarters (70%–75%) of the square frame.",
          "Confirm 500×500px and 20–300KB checks pass, then download your JPG.",
        ],
        tips: [
          { heading: "500×500px hits the exact sweet spot", body: "Safely above the 350px minimum and well below the 1000px ceiling while keeping sharp detail." },
          { heading: "Face should occupy ~75% of space", body: "Recent UPSC guidelines emphasize a close, clear headshot filling about three-fourths of the frame." },
          { heading: "Keep file between 20KB and 300KB", body: "PicZip automatically keeps the exported JPG in the safe 20–300KB range." },
        ],
        faqs: [
          { question: "What pixel size does UPSC require?", answer: "Minimum 350×350 pixels and maximum 1000×1000 pixels, JPEG format, 20KB to 300KB. PicZip outputs 500×500px." },
          { question: "Are photos uploaded to any server?", answer: "No, all processing runs locally in your browser." },
        ],
      },
      zh: {
        country: "印度",
        name: "印度 UPSC 考试照片 (500×500px)",
        shortLabel: "印度 UPSC 考试",
        metaTitle: "印度 UPSC 考试照片制作（500×500px / 20–300KB 免费本地）",
        metaDescription:
          "免费本地制作印度 UPSC CSE/NDA/CDS 考试要求的 500×500px（350–1000px 范围内）、20–300KB JPG 照片。",
        h1: "印度 UPSC 考试照片制作与检测",
        intro:
          "输出 500×500px 正方形 JPG（严格符合 350–1000px 及 20–300KB 要求），人脸占画面约四分之三，本地处理不上传。",
        backgroundLabel: "纯白背景",
        sizeNote: "350×350 至 1000×1000 px，20 KB – 300 KB JPG。",
        steps: [
          "拖入正面清晰照片。",
          "缩放使人脸占方形画面的 70% 左右。",
          "核对 500×500px 与 20–300KB 达标后下载 JPG。",
        ],
        tips: [
          { heading: "500×500px 稳妥达标", body: "处于 350px 下限与 1000px 上限的黄金中位，清晰又易上传。" },
        ],
        faqs: [
          { question: "UPSC 考试照片尺寸要求是什么？", answer: "350×350 到 1000×1000 像素，20KB 到 300KB 的 JPG 照片。" },
        ],
      },
    },
  },
  {
    slug: "india-passport-visa",
    category: "visa",
    widthMm: 50.8,
    heightMm: 50.8,
    physicalLabel: "2 × 2 in (600 × 600 px)",
    widthPx: 600,
    heightPx: 600,
    dpi: 300,
    maxKb: 300,
    minKb: 10,
    headMinPct: 55,
    headMaxPct: 69,
    eyeFromTopPct: 39,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "India",
        name: "India Passport & e-Visa Photo (2×2 in)",
        shortLabel: "India Passport / e-Visa",
        metaTitle: "India e-Visa & Passport Photo Maker (2×2 in, 600×600px, Free)",
        metaDescription:
          "Create a compliant 2×2 inch (600×600px, white background, under 300KB) India e-Visa or passport photo locally in your browser without uploading.",
        h1: "India Passport & e-Visa Photo Maker (2×2 in)",
        intro:
          "Prepare 2×2 inch (600×600px) square photos for Indian e-Visa, OCI, and Passport Seva with plain white background and 4×6 printable sheet—100% locally.",
        backgroundLabel: "Plain white",
        sizeNote: "2×2 inch square, minimum 350×350 px (600×600 px ideal), 10 KB – 1 MB JPEG.",
        steps: [
          "Drop your recent front-facing photo locally in the browser.",
          "Align your head height inside the 2×2 inch square overlay.",
          "Download the 600×600px digital JPG for India e-Visa or the 4×6 print sheet (6 photos).",
        ],
        tips: [
          { heading: "Square 1:1 ratio is mandatory", body: "India e-Visa rejects rectangular portraits—equal width and height (600×600px) is required." },
          { heading: "Plain light/white background", body: "Avoid borders, shadows, or patterned curtains behind you." },
          { heading: "Works for OCI & Passport Seva", body: "Use the 4×6 print sheet if you need physical 51×51mm photos for VFS." },
        ],
        faqs: [
          { question: "What are the India e-Visa photo requirements?", answer: "Square JPEG (equal width and height, at least 350×350px—600×600px recommended), 10KB to 1MB, plain white background." },
          { question: "Are files uploaded?", answer: "No—everything stays strictly on your device." },
        ],
      },
      zh: {
        country: "印度",
        name: "印度护照与电子签 e-Visa 照片 (2×2 英寸)",
        shortLabel: "印度电子签/护照",
        metaTitle: "印度电子签 e-Visa 与护照照片制作（2×2 英寸 / 600×600px 免费本地）",
        metaDescription:
          "免费在浏览器本地制作印度电子签证 e-Visa、OCI 与护照要求的 2×2 英寸（600×600px 纯白底）正方形 JPG 照片。",
        h1: "印度护照与电子签（e-Visa）照片制作（2×2 英寸）",
        intro:
          "精确输出 600×600px 正方形白底 JPG（≤ 300KB）及 4×6 寸 6 连打印版，适用于印度 e-Visa 网申与使馆递签。",
        backgroundLabel: "纯白背景",
        sizeNote: "2×2 英寸正方形（600×600px @ 300 DPI），10 KB – 1 MB JPG。",
        steps: [
          "本地拖入正面清晰免冠照片。",
          "按 2×2 英寸方形参考线居中对齐头部。",
          "导出 600×600px 电子版或 4×6 打印版。",
        ],
        tips: [
          { heading: "必须为 1:1 正方形", body: "印度 e-Visa 系统会拒收长方形照片，600×600px 一次通过。" },
        ],
        faqs: [
          { question: "印度电子签照片要求是什么？", answer: "宽高相等的正方形 JPG（至少 350×350px，推荐 600×600px）、10KB–1MB、纯白背景。" },
        ],
      },
    },
  },
  {
    slug: "china-id-1-inch",
    category: "exam",
    widthMm: 25,
    heightMm: 35,
    physicalLabel: "25 × 35 mm (295 × 413 px)",
    widthPx: 295,
    heightPx: 413,
    dpi: 300,
    maxKb: 50,
    minKb: 10,
    headMinPct: 58,
    headMaxPct: 72,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "China",
        name: "China 1-Inch ID & Exam Photo (25×35 mm)",
        shortLabel: "China 1-Inch ID",
        metaTitle: "China 1-Inch ID Photo Maker (25×35mm, 295×413px, Under 50KB, Free)",
        metaDescription:
          "Create a standard 1-inch (25×35mm, 295×413px, 300 DPI, under 50KB) ID or civil-service exam photo locally in your browser with white, blue, or red background.",
        h1: "China 1-Inch ID & Exam Photo Maker (25×35 mm)",
        intro:
          "Generate exact 295×413px (300 DPI, ≤50KB) 1-inch ID photos for resumes, civil service exams, and teacher certificates—100% locally with zero uploads.",
        backgroundLabel: "White, blue, or red",
        sizeNote: "Standard 1-inch: 25×35 mm (295×413 px @ 300 DPI), commonly ≤ 50 KB JPG.",
        steps: [
          "Drop your front-facing portrait locally into the editor.",
          "Align head and shoulders inside the 25×35mm guide and pick white, blue, or red background if needed.",
          "Download the 295×413px ≤50KB JPG or 4×6 printable sheet (12 photos).",
        ],
        tips: [
          { heading: "Exact 295×413px @ 300 DPI", body: "Matches standard Chinese exam and HR portal pixel dimensions out of the box." },
          { heading: "Stays cleanly under 50KB", body: "Automatically fits 20KB–50KB civil-service and CET exam limits." },
        ],
        faqs: [
          { question: "What are the pixel dimensions of a standard 1-inch photo?", answer: "25×35mm equals 295×413 pixels at 300 DPI." },
          { question: "Is my ID photo uploaded?", answer: "No—100% browser-local processing." },
        ],
      },
      zh: {
        country: "中国",
        name: "标准一寸证件照 / 报名照 (25×35 mm)",
        shortLabel: "标准一寸证件照",
        metaTitle: "一寸证件照在线制作与压缩（295×413px / 300 DPI / ≤50KB 免费本地）",
        metaDescription:
          "免费在浏览器本地制作标准一寸证件照（25×35mm、295×413px、300 DPI、≤50KB），适合考公、教资、四六级、简历，支持白/蓝/红底微调与 4×6 寸打印版。",
        h1: "标准一寸证件照与报名照制作（295×413 px）",
        intro:
          "专为考公、教资、四六级、软考与简历打造：精确 295×413px（300 DPI）、体积自动控制在 50KB 以内，支持一键导出 4×6 寸冲印拼版，绝不上传原图。",
        backgroundLabel: "白底 / 蓝底 / 红底",
        sizeNote: "标准一寸：25×35 mm（295×413 px @ 300 DPI），报名系统通常要求 ≤ 50 KB JPG。",
        steps: [
          "本地拖入正面免冠清晰照片（证件照绝不上传服务器）。",
          "按 25×35mm 一寸引导线对齐头肩比例，可按需开启背景色调整。",
          "确认 295×413px、300 DPI 与 ≤50KB 通过，下载电子版 JPG 或 4×6 寸打印拼版。",
        ],
        tips: [
          { heading: "考公/教资/四六级通用尺寸", body: "295×413px @ 300 DPI 是国内绝大多数报名系统的官方一寸像素标准。" },
          { heading: "自动压缩到 50KB 以内", body: "不用再去别的网站二次压缩，一步导出清晰且 ≤ 50KB 的 JPG。" },
          { heading: "4×6 寸拼版冲印超划算", body: "一版 4×6 寸照片可排满 8–12 张一寸照，带浅灰裁剪线。" },
        ],
        faqs: [
          { question: "标准一寸照片是多少像素？", answer: "25×35mm 在 300 DPI 分辨率下精确为 295×413 像素。" },
          { question: "在这里做一寸证件照收费或加水印吗？", answer: "完全免费、无水印、免注册，且 100% 在本地浏览器完成不上传服务器。" },
        ],
      },
    },
  },
  {
    slug: "china-id-2-inch",
    category: "exam",
    widthMm: 35,
    heightMm: 49,
    physicalLabel: "35 × 49 mm (413 × 579 px)",
    widthPx: 413,
    heightPx: 579,
    dpi: 300,
    maxKb: 100,
    minKb: 20,
    headMinPct: 58,
    headMaxPct: 72,
    eyeFromTopPct: 40,
    defaultBgHex: "#ffffff",
    copy: {
      en: {
        country: "China",
        name: "China 2-Inch ID Photo (35×49 mm)",
        shortLabel: "China 2-Inch ID",
        metaTitle: "China 2-Inch ID Photo Maker (35×49mm, 413×579px, 300 DPI, Free)",
        metaDescription:
          "Create a standard 2-inch (35×49mm, 413×579px, 300 DPI, under 100KB) ID photo locally in your browser with printable 4×6 sheet and zero uploads.",
        h1: "China 2-Inch ID Photo Maker (35×49 mm)",
        intro:
          "Format standard 2-inch (413×579px, 300 DPI, ≤100KB) ID photos for applications, certificates, and printing—100% locally in your browser.",
        backgroundLabel: "White, blue, or red",
        sizeNote: "Standard 2-inch: 35×49 mm (413×579 px @ 300 DPI), ≤ 100 KB JPG.",
        steps: [
          "Drop your portrait into the local browser editor.",
          "Align head and shoulders inside the 35×49mm guide frame.",
          "Download the 413×579px 300 DPI JPG or 4×6 print sheet (8 photos).",
        ],
        tips: [
          { heading: "Exact 413×579px @ 300 DPI", body: "Print-ready 300 DPI resolution with crisp edges and under 100KB file size." },
          { heading: "Private browser-only workflow", body: "Personal portraits stay strictly on your own device." },
        ],
        faqs: [
          { question: "What are the pixel dimensions of a 2-inch photo?", answer: "35×49mm equals 413×579 pixels at 300 DPI." },
          { question: "Are files uploaded?", answer: "No, everything runs locally in your browser." },
        ],
      },
      zh: {
        country: "中国",
        name: "标准二寸证件照 (35×49 mm)",
        shortLabel: "标准二寸证件照",
        metaTitle: "二寸证件照在线制作与压缩（413×579px / 300 DPI / ≤100KB 免费本地）",
        metaDescription:
          "免费在浏览器本地制作标准二寸证件照（35×49mm、413×579px、300 DPI、≤100KB），适合学历学位、资格证书与冲印，支持 4×6 寸 8 连打印版。",
        h1: "标准二寸证件照在线制作（413×579 px）",
        intro:
          "精确生成 35×49mm（413×579px @ 300 DPI）、≤ 100KB 的标准二寸电子照及 4×6 寸打印拼版，全程本地不上传。",
        backgroundLabel: "白底 / 蓝底 / 红底",
        sizeNote: "标准二寸：35×49 mm（413×579 px @ 300 DPI），体积 ≤ 100 KB JPG。",
        steps: [
          "本地拖入正面免冠清晰照片。",
          "按 35×49mm 二寸引导框对齐头部与肩部。",
          "一键导出 413×579px 电子版 JPG 或 4×6 寸 8 连冲印拼版。",
        ],
        tips: [
          { heading: "300 DPI 清晰冲印标准", body: "直接写入 300 DPI 元数据，电子提交和线下洗印一套搞定。" },
          { heading: "≤ 100KB 兼顾画质与上传", body: "满足学位网、职称评审等平台对二寸电子照的体积要求。" },
        ],
        faqs: [
          { question: "标准二寸照片是多少像素？", answer: "35×49mm 在 300 DPI 下为 413×579 像素。" },
          { question: "支持免费导出无水印打印版吗？", answer: "支持，点击“下载 4×6 寸打印拼版”即可免费导出无水印 300 DPI 拼版图。" },
        ],
      },
    },
  },
];

export const passportSpecSlugs = passportSpecs.map((s) => s.slug);

export function getPassportSpec(slug: string): PassportSpec | undefined {
  return passportSpecs.find((s) => s.slug === slug);
}

export function getPassportSpecCopy(spec: PassportSpec, locale: PassportLocale): PassportSpecCopy {
  if (locale === "en" || locale === "zh") return spec.copy[locale];
  return intlPassportCopy[locale][spec.slug] ?? spec.copy.en;
}
