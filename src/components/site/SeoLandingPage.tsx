import { ToolIntro } from "@/components/site/ToolIntro";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routes";
import { CompressorApp } from "@/components/compressor/CompressorApp";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Header } from "@/components/site/Header";

type SeoLandingPageProps = {
  title: string;
  description: string;
  bullets: string[];
  guideTitle: string;
  guide: string[];
  locale?: Locale;
  breadcrumbLabel: string;
  compressorDefaults?: {
    targetKb?: number;
    format?: "auto" | "jpeg" | "png" | "webp";
  };
  tipsSection?: {
    title: string;
    items: Array<{
      heading: string;
      body: string;
    }>;
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedGuides?: Array<{
    label: string;
    href: string;
  }>;
};

const localeUi: Record<
  Locale,
  { faq: string; related: string; step: string; tools: Array<[string, string]> }
> = {
  en: {
    faq: "FAQ",
    related: "Related compression tasks",
    step: "Step",
    tools: [
      ["Compress JPG", "/compress-jpg"],
      ["Compress PNG", "/compress-png"],
      ["Compress WebP", "/compress-webp"],
      ["Compress image to 50KB", "/compress-image-to-50kb"],
      ["Compress image to 100KB", "/compress-image-to-100kb"],
      ["Batch image compressor", "/batch-image-compressor"],
      ["Compress without upload", "/compress-image-without-upload"],
    ],
  },
  zh: {
    faq: "常见问题",
    related: "相关压缩任务",
    step: "步骤",
    tools: [
      ["压缩 JPG", "/zh/compress-jpg"],
      ["压缩 PNG", "/zh/compress-png"],
      ["压缩 WebP", "/zh/compress-webp"],
      ["图片压缩到 50KB", "/zh/compress-image-to-50kb"],
      ["图片压缩到 100KB", "/zh/compress-image-to-100kb"],
      ["批量图片压缩", "/zh/batch-image-compressor"],
      ["不上传图片压缩", "/zh/compress-image-without-upload"],
    ],
  },
  es: {
    faq: "Preguntas frecuentes",
    related: "Herramientas relacionadas",
    step: "Paso",
    tools: [
      ["Comprimir a 50 KB", "/es/compress-image-to-50kb"],
      ["Comprimir a 100 KB", "/es/compress-image-to-100kb"],
      ["Cambiar tamaño", "/es/resize-image"],
      ["Convertir formato", "/es/convert-image"],
      ["Recortar imagen", "/es/crop-image"],
      ["Imágenes a PDF", "/es/images-to-pdf"],
    ],
  },
  "pt-br": {
    faq: "Perguntas frequentes",
    related: "Ferramentas relacionadas",
    step: "Etapa",
    tools: [
      ["Comprimir para 50 KB", "/pt-br/compress-image-to-50kb"],
      ["Comprimir para 100 KB", "/pt-br/compress-image-to-100kb"],
      ["Redimensionar imagem", "/pt-br/resize-image"],
      ["Converter formato", "/pt-br/convert-image"],
      ["Recortar imagem", "/pt-br/crop-image"],
      ["Imagens para PDF", "/pt-br/images-to-pdf"],
    ],
  },
  ja: {
    faq: "よくある質問",
    related: "関連ツール",
    step: "手順",
    tools: [
      ["画像を50KB以下に圧縮", "/ja/compress-image-to-50kb"],
      ["画像を100KB以下に圧縮", "/ja/compress-image-to-100kb"],
      ["画像リサイズ", "/ja/resize-image"],
      ["形式変換", "/ja/convert-image"],
      ["画像切り抜き", "/ja/crop-image"],
      ["画像をPDFに変換", "/ja/images-to-pdf"],
    ],
  },
};

export function SeoLandingPage({
  title,
  description,
  bullets,
  guideTitle,
  guide,
  tipsSection,
  faqs,
  locale = "en",
  breadcrumbLabel,
  compressorDefaults,
  relatedGuides = [],
}: SeoLandingPageProps) {
  const ui = localeUi[locale];
  const labels = {
    faq: ui.faq,
    related: ui.related,
  };
  const relatedTools = ui.tools;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: title,
    description: description,
    step: guide.map((stepText, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `${ui.step} ${index + 1}`,
      text: stepText,
    })),
  };
  void localePath;

  return (
    <div className="grain flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-10 sm:px-8">
        <div className="tool-breadcrumb"><Breadcrumb locale={locale} items={[{ label: breadcrumbLabel }]} /></div>
        <ToolIntro title={title} description={description} locale={locale} showTrustPills />

        <section>
          <CompressorApp
            locale={locale}
            initialTargetKb={compressorDefaults?.targetKb}
            initialFormat={compressorDefaults?.format}
          />
        </section>

        {bullets.length > 0 ? (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {bullets.map((bullet) => (
              <li
                key={bullet}
                className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm leading-6 text-slate-700"
              >
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}

        {tipsSection ? (
          <section className="mt-8 rounded-xl border border-[var(--line)] bg-white p-6">
            <h2 className="text-xl font-semibold">{tipsSection.title}</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {tipsSection.items.map((item) => (
                <div key={item.heading} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <h3 className="text-base font-semibold text-foreground">{item.heading}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <article className="rounded-xl border border-[var(--line)] bg-white p-6">
            <h2 className="text-xl font-semibold">{guideTitle}</h2>
            <ol className="mt-5 grid gap-4">
              {guide.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e8f0e5] text-sm font-medium text-[#315b46]">
                    {index + 1}
                  </span>
                  <span className="leading-7 text-slate-600">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-xl border border-[var(--line)] bg-white p-6">
            <h2 className="text-xl font-semibold">{labels.faq}</h2>
            <div className="mt-5 grid gap-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-lg border border-slate-200 bg-white p-4">
                  <summary className="cursor-pointer text-sm font-medium">{faq.question}</summary>
                  <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6">
          <h2 className="font-black">{labels.related}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {relatedGuides.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-black text-teal-800 hover:border-teal-700"
              >
                {label}
              </Link>
            ))}
            {relatedTools.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black hover:border-foreground"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <SiteFooter locale={locale} />
    </div>
  );
}
