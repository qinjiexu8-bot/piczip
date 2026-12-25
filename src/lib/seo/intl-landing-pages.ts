import type { AddedLocale } from "@/lib/i18n/config";
import type { LandingPageCopy } from "./landing-pages";

export type IntlCompressSlug = "compress-image-to-50kb" | "compress-image-to-100kb";

export type IntlLandingPageEntry = LandingPageCopy & {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  breadcrumbLabel: string;
  compressorDefaults: {
    targetKb: number;
    format?: "auto" | "jpeg" | "png" | "webp";
  };
  relatedGuides: Array<{ label: string; href: string }>;
};

export const intlCompressSlugs: IntlCompressSlug[] = [
  "compress-image-to-50kb",
  "compress-image-to-100kb",
];

export function isIntlCompressSlug(value: string): value is IntlCompressSlug {
  return (intlCompressSlugs as string[]).includes(value);
}

export const intlLandingPages: Record<AddedLocale, Record<IntlCompressSlug, IntlLandingPageEntry>> = {
  es: {
    "compress-image-to-50kb": {
      metaTitle: "Comprimir imagen a 50 KB gratis sin subir archivos",
      metaDescription:
        "Reduce fotos de pasaporte, DNI, trámites y firmas a menos de 50 KB en tu navegador sin subir imágenes a ningún servidor. Salida JPG lista para formularios.",
      h1: "Comprimir una imagen a 50 KB sin subirla",
      intro:
        "Cumple límites estrictos de 20 KB a 50 KB en trámites oficiales, fotos de pasaporte, visados y formularios de examen directamente desde tu navegador, sin enviar tus archivos a un servidor.",
      breadcrumbLabel: "Comprimir a 50 KB",
      compressorDefaults: { targetKb: 50, format: "jpeg" },
      bullets: [
        "Preajustado a 50 KB en formato JPG para portales de trámites, visados y exámenes.",
        "100% local en el navegador: tus fotos de identidad nunca salen de tu dispositivo.",
        "Búsqueda automática de calidad para quedar justo por debajo de 50 KB.",
        "Combínalo con ancho máximo (400–800 px) para mantener rostros y firmas nítidos.",
      ],
      guideTitle: "Cómo comprimir una foto a menos de 50 KB sin que se vea borrosa",
      guide: [
        "Arrastra tu foto tipo carné, documento o firma. El objetivo ya está configurado en 50 KB y formato JPG.",
        "Si la foto original es muy grande, reduce el ancho máximo a 500–800 px para conservar la nitidez del rostro.",
        "Pulsa Comprimir imágenes y espera a que PicZip encuentre la mejor calidad por debajo de 50 KB.",
        "Comprueba el peso final en KB y descarga el archivo antes de subirlo al formulario.",
      ],
      tipsSection: {
        title: "Consejos para pasar formularios estrictos de 50 KB",
        items: [
          {
            heading: "Usa JPG para trámites oficiales",
            body: "Muchos portales gubernamentales rechazan WebP o PNG pesados. Mantener la salida en JPG garantiza compatibilidad.",
          },
          {
            heading: "Baja el ancho antes de sacrificar calidad",
            body: "Un retrato de 600 px en 45 KB se ve mucho más claro que una foto de 2500 px comprimida al extremo.",
          },
          {
            heading: "Deja un margen de seguridad",
            body: "Si un portal calcula 50 KB como 50 000 bytes exactos y rechaza 49 KB, ajusta el objetivo a 45 o 46 KB.",
          },
        ],
      },
      faqs: [
        {
          question: "¿Es seguro comprimir mi foto de pasaporte o DNI aquí?",
          answer:
            "Sí. Todo el proceso ocurre dentro de tu navegador en local. Ninguna imagen se sube ni se guarda en un servidor externo.",
        },
        {
          question: "¿Por qué un formulario rechazó mi foto de 49,5 KB si el límite es 50 KB?",
          answer:
            "Algunos sistemas calculan 1 KB como 1000 bytes (50 000 bytes) en lugar de 1024 bytes. Configura el objetivo en 45 KB para tener margen seguro.",
        },
        {
          question: "¿También puedo comprimir una firma a 20 KB o 30 KB?",
          answer:
            "Sí. Solo cambia el objetivo de 50 a 20 o 30 KB, ajusta el ancho máximo a 300–500 px y mantén el formato JPG.",
        },
      ],
      relatedGuides: [
        {
          label: "Creador de fotos de pasaporte, visa y examen (300 DPI + KB exactos)",
          href: "/es/passport-photo",
        },
        {
          label: "Foto Visa Schengen 35×45 mm — Creador y verificador gratis",
          href: "/es/passport-photo/schengen-visa",
        },
        {
          label: "Guía: comprimir una imagen a 100 KB sin subirla",
          href: "/es/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "Guía: cambiar el tamaño por píxeles o porcentaje",
          href: "/es/guides/resize-images-by-pixels-or-percentage",
        },
      ],
    },
    "compress-image-to-100kb": {
      metaTitle: "Comprimir imagen a 100 KB online gratis (Sin subir)",
      metaDescription:
        "Reduce imágenes JPG, PNG o WebP a menos de 100 KB localmente en tu navegador. Sin registro, sin subida al servidor y con descarga en ZIP.",
      h1: "Comprimir una imagen a 100 KB en tu navegador",
      intro:
        "Ajusta tus fotos y documentos a un límite máximo de 100 KB sin subir archivos a internet. Ideal para currículums, formularios online, fotos de perfil y correos.",
      breadcrumbLabel: "Comprimir a 100 KB",
      compressorDefaults: { targetKb: 100 },
      bullets: [
        "Preajuste de 100 KB listo para formularios web, empleo y portales educativos.",
        "Algoritmo local que busca automáticamente la mejor calidad dentro del límite.",
        "Elige salida Automática, JPG o WebP según las reglas del portal.",
        "Admite hasta 50 imágenes por lote con descarga en un solo ZIP.",
      ],
      guideTitle: "Cómo reducir una imagen a menos de 100 KB",
      guide: [
        "Añade tu archivo JPG, PNG o WebP; el tamaño objetivo ya está en 100 KB.",
        "Usa salida Automática para web o selecciona JPG si el formulario solo acepta archivos .jpg.",
        "Si una foto muy grande queda borrosa o supera 100 KB, baja el ancho máximo a 1200–1600 px y repite.",
        "Verifica el tamaño final y descarga tu imagen o el lote completo en ZIP.",
      ],
      tipsSection: {
        title: "Claves para lograr buena nitidez en 100 KB",
        items: [
          {
            heading: "Selecciona JPG para formularios antiguos",
            body: "El modo Automático suele elegir WebP por su menor peso, pero muchos portales de empleo o visas exigen JPG.",
          },
          {
            heading: "Reduce dimensiones de cámara",
            body: "Las fotos de móvil miden 3000–4000 px. Limitar el ancho máximo a 1200–1600 px mejora mucho el detalle final.",
          },
          {
            heading: "Margen para límites decimales",
            body: "Si un sitio exige estrictamente menos de 100 000 bytes, usa 95 KB como objetivo.",
          },
        ],
      },
      faqs: [
        {
          question: "¿Por qué la imagen final pesa 98 KB en lugar de 100 KB exactos?",
          answer:
            "100 KB funciona como techo máximo para que tu archivo pase la validación. PicZip se detiene en el nivel de mayor calidad justo por debajo del límite.",
        },
        {
          question: "¿Qué hago si mi PNG de 4 MB no baja de 100 KB?",
          answer:
            "El formato PNG sin pérdida es muy pesado para fotografías. Cambia la salida a JPG o WebP y reduce el ancho máximo a 1200 px.",
        },
        {
          question: "¿Puedo comprimir varias fotos a 100 KB a la vez?",
          answer:
            "Sí, puedes arrastrar hasta 50 imágenes juntas y descargar todas en un único archivo ZIP.",
        },
      ],
      relatedGuides: [
        {
          label: "Guía: comprimir una imagen a 100 KB sin subirla",
          href: "/es/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "Guía: por qué una imagen comprimida sigue pesando mucho",
          href: "/es/guides/why-compressed-image-is-still-too-large",
        },
      ],
    },
  },
  "pt-br": {
    "compress-image-to-50kb": {
      metaTitle: "Comprimir imagem para 50 KB grátis sem enviar arquivos",
      metaDescription:
        "Reduza fotos 3x4, documentos, passaporte e assinaturas para menos de 50 KB direto no navegador, sem upload. Formato JPG pronto para editais e formulários.",
      h1: "Comprimir imagem para 50 KB sem enviar ao servidor",
      intro:
        "Atenda limites rigorosos de 20 KB a 50 KB em concursos, editais, passaporte, vistos e formulários públicos processando tudo localmente no navegador.",
      breadcrumbLabel: "Comprimir para 50 KB",
      compressorDefaults: { targetKb: 50, format: "jpeg" },
      bullets: [
        "Predefinido para 50 KB em JPG para concursos, documentos e fotos 3x4.",
        "100% local no navegador: suas fotos pessoais nunca saem do aparelho.",
        "Busca automática de qualidade para ficar logo abaixo de 50 KB.",
        "Combine com largura máxima (400–800 px) para manter rostos nítidos.",
      ],
      guideTitle: "Como reduzir uma foto para menos de 50 KB com boa nitidez",
      guide: [
        "Adicione sua foto 3x4, documento ou assinatura. O alvo já está em 50 KB com saída JPG.",
        "Para fotos de celular muito grandes, defina a largura máxima entre 500 px e 800 px antes de comprimir.",
        "Clique em Comprimir imagens e deixe o PicZip ajustar a maior qualidade abaixo de 50 KB.",
        "Confira o tamanho final em KB e baixe o arquivo pronto para envio.",
      ],
      tipsSection: {
        title: "Dicas para passar em portais de 20 KB a 50 KB",
        items: [
          {
            heading: "Use JPG em sistemas oficiais",
            body: "Portais de governo, universidades e concursos costumam exigir .jpg e recusar WebP. Esta página já vem configurada em JPG.",
          },
          {
            heading: "Reduza pixels antes de forçar a qualidade",
            body: "Uma foto de 600 px com 45 KB fica muito mais limpa do que uma imagem de 3000 px comprimida ao extremo.",
          },
          {
            heading: "Deixe uma pequena folga",
            body: "Se o portal usar 50.000 bytes exatos e rejeitar 49,5 KB, altere o alvo para 45 ou 46 KB.",
          },
        ],
      },
      faqs: [
        {
          question: "É seguro comprimir foto de documento ou RG aqui?",
          answer:
            "Sim. O processamento acontece localmente na memória do seu navegador. Nenhuma foto é enviada ou armazenada em servidor.",
        },
        {
          question: "Por que o site recusou minha foto de 49 KB se o limite é 50 KB?",
          answer:
            "Alguns sistemas contam 50 KB como 50.000 bytes em vez de 51.200 bytes. Defina o alvo como 45 KB para garantir aceitação.",
        },
        {
          question: "Também consigo reduzir uma assinatura para 20 KB ou 30 KB?",
          answer:
            "Sim. Basta mudar o alvo para 20 ou 30 KB, reduzir a largura máxima para 300–500 px e manter o formato JPG.",
        },
      ],
      relatedGuides: [
        {
          label: "Guia: comprimir imagem para 100 KB sem fazer upload",
          href: "/pt-br/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "Guia: redimensionar imagens por pixels ou porcentagem",
          href: "/pt-br/guides/resize-images-by-pixels-or-percentage",
        },
      ],
    },
    "compress-image-to-100kb": {
      metaTitle: "Comprimir imagem para 100 KB online grátis (Sem upload)",
      metaDescription:
        "Reduza fotos JPG, PNG ou WebP para menos de 100 KB localmente no navegador. Sem cadastro, sem upload e com download em ZIP em lote.",
      h1: "Comprimir imagem para 100 KB no navegador",
      intro:
        "Reduza JPG, PNG ou WebP para o limite de 100 KB sem enviar seus arquivos para um servidor. Perfeito para formulários, currículos, fotos de perfil e anexos de e-mail.",
      breadcrumbLabel: "Comprimir para 100 KB",
      compressorDefaults: { targetKb: 100 },
      bullets: [
        "Predefinição de 100 KB para formulários, vagas e cadastros online.",
        "Busca automática pela maior qualidade possível abaixo de 100 KB.",
        "Escolha saída Automática, JPG ou WebP conforme a regra do site.",
        "Processe até 50 imagens de uma vez e baixe tudo em um único ZIP.",
      ],
      guideTitle: "Como comprimir uma imagem para menos de 100 KB",
      guide: [
        "Arraste suas imagens JPG, PNG ou WebP; o tamanho alvo já está definido em 100 KB.",
        "Deixe a saída em Automático para sites ou escolha JPG se o formulário exigir .jpg.",
        "Se uma foto muito grande ficar borrada ou acima de 100 KB, reduza a largura máxima para 1200–1600 px.",
        "Confira o peso final e baixe cada imagem ou o arquivo ZIP completo.",
      ],
      tipsSection: {
        title: "Como manter boa qualidade em 100 KB",
        items: [
          {
            heading: "Escolha JPG para formulários antigos",
            body: "O modo Automático pode gerar WebP por ser menor, mas muitos portais só aceitam JPG.",
          },
          {
            heading: "Diminua resoluções exageradas",
            body: "Fotos de celular têm 3000–4000 px. Limitar a largura a 1200–1600 px deixa o arquivo de 100 KB muito mais nítido.",
          },
          {
            heading: "Margem para limites estritos",
            body: "Se o site exigir menos de 100.000 bytes exatos, use 95 KB como meta.",
          },
        ],
      },
      faqs: [
        {
          question: "Por que o resultado ficou com 98 KB em vez de 100 KB exatos?",
          answer:
            "100 KB é tratado como limite máximo. O PicZip para na melhor qualidade possível logo abaixo desse teto.",
        },
        {
          question: "E se meu PNG grande continuar acima de 100 KB?",
          answer:
            "PNG sem perda fica muito grande para fotos. Mude a saída para JPG ou WebP e reduza a largura máxima para 1200 px.",
        },
        {
          question: "Posso comprimir várias imagens para 100 KB juntas?",
          answer:
            "Sim. Adicione até 50 arquivos de uma vez e exporte tudo em um único ZIP.",
        },
      ],
      relatedGuides: [
        {
          label: "Guia: comprimir imagem para 100 KB sem fazer upload",
          href: "/pt-br/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "Guia: por que uma imagem comprimida ainda fica grande",
          href: "/pt-br/guides/why-compressed-image-is-still-too-large",
        },
      ],
    },
  },
  ja: {
    "compress-image-to-50kb": {
      metaTitle: "画像を50KB以下に圧縮（無料・アップロード不要）",
      metaDescription:
        "証明写真・履歴書・パスポート・Web申請用のJPG/PNG画像をサーバーへ送信せずブラウザ内で50KB以下に圧縮。JPG出力プリセットでフォーム審査も安心。",
      h1: "画像をアップロードせずに50KB以下へ圧縮",
      intro:
        "履歴書や資格試験、ビザ・行政手続きの厳しい20KB〜50KB容量制限に。すべての圧縮処理をブラウザ内で完結するため、証明写真や個人情報がサーバーに送信されません。",
      breadcrumbLabel: "50KB以下に圧縮",
      compressorDefaults: { targetKb: 50, format: "jpeg" },
      bullets: [
        "50KB・JPG出力プリセット済みで申請フォームや証明写真にすぐ使える。",
        "完全ローカル処理：証明写真や本人確認画像が外部サーバーに送信されません。",
        "50KB未満に収まる最高画質を自動で探索。",
        "最大幅を400〜800pxに調整すると顔写真や文字もくっきり保てます。",
      ],
      guideTitle: "画質を落とさずに画像を50KB以下へ圧縮する手順",
      guide: [
        "証明写真や申請用画像をドロップします（目標サイズ50KB・JPG出力が設定済みです）。",
        "高解像度のスマホ写真の場合は、最大幅を500〜800pxに下げると輪郭が鮮明に保てます。",
        "「画像を圧縮」をクリックすると、50KB以下に収まる最適な画質をローカルで自動計算します。",
        "圧縮後のKB数を確認し、画像を保存して申請フォームにアップロードします。",
      ],
      tipsSection: {
        title: "20KB〜50KBの厳しい制限をクリアするコツ",
        items: [
          {
            heading: "申請フォームはJPG指定が安全",
            body: "行政・受験・採用システムはWebP非対応のことが多いため、本ページでは標準でJPG出力に固定しています。",
          },
          {
            heading: "画質を下げる前に最大幅を縮める",
            body: "3000pxのまま無理に50KBにするより、600px程度に縮小して45KBにする方がはるかに鮮明です。",
          },
          {
            heading: "1000バイト計算のフォームに備える",
            body: "49.5KBで容量超過と判定される場合は、目標サイズを45KBまたは46KBに設定すると確実に通ります。",
          },
        ],
      },
      faqs: [
        {
          question: "証明写真やマイナンバー等の画像をここで圧縮しても安全ですか？",
          answer:
            "はい。画像の読み込みと圧縮はすべてお使いの端末（ブラウザ内）で行われ、外部サーバーへ送信・保存されることはありません。",
        },
        {
          question: "49KBにしたのに50KB上限のフォームでエラーになるのはなぜですか？",
          answer:
            "システムによっては50KBを50,000バイト（10進法）で計算する場合があります。目標サイズを45KBに設定して再圧縮してください。",
        },
        {
          question: "署名やアイコン用に20KB・30KB以下にもできますか？",
          answer:
            "可能です。目標サイズを20または30に変更し、最大幅を300〜500pxに下げて実行してください。",
        },
      ],
      relatedGuides: [
        {
          label: "パスポート・ビザ・証明写真作成（300 DPI・KB自動調整）",
          href: "/ja/passport-photo",
        },
        {
          label: "日本ビザ・eVISA 証明写真作成（45×45 mm）",
          href: "/ja/passport-photo/japan-visa",
        },
        {
          label: "ガイド：アップロードせずに画像を100KB以下へ圧縮",
          href: "/ja/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "ガイド：ピクセルや割合で画像サイズを変更する方法",
          href: "/ja/guides/resize-images-by-pixels-or-percentage",
        },
      ],
    },
    "compress-image-to-100kb": {
      metaTitle: "画像を100KB以下に圧縮（無料・アップロード不要）",
      metaDescription:
        "JPG・PNG・WebP画像をサーバーへ送信せずブラウザ内で100KB以下に圧縮。登録不要、最大50枚の一括圧縮とZIPダウンロードに対応。",
      h1: "ブラウザ内で画像を100KB以下に圧縮",
      intro:
        "サーバーへのアップロードなしでJPG・PNG・WebPを100KB以下に軽量化。Web申請フォーム、プロフィール画像、メール添付、ブログ画像に最適です。",
      breadcrumbLabel: "100KB以下に圧縮",
      compressorDefaults: { targetKb: 100 },
      bullets: [
        "100KB目標プリセットでフォーム制限やメール添付をすぐクリア。",
        "100KB以内に収まる最もきれいな画質を自動で探索。",
        "用途に合わせて自動・JPG・WebP出力を切り替え可能。",
        "最大50枚をまとめて処理し、1つのZIPで一括保存。",
      ],
      guideTitle: "画像を100KB以下へ軽量化する手順",
      guide: [
        "JPG・PNG・WebP画像を追加します（目標サイズは100KBに設定済みです）。",
        "Web掲載用は「自動」、申請フォームやメール用は「JPG」を選択します。",
        "大きな写真が100KBに収まらない・ぼやける場合は、最大幅を1200〜1600pxに下げて再実行します。",
        "結果の容量を確認し、個別保存またはZIPで一括ダウンロードします。",
      ],
      tipsSection: {
        title: "100KBでもきれいに仕上げるポイント",
        items: [
          {
            heading: "フォーム提出時はJPGを明示指定",
            body: "自動出力は軽量なWebPを選ぶことがあります。JPG指定のフォームでは出力形式をJPGにしてください。",
          },
          {
            heading: "スマホ写真の高解像度を適正化",
            body: "4000pxの元画像を1200〜1600pxに抑えるだけで、100KBでも細部がきれいに残ります。",
          },
          {
            heading: "厳格な100,000バイト制限には95KB",
            body: "わずかな計算差で弾かれるフォームでは、目標サイズを95KBにしておくと安心です。",
          },
        ],
      },
      faqs: [
        {
          question: "ちょうど100KBではなく98KBになるのはなぜですか？",
          answer:
            "100KBは上限値として扱われ、100KB（102,400バイト）を超えない範囲で最も高画質な設定で自動停止するためです。",
        },
        {
          question: "大容量PNGが100KB以下にならない場合は？",
          answer:
            "写真のPNGは容量が大きくなりがちです。出力形式をJPGまたはWebPに切り替え、最大幅を1200px程度に下げてください。",
        },
        {
          question: "複数枚をまとめて100KB以下に圧縮できますか？",
          answer:
            "はい。1回につき最大50枚まで追加でき、圧縮後はZIPファイルでまとめてダウンロードできます。",
        },
      ],
      relatedGuides: [
        {
          label: "ガイド：アップロードせずに画像を100KB以下へ圧縮",
          href: "/ja/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "ガイド：圧縮しても画像サイズが大きいままの原因と対策",
          href: "/ja/guides/why-compressed-image-is-still-too-large",
        },
      ],
    },
  },
};
