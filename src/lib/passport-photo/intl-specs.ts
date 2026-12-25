import type { PassportSpecCopy } from "./specs";

export type PassportIntlLocale = "es" | "ja";

type SpecSeed = {
  country: string;
  name: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  backgroundLabel: string;
  sizeNote: string;
  steps?: [string, string, string];
  tips?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
};

function buildEsCopy(seed: SpecSeed): PassportSpecCopy {
  return {
    ...seed,
    steps: seed.steps ?? [
      "Arrastra una foto frontal nítida con buena luz sobre una pared clara (sin gafas ni sombras fuertes).",
      "Mueve y haz zoom hasta alinear la coronilla y la barbilla dentro de las guías verdes oficiales.",
      "Revisa el verificador de 6 puntos y descarga el JPG digital a 300 DPI o la hoja imprimible 4×6.",
    ],
    tips: seed.tips ?? [
      {
        heading: "Sin gafas ni reflejos",
        body: "Quítate las gafas graduadas o de sol antes de tomar la foto para evitar rechazos automáticos en portales oficiales.",
      },
      {
        heading: "Iluminación frontal uniforme",
        body: "Colócate frente a una ventana a 50 cm de una pared lisa clara para eliminar sombras detrás del cuello y las orejas.",
      },
      {
        heading: "Imprime en hoja 4×6 por centavos",
        body: "Exporta la hoja 4×6 pulgadas (300 DPI con marcas de corte) e imprímela como foto estándar en cualquier papelería o tienda.",
      },
    ],
    faqs: seed.faqs ?? [
      {
        question: "¿Se sube mi foto de pasaporte o visado a algún servidor?",
        answer:
          "No. Todo el recorte, verificación de cumplimiento, cabecera 300 DPI y compresión se ejecutan 100 % en local dentro de tu navegador.",
      },
      {
        question: "¿El archivo exportado incluye resolución real de 300 DPI y límite de KB?",
        answer:
          "Sí. PicZip escribe automáticamente los metadatos JFIF de 300 DPI y ajusta la compresión JPG para cumplir el rango exacto en KB.",
      },
      {
        question: "¿Puedo descargar también una hoja lista para imprimir?",
        answer:
          "Sí. Con un clic puedes descargar la plantilla 4×6 pulgadas (1800×1200 px a 300 DPI) con varias copias a escala milimétrica exacta.",
      },
    ],
  };
}

function buildJaCopy(seed: SpecSeed): PassportSpecCopy {
  return {
    ...seed,
    steps: seed.steps ?? [
      "明るい無地の壁を背景に、正面から撮影した鮮明な顔写真（眼鏡なし）をドロップします。",
      "写真をドラッグ・拡大縮小し、頭頂部とあごを緑色の公式ガイドライン内に合わせます。",
      "右側の 6 項目チェックを確認し、300 DPI のデジタル JPG または 4×6（KG判）印刷シートをダウンロードします。",
    ],
    tips: seed.tips ?? [
      {
        heading: "眼鏡・強い影を避ける",
        body: "フレームやレンズの反射、背景の影は自動審査で却下される主な原因です。眼鏡を外して正面から撮影してください。",
      },
      {
        heading: "壁から少し離れて撮影",
        body: "白い壁から 50 cm ほど離れ、窓などの均一な光に正面を向くと背景のムラや影を抑えられます。",
      },
      {
        heading: "4×6 印刷シートで格安プリント",
        body: "300 DPI の 4×6 インチ（1800×1200 px）シートを出力すれば、コンビニや写真店の標準プリントで安く印刷できます。",
      },
    ],
    faqs: seed.faqs ?? [
      {
        question: "顔写真やパスポート写真はサーバーにアップロードされますか？",
        answer:
          "いいえ。トリミング、背景補正、300 DPI 書き込み、KB 圧縮まですべてお使いのブラウザ内（ローカル）で完結します。",
      },
      {
        question: "300 DPI の解像度情報とファイルサイズ上限は自動で満たされますか？",
        answer:
          "はい。出力される JPG には 300 DPI の JFIF ヘッダーが埋め込まれ、公式の KB 範囲内に収まるよう自動圧縮されます。",
      },
      {
        question: "コンビニ印刷用のシートも作成できますか？",
        answer:
          "はい。「4×6 印刷シートをダウンロード」を押すと、実寸ミリ規格で複数枚配置したカット線付きシートを無料で保存できます。",
      },
    ],
  };
}

export const intlPassportCopy: Record<PassportIntlLocale, Record<string, PassportSpecCopy>> = {
  es: {
    "us-passport": buildEsCopy({
      country: "Estados Unidos",
      name: "Foto Pasaporte EE. UU. (2×2 pulgadas)",
      shortLabel: "Pasaporte EE. UU.",
      metaTitle: "Crear y verificar foto de pasaporte EE. UU. (2×2 in, 600×600 px, gratis)",
      metaDescription:
        "Crea y verifica una foto oficial de pasaporte estadounidense 2×2 pulgadas (600×600 px, 300 DPI, ≤240 KB) localmente en tu navegador sin subir archivos.",
      h1: "Creador y verificador de foto de pasaporte EE. UU. (2×2 in)",
      intro:
        "Recorta a 600×600 px, alinea la altura de la cabeza (50 %–69 %), incrusta 300 DPI y exporta JPG digital o hoja imprimible 4×6 sin subir tu foto a ningún servidor.",
      backgroundLabel: "Blanco liso o blanco roto",
      sizeNote: "Cuadrado 2×2 pulgadas (51×51 mm); cabeza entre 50 % y 69 % de la altura; ≤ 240 KB.",
    }),
    "us-dv-lottery": buildEsCopy({
      country: "Estados Unidos",
      name: "Foto Lotería de Visas DV (Green Card)",
      shortLabel: "Lotería DV EE. UU.",
      metaTitle: "Foto Lotería de Visas DV (600×600 px, ≤240 KB) — Verificador gratis",
      metaDescription:
        "Prepara tu foto oficial para la Lotería de Visas DV (Diversity Visa) de EE. UU.: 600×600 px exactos, 300 DPI, ≤240 KB y fondo blanco, 100 % local.",
      h1: "Creador y verificador de foto para Lotería de Visas DV",
      intro:
        "Cumple los requisitos exactos del portal DV Lottery (600×600 px, cabeza 50 %–69 %, ≤240 KB, sin gafas) directamente en tu navegador con privacidad total.",
      backgroundLabel: "Blanco liso sin sombras",
      sizeNote: "600×600 px exactos (2×2 in), JPG ≤ 240 KB, ojos a 56 %–69 % desde la base.",
    }),
    "us-visa": buildEsCopy({
      country: "Estados Unidos",
      name: "Foto Visa EE. UU. (DS-160)",
      shortLabel: "Visa EE. UU. DS-160",
      metaTitle: "Foto para Visa EE. UU. DS-160 (600×600 px, ≤240 KB) gratis sin subir",
      metaDescription:
        "Recorta y valida tu foto digital para el formulario DS-160 de visa americana: 600×600 px, 300 DPI, ≤240 KB y fondo blanco, procesado localmente.",
      h1: "Foto para Visa de EE. UU. (DS-160) — Recorte y verificación",
      intro:
        "Ajusta tu retrato al formato oficial DS-160 (600×600 px, ≤240 KB, 300 DPI) y evita el error de carga del portal consular, sin enviar tu imagen a la nube.",
      backgroundLabel: "Blanco uniforme",
      sizeNote: "600×600 px (2×2 in), JPG ≤ 240 KB, expresión neutra sin gafas.",
    }),
    "schengen-visa": buildEsCopy({
      country: "Espacio Schengen (UE)",
      name: "Foto Visa Schengen (35×45 mm)",
      shortLabel: "Visa Schengen 35×45",
      metaTitle: "Foto Visa Schengen 35×45 mm (413×531 px) — Creador y verificador gratis",
      metaDescription:
        "Crea una foto oficial de visa Schengen 35×45 mm (413×531 px, 300 DPI, cabeza 70–80 %) para España, Francia, Alemania e Italia 100 % local en tu navegador.",
      h1: "Creador y verificador de foto Visa Schengen (35×45 mm)",
      intro:
        "Formato biométrico europeo 35×45 mm (413×531 px a 300 DPI, rostro 70 %–80 %) válido para España, Francia, Alemania, Italia y todos los países Schengen.",
      backgroundLabel: "Gris muy claro o blanco liso",
      sizeNote: "35×45 mm (413×531 px @ 300 DPI); altura de cabeza 32–36 mm (70 %–80 %); ≤ 200 KB.",
    }),
    "uk-passport": buildEsCopy({
      country: "Reino Unido",
      name: "Foto Pasaporte Reino Unido (35×45 mm)",
      shortLabel: "Pasaporte Reino Unido",
      metaTitle: "Foto digital Pasaporte Reino Unido (600×750 px, 35×45 mm) gratis local",
      metaDescription:
        "Genera una foto digital para pasaporte británico (HMPO) de 600×750 px (50–500 KB, fondo gris claro o crema) sin subir archivos al servidor.",
      h1: "Creador de foto digital para Pasaporte del Reino Unido",
      intro:
        "Prepara tu foto para el portal HM Passport Office (600×750 px, 50–500 KB, fondo liso gris claro o crema) y descarga versión digital o hoja 4×6.",
      backgroundLabel: "Gris claro liso o crema",
      sizeNote: "35×45 mm / 600×750 px digitales; peso 50–500 KB; expresión neutra.",
    }),
    "canada-visa": buildEsCopy({
      country: "Canadá",
      name: "Foto Visa Canadá (IRCC 35×45 mm)",
      shortLabel: "Visa Canadá IRCC",
      metaTitle: "Foto Visa Canadá IRCC (35×45 mm, 420×540 px, 60–240 KB) gratis",
      metaDescription:
        "Crea tu foto digital para visa o permiso de Canadá (IRCC): 420×540 px, 300 DPI, 60–240 KB y fondo blanco, 100 % local en el navegador.",
      h1: "Foto para Visa de Canadá (IRCC 35×45 mm)",
      intro:
        "Recorta y valida tu fotografía según la normativa de IRCC Canadá (420×540 px, 60–240 KB, 300 DPI) sin subir tus documentos personales.",
      backgroundLabel: "Blanco liso o muy claro",
      sizeNote: "35×45 mm (420×540 px), JPG entre 60 KB y 240 KB, cabeza 68 %–78 %.",
    }),
    "japan-visa": buildEsCopy({
      country: "Japón",
      name: "Foto Visa Japón (45×45 mm)",
      shortLabel: "Visa Japón 45×45",
      metaTitle: "Foto Visa Japón 45×45 mm (531×531 px, 300 DPI) — Creador gratis local",
      metaDescription:
        "Crea una foto oficial cuadrada de 45×45 mm (531×531 px, 300 DPI) para visado japonés o eVISA en tu navegador sin subir imágenes.",
      h1: "Creador de foto para Visa de Japón (45×45 mm)",
      intro:
        "Ajusta tu retrato al formato cuadrado oficial de 45×45 mm (531×531 px a 300 DPI) para solicitudes consulares y Japan eVISA, 100 % en tu dispositivo.",
      backgroundLabel: "Blanco liso sin patrones",
      sizeNote: "45×45 mm (531×531 px @ 300 DPI); cabeza 68 %–78 %; ≤ 240 KB.",
    }),
    "australia-passport": buildEsCopy({
      country: "Australia",
      name: "Foto Pasaporte y Visa Australia (35×45 mm)",
      shortLabel: "Pasaporte Australia",
      metaTitle: "Foto Pasaporte y Visa Australia (35×45 mm, 413×531 px) gratis local",
      metaDescription:
        "Prepara fotos oficiales de 35×45 mm (413×531 px, 300 DPI) para pasaporte australiano e ImmiAccount localmente en tu navegador.",
      h1: "Creador de foto para Pasaporte y Visa de Australia (35×45 mm)",
      intro:
        "Cumple las especificaciones biométricas de Australia (35×45 mm, 413×531 px, rostro 32–36 mm) y exporta JPG digital o hoja imprimible 4×6.",
      backgroundLabel: "Blanco liso o gris muy claro",
      sizeNote: "35×45 mm (413×531 px @ 300 DPI); altura de cabeza 71 %–80 %; ≤ 300 KB.",
    }),
    "china-visa": buildEsCopy({
      country: "China",
      name: "Foto Visa China (COVA 33×48 mm)",
      shortLabel: "Visa China COVA",
      metaTitle: "Foto Visa China COVA 33×48 mm (390×567 px, 40–120 KB) gratis",
      metaDescription:
        "Crea y verifica tu foto oficial para el sistema COVA de visa china: 33×48 mm (390×567 px), 40–120 KB, 300 DPI y fondo blanco, sin subir archivos.",
      h1: "Creador y verificador de foto Visa China (COVA 33×48 mm)",
      intro:
        "Genera el formato estricto exigido por COVA (390×567 px, 40–120 KB, 300 DPI, fondo blanco puro) directamente en tu navegador.",
      backgroundLabel: "Blanco puro",
      sizeNote: "33×48 mm (390×567 px @ 300 DPI); archivo JPG entre 40 KB y 120 KB.",
    }),
    "india-pan-card": buildEsCopy({
      country: "India",
      name: "Foto Tarjeta PAN India (NSDL / UTIITSL)",
      shortLabel: "PAN Card India",
      metaTitle: "Foto PAN Card India (2.5×3.5 cm, 295×413 px, 10–50 KB) gratis local",
      metaDescription:
        "Recorta y comprime tu foto para solicitud PAN Card (NSDL / UTIITSL) a 2.5×3.5 cm, 300 DPI y menos de 50 KB localmente sin subir tu documento.",
      h1: "Creador de foto PAN Card India (2.5×3.5 cm, ≤50 KB)",
      intro:
        "Cumple el límite estricto de 10–50 KB y 2.5×3.5 cm (295×413 px) para los portales NSDL y UTIITSL en segundos desde tu navegador.",
      backgroundLabel: "Blanco liso",
      sizeNote: "2.5×3.5 cm (295×413 px @ 300 DPI); JPG entre 10 KB y 50 KB.",
    }),
    "india-ssc-exam": buildEsCopy({
      country: "India",
      name: "Foto Examen SSC India (20–50 KB)",
      shortLabel: "Examen SSC India",
      metaTitle: "Foto Examen SSC India (3.5×4.5 cm, 20–50 KB) — Redimensionador gratis",
      metaDescription:
        "Ajusta tu foto de examen SSC a 3.5×4.5 cm (413×531 px) y 20–50 KB exactos sin perder nitidez, 100 % local en tu navegador.",
      h1: "Creador de foto para Examen SSC (3.5×4.5 cm, 20–50 KB)",
      intro:
        "Recorta a 3.5×4.5 cm y comprime automáticamente entre 20 KB y 50 KB para formularios SSC CGL, CHSL y MTS sin subir tu foto.",
      backgroundLabel: "Blanco o fondo muy claro",
      sizeNote: "3.5×4.5 cm (413×531 px @ 300 DPI); JPG exacto entre 20 KB y 50 KB.",
    }),
    "india-upsc-exam": buildEsCopy({
      country: "India",
      name: "Foto Examen UPSC India (500×500 px)",
      shortLabel: "Examen UPSC India",
      metaTitle: "Foto Examen UPSC India (500×500 px, 20–300 KB) — Gratis y local",
      metaDescription:
        "Crea tu foto oficial cuadrada de 500×500 px (20–300 KB, 300 DPI) para formularios UPSC localmente en tu navegador.",
      h1: "Creador de foto para Examen UPSC (500×500 px)",
      intro:
        "Formato cuadrado 500×500 px (dentro del rango oficial 350–1000 px) y 20–300 KB para el portal UPSC, procesado en tu dispositivo.",
      backgroundLabel: "Blanco liso",
      sizeNote: "500×500 px (rango 350–1000 px); JPG entre 20 KB y 300 KB.",
    }),
    "india-passport-visa": buildEsCopy({
      country: "India",
      name: "Foto Pasaporte y e-Visa India (2×2 in)",
      shortLabel: "e-Visa India",
      metaTitle: "Foto e-Visa y Pasaporte India (2×2 in, 600×600 px) gratis local",
      metaDescription:
        "Crea una foto cuadrada 2×2 pulgadas (600×600 px, 10–300 KB, fondo blanco) para e-Visa y pasaporte de la India sin subir archivos.",
      h1: "Creador de foto Pasaporte y e-Visa India (2×2 in)",
      intro:
        "Recorta a 600×600 px con cabecera 300 DPI y peso entre 10 KB y 300 KB para solicitudes de e-Visa y pasaporte indio.",
      backgroundLabel: "Blanco liso",
      sizeNote: "2×2 pulgadas (600×600 px @ 300 DPI); JPG entre 10 KB y 300 KB.",
    }),
    "china-id-1-inch": buildEsCopy({
      country: "China",
      name: "Foto Carné 1 pulgada China (25×35 mm)",
      shortLabel: "Foto 1 pulgada (25×35)",
      metaTitle: "Foto carné 1 pulgada 25×35 mm (295×413 px, ≤50 KB) gratis local",
      metaDescription:
        "Crea fotos estándar de 1 pulgada (25×35 mm, 295×413 px, 300 DPI, 10–50 KB) con cambio de fondo blanco, azul o rojo en tu navegador.",
      h1: "Foto estándar 1 pulgada (25×35 mm, 295×413 px)",
      intro:
        "Dimensiones exactas 25×35 mm (295×413 px a 300 DPI, 10–50 KB) con fondo blanco, azul o rojo y hoja 4×6 lista para imprimir.",
      backgroundLabel: "Blanco, azul o rojo estándar",
      sizeNote: "25×35 mm (295×413 px @ 300 DPI); JPG entre 10 KB y 50 KB.",
    }),
    "china-id-2-inch": buildEsCopy({
      country: "China",
      name: "Foto Carné 2 pulgadas China (35×49 mm)",
      shortLabel: "Foto 2 pulgadas (35×49)",
      metaTitle: "Foto carné 2 pulgadas 35×49 mm (413×579 px, ≤100 KB) gratis local",
      metaDescription:
        "Genera fotos estándar de 2 pulgadas (35×49 mm, 413×579 px, 300 DPI, 20–100 KB) y plantilla imprimible 4×6 sin subir tus archivos.",
      h1: "Foto estándar 2 pulgadas (35×49 mm, 413×579 px)",
      intro:
        "Recorta a 35×49 mm (413×579 px a 300 DPI, 20–100 KB) para trámites, títulos y solicitudes oficiales directamente en tu navegador.",
      backgroundLabel: "Blanco, azul o rojo estándar",
      sizeNote: "35×49 mm (413×579 px @ 300 DPI); JPG entre 20 KB y 100 KB.",
    }),
  },
  ja: {
    "us-passport": buildJaCopy({
      country: "アメリカ",
      name: "アメリカ パスポート写真 (2×2 インチ)",
      shortLabel: "米国パスポート",
      metaTitle: "アメリカ パスポート写真作成・チェック (2×2 インチ / 600×600px 無料)",
      metaDescription:
        "米国パスポート規格（2×2 インチ・600×600px・300 DPI・240KB以下・白背景）の証明写真をブラウザ内ローカルで無料作成。アップロード不要。",
      h1: "アメリカ パスポート写真作成＆規格チェック (2×2 インチ)",
      intro:
        "600×600px・頭長比 50%–69%・300 DPI・240KB 以下の米国公式規格に合わせてローカル処理。デジタル JPG と 4×6 印刷シートを無料で書き出せます。",
      backgroundLabel: "無地の白またはオフホワイト",
      sizeNote: "2×2 インチ正方形（51×51 mm）・頭長比 50%–69%・240 KB 以下。",
    }),
    "us-dv-lottery": buildJaCopy({
      country: "アメリカ",
      name: "アメリカ DV抽選（グリーンカード）写真",
      shortLabel: "米国 DV抽選",
      metaTitle: "DV抽選（グリーンカード）写真作成・チェッカー (600×600px / 240KB以下)",
      metaDescription:
        "アメリカ多様性ビザ抽選（DV Lottery）公式規格の 600×600px・300 DPI・240KB 以下 JPG をサーバー送信なしで無料作成。",
      h1: "アメリカ DV抽選（グリーンカード）写真作成＆規格チェック",
      intro:
        "DV Lottery 公式要件（600×600px・240KB 以下・頭長 50%–69%・眼鏡なし）をブラウザ内で即座にチェックし、審査に通りやすい写真を作成します。",
      backgroundLabel: "影のない無地の白",
      sizeNote: "600×600 px（2×2 インチ）・JPG 240 KB 以下・眼鏡不可。",
    }),
    "us-visa": buildJaCopy({
      country: "アメリカ",
      name: "アメリカ ビザ写真 (DS-160)",
      shortLabel: "米国ビザ DS-160",
      metaTitle: "アメリカ ビザ DS-160 写真作成 (600×600px / 240KB以下 無料・ローカル)",
      metaDescription:
        "米国ビザオンライン申請 DS-160 用の 600×600px・300 DPI・240KB 以下・白背景写真をブラウザ内ローカルで無料作成。",
      h1: "アメリカ ビザ写真作成＆チェック (DS-160 規格)",
      intro:
        "DS-160 申請フォームでエラーになりにくい 600×600px・240KB 以下・300 DPI の JPG をアップロードなしで作成できます。",
      backgroundLabel: "均一な白背景",
      sizeNote: "600×600 px（2×2 インチ）・JPG 240 KB 以下・無表情・眼鏡なし。",
    }),
    "schengen-visa": buildJaCopy({
      country: "シェンゲン圏（欧州）",
      name: "シェンゲンビザ写真 (35×45 mm)",
      shortLabel: "シェンゲン 35×45",
      metaTitle: "シェンゲンビザ写真作成 (35×45 mm / 413×531px) 無料・アップロード不要",
      metaDescription:
        "フランス・ドイツ・イタリア・スペインなどシェンゲン圏ビザ用の 35×45 mm（413×531px・300 DPI・顔比率 70–80%）証明写真をローカル作成。",
      h1: "シェンゲンビザ写真作成＆規格チェック (35×45 mm)",
      intro:
        "欧州バイオメトリクス規格 35×45 mm（413×531px・300 DPI・頭長 70%–80%）に対応。日本のパスポート（35×45 mm）の目安にも便利です。",
      backgroundLabel: "明るい無地の白または淡いグレー",
      sizeNote: "35×45 mm（413×531 px @ 300 DPI）・頭長比 70%–80%・200 KB 以下。",
    }),
    "uk-passport": buildJaCopy({
      country: "イギリス",
      name: "イギリス パスポート写真 (35×45 mm)",
      shortLabel: "英国パスポート",
      metaTitle: "イギリス パスポート・ビザ写真作成 (600×750px / 35×45 mm 無料)",
      metaDescription:
        "英国 HMPO オンライン申請用の 600×750px（50–500KB・淡いグレーまたはクリーム背景）デジタル証明写真をローカルで無料作成。",
      h1: "イギリス パスポート デジタル写真作成 (600×750 px)",
      intro:
        "英国オンライン申請の基準（600×750px・50–500KB・淡い無地背景）に合わせてトリミング・確認し、安全にローカル保存できます。",
      backgroundLabel: "無地の淡いグレーまたはクリーム色",
      sizeNote: "35×45 mm / デジタル 600×750 px・50–500 KB。",
    }),
    "canada-visa": buildJaCopy({
      country: "カナダ",
      name: "カナダ ビザ写真 (IRCC 35×45 mm)",
      shortLabel: "カナダ IRCC",
      metaTitle: "カナダ ビザ IRCC 写真作成 (35×45 mm / 420×540px / 60–240KB 無料)",
      metaDescription:
        "カナダ IRCC オンライン申請用の 420×540px・300 DPI・60–240KB デジタル写真をサーバー送信なしで無料作成。",
      h1: "カナダ ビザ写真作成＆チェック (IRCC 35×45 mm)",
      intro:
        "カナダ移民局（IRCC）のデジタル規格（420×540px・60–240KB・300 DPI）に準拠した証明写真をブラウザ内で作成します。",
      backgroundLabel: "無地の白または非常に明るい色",
      sizeNote: "35×45 mm（420×540 px）・JPG 60–240 KB・頭長比 68%–78%。",
    }),
    "japan-visa": buildJaCopy({
      country: "日本",
      name: "日本ビザ・eVISA 写真 (45×45 mm)",
      shortLabel: "日本ビザ 45×45",
      metaTitle: "日本ビザ・eVISA 証明写真作成 (45×45 mm / 531×531px / 300 DPI 無料)",
      metaDescription:
        "日本ビザ・JAPAN eVISA 用の正方形 45×45 mm（531×531px・300 DPI・白背景）証明写真をアップロード不要・無料で作成。4×6 印刷シート対応。",
      h1: "日本ビザ・eVISA 証明写真作成＆チェック (45×45 mm)",
      intro:
        "日本の査証申請・JAPAN eVISA で求められる 45×45 mm 正方形（531×531px・300 DPI・無地背景）をガイド線に沿って正確に作成できます。",
      backgroundLabel: "無地の白（柄・影なし）",
      sizeNote: "45×45 mm 正方形（531×531 px @ 300 DPI）・頭長比 68%–78%・240 KB 以下。",
    }),
    "australia-passport": buildJaCopy({
      country: "オーストラリア",
      name: "オーストラリア パスポート・ビザ写真 (35×45 mm)",
      shortLabel: "豪州パスポート",
      metaTitle: "オーストラリア パスポート・ビザ写真作成 (35×45 mm / 413×531px 無料)",
      metaDescription:
        "オーストラリアパスポートおよび ImmiAccount 用の 35×45 mm（413×531px・300 DPI）証明写真をブラウザ内ローカルで無料作成。",
      h1: "オーストラリア パスポート＆ビザ写真作成 (35×45 mm)",
      intro:
        "豪州公式規格（35×45 mm・413×531px・頭長 32–36 mm）に正確に合わせてトリミングし、デジタル JPG や 4×6 印刷用シートを出力します。",
      backgroundLabel: "無地の白または淡いグレー",
      sizeNote: "35×45 mm（413×531 px @ 300 DPI）・頭長比 71%–80%・300 KB 以下。",
    }),
    "china-visa": buildJaCopy({
      country: "中国",
      name: "中国ビザ写真 (COVA 33×48 mm)",
      shortLabel: "中国ビザ COVA",
      metaTitle: "中国ビザ COVA 写真作成・チェック (33×48 mm / 390×567px / 40–120KB)",
      metaDescription:
        "中国ビザオンライン申請 COVA 用の 33×48 mm（390×567px・40–120KB・300 DPI・純白背景）写真をアップロードなしで無料作成。",
      h1: "中国ビザ写真作成＆規格チェック (COVA 33×48 mm)",
      intro:
        "審査の厳しい COVA システムの要件（390×567px・40–120KB・純白背景・300 DPI）をワンクリックで満たせるローカル作成ツールです。",
      backgroundLabel: "純白（無地・影なし）",
      sizeNote: "33×48 mm（390×567 px @ 300 DPI）・JPG 40–120 KB。",
    }),
    "india-pan-card": buildJaCopy({
      country: "インド",
      name: "インド PANカード写真 (NSDL / UTIITSL)",
      shortLabel: "インド PAN",
      metaTitle: "インド PANカード写真作成 (2.5×3.5 cm / 295×413px / 10–50KB 無料)",
      metaDescription:
        "インド PAN カード（NSDL / UTIITSL）申請用の 2.5×3.5 cm・300 DPI・10–50KB JPG をブラウザ内で無料作成。",
      h1: "インド PANカード写真作成 (2.5×3.5 cm / 50KB以下)",
      intro:
        "NSDL / UTIITSL ポータル向けの 2.5×3.5 cm（295×413px・10–50KB・300 DPI）をサーバー送信なしで自動作成します。",
      backgroundLabel: "無地の白",
      sizeNote: "2.5×3.5 cm（295×413 px @ 300 DPI）・JPG 10–50 KB。",
    }),
    "india-ssc-exam": buildJaCopy({
      country: "インド",
      name: "インド SSC試験写真 (20–50 KB)",
      shortLabel: "インド SSC試験",
      metaTitle: "インド SSC試験写真作成 (3.5×4.5 cm / 20–50KB) 無料・ローカル",
      metaDescription:
        "インド SSC 試験出願用の 3.5×4.5 cm（413×531px・20–50KB）JPG 写真を画質を保ったままローカルで無料作成。",
      h1: "インド SSC試験写真作成 (3.5×4.5 cm / 20–50 KB)",
      intro:
        "3.5×4.5 cm へのトリミングと 20–50KB の厳密な容量調整をブラウザ内で一括処理します。",
      backgroundLabel: "無地の白または明るい背景",
      sizeNote: "3.5×4.5 cm（413×531 px @ 300 DPI）・JPG 20–50 KB。",
    }),
    "india-upsc-exam": buildJaCopy({
      country: "インド",
      name: "インド UPSC試験写真 (500×500 px)",
      shortLabel: "インド UPSC試験",
      metaTitle: "インド UPSC試験写真作成 (500×500px / 20–300KB) 無料・ローカル",
      metaDescription:
        "UPSC オンライン出願用の 500×500px（20–300KB・300 DPI）正方形写真をブラウザ内で無料作成。",
      h1: "インド UPSC試験写真作成 (500×500 px)",
      intro:
        "公式許容範囲（350–1000px）の標準 500×500px・20–300KB JPG をプライバシーを守りながらローカル出力します。",
      backgroundLabel: "無地の白",
      sizeNote: "500×500 px（許容 350–1000 px）・JPG 20–300 KB。",
    }),
    "india-passport-visa": buildJaCopy({
      country: "インド",
      name: "インド パスポート・e-Visa 写真 (2×2 インチ)",
      shortLabel: "インド e-Visa",
      metaTitle: "インド e-Visa・パスポート写真作成 (2×2 インチ / 600×600px 無料)",
      metaDescription:
        "インド e-Visa・パスポート申請用の 2×2 インチ（600×600px・10–300KB・白背景）証明写真をローカルで無料作成。",
      h1: "インド パスポート＆e-Visa 写真作成 (2×2 インチ)",
      intro:
        "600×600px 正方形・300 DPI・10–300KB のインド e-Visa 公式規格に準拠した JPG をアップロードなしで作成できます。",
      backgroundLabel: "無地の白",
      sizeNote: "2×2 インチ（600×600 px @ 300 DPI）・JPG 10–300 KB。",
    }),
    "china-id-1-inch": buildJaCopy({
      country: "中国",
      name: "中国 1寸証明写真 (25×35 mm)",
      shortLabel: "中国 1寸 (25×35)",
      metaTitle: "中国 1寸証明写真作成 (25×35 mm / 295×413px / 50KB以下 無料)",
      metaDescription:
        "25×35 mm（295×413px・300 DPI・10–50KB）の標準 1寸証明写真と 4×6 印刷シートを白・青・赤背景でローカル無料作成。",
      h1: "標準 1寸証明写真作成 (25×35 mm / 295×413 px)",
      intro:
        "25×35 mm・295×413px・300 DPI・10–50KB の規格に合わせてトリミングし、白・青・赤の背景色変更にも対応します。",
      backgroundLabel: "白・青・赤（用途に応じて選択）",
      sizeNote: "25×35 mm（295×413 px @ 300 DPI）・JPG 10–50 KB。",
    }),
    "china-id-2-inch": buildJaCopy({
      country: "中国",
      name: "中国 2寸証明写真 (35×49 mm)",
      shortLabel: "中国 2寸 (35×49)",
      metaTitle: "中国 2寸証明写真作成 (35×49 mm / 413×579px / 100KB以下 無料)",
      metaDescription:
        "35×49 mm（413×579px・300 DPI・20–100KB）の標準 2寸証明写真と 4×6 印刷シートをブラウザ内ローカルで無料作成。",
      h1: "標準 2寸証明写真作成 (35×49 mm / 413×579 px)",
      intro:
        "35×49 mm・413×579px・300 DPI・20–100KB の規格に準拠したデジタル JPG と 4×6 印刷レイアウトを無料で出力できます。",
      backgroundLabel: "白・青・赤（用途に応じて選択）",
      sizeNote: "35×49 mm（413×579 px @ 300 DPI）・JPG 20–100 KB。",
    }),
  },
};
