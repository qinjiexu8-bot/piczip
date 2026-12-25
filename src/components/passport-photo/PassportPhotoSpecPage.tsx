import Link from "next/link";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { Header } from "@/components/site/Header";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ToolIntro } from "@/components/site/ToolIntro";
import { PassportPhotoApp } from "./PassportPhotoApp";
import { localePath } from "@/lib/i18n/routes";
import { getPassportSpecCopy, passportSpecs, type PassportLocale, type PassportSpec } from "@/lib/passport-photo/specs";

const labels = {
  en: {
    hub: "Passport & ID Photo",
    specsTitle: "Official photo specifications",
    physical: "Physical size",
    pixels: "Digital pixels",
    dpi: "Print resolution",
    head: "Head height ratio",
    bg: "Background",
    fileLimit: "File size limit",
    stepsTitle: "How to make this photo in 3 steps",
    tipsTitle: "Common rejection reasons & tips",
    faqTitle: "Frequently asked questions",
    otherSpecs: "Other popular passport & exam specs",
    stepWord: "Step",
    compress50kb: "Compress Photo to 50 KB",
    compress100kb: "Compress Photo to 100 KB",
  },
  zh: {
    hub: "证件照与签证照",
    specsTitle: "官方规格参数一览",
    physical: "物理尺寸",
    pixels: "电子版像素",
    dpi: "印刷分辨率",
    head: "头高占比区间",
    bg: "背景颜色要求",
    fileLimit: "文件体积限制",
    stepsTitle: "3 步完成合规制作",
    tipsTitle: "常见审核拒收原因与避坑技巧",
    faqTitle: "常见问题",
    otherSpecs: "其他热门国家签证与考试规格",
    stepWord: "步骤",
    compress50kb: "图片压缩到 50 KB",
    compress100kb: "图片压缩到 100 KB",
  },
  es: {
    hub: "Foto Pasaporte y Carné",
    specsTitle: "Especificaciones oficiales",
    physical: "Tamaño físico",
    pixels: "Píxeles digitales",
    dpi: "Resolución de impresión",
    head: "Proporción de cabeza",
    bg: "Fondo requerido",
    fileLimit: "Límite de tamaño",
    stepsTitle: "Cómo crear esta foto en 3 pasos",
    tipsTitle: "Motivos comunes de rechazo y consejos",
    faqTitle: "Preguntas frecuentes",
    otherSpecs: "Otros formatos populares de pasaporte y examen",
    stepWord: "Paso",
    compress50kb: "Comprimir imagen a 50 KB",
    compress100kb: "Comprimir imagen a 100 KB",
  },
  ja: {
    hub: "証明写真・ビザ写真",
    specsTitle: "公式サイズ・規格一覧",
    physical: "印刷サイズ",
    pixels: "デジタル解像度",
    dpi: "印刷解像度",
    head: "頭長比率",
    bg: "背景色",
    fileLimit: "ファイルサイズ制限",
    stepsTitle: "3 ステップで証明写真を作成",
    tipsTitle: "却下されやすいポイントと撮影のコツ",
    faqTitle: "よくある質問",
    otherSpecs: "その他の人気パスポート・試験規格",
    stepWord: "ステップ",
    compress50kb: "画像を 50 KB に圧縮",
    compress100kb: "画像を 100 KB に圧縮",
  },
};

export function PassportPhotoSpecPage({
  locale,
  spec,
}: {
  locale: PassportLocale;
  spec: PassportSpec;
}) {
  const c = getPassportSpecCopy(spec, locale);
  const l = labels[locale];
  const prefix = localePath("/passport-photo", locale);
  const sizeLimitText = spec.minKb ? `${spec.minKb} – ${spec.maxKb} KB (JPG)` : `≤ ${spec.maxKb} KB (JPG)`;
  const related = passportSpecs.filter((item) => item.slug !== spec.slug).slice(0, 8);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: c.h1,
    description: c.intro,
    step: c.steps.map((text, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: `${l.stepWord} ${idx + 1}`,
      text,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div className="grain flex min-h-screen flex-col overflow-x-clip">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-12 sm:px-8">
        <div className="tool-breadcrumb">
          <Breadcrumb
            locale={locale}
            items={[
              { label: l.hub, href: prefix },
              { label: c.shortLabel },
            ]}
          />
        </div>
        <ToolIntro title={c.h1} description={c.intro} locale={locale} showTrustPills />

        <PassportPhotoApp locale={locale} initialSlug={spec.slug} allowSpecSwitch />

        {/* Official Specifications Table */}
        <section className="mt-8 rounded-2xl border border-[#dae5dc] bg-white p-6 shadow-[0_1px_2px_rgba(23,60,54,0.03)]">
          <h2 className="text-xl font-semibold text-[#153c34]">{l.specsTitle}</h2>
          <p className="mt-2 text-sm text-[#586c63]">{c.sizeNote}</p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#60746a]">{l.physical}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#153c34]">{spec.physicalLabel}</dd>
            </div>
            <div className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#60746a]">{l.pixels}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#153c34]">{spec.widthPx} × {spec.heightPx} px</dd>
            </div>
            <div className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#60746a]">{l.dpi}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#153c34]">{spec.dpi} DPI (JFIF)</dd>
            </div>
            <div className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#60746a]">{l.head}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#153c34]">{spec.headMinPct}% – {spec.headMaxPct}%</dd>
            </div>
            <div className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#60746a]">{l.bg}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#153c34]">{c.backgroundLabel}</dd>
            </div>
            <div className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#60746a]">{l.fileLimit}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#153c34]">{sizeLimitText}</dd>
            </div>
          </dl>
        </section>

        {/* Steps + FAQ */}
        <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-2xl border border-[#dae5dc] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#153c34]">{l.stepsTitle}</h2>
            <ol className="mt-5 grid gap-4">
              {c.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8f5ee] text-xs font-bold text-[#087f6b]">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-7 text-slate-600">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-2xl border border-[#dae5dc] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#153c34]">{l.faqTitle}</h2>
            <div className="mt-5 grid gap-3">
              {c.faqs.map((faq) => (
                <details key={faq.question} className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#183d34]">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </article>
        </section>

        {/* Tips */}
        {c.tips.length > 0 ? (
          <section className="mt-8 rounded-2xl border border-[#dae5dc] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#153c34]">{l.tipsTitle}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {c.tips.map((tip) => (
                <div key={tip.heading} className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] p-4">
                  <h3 className="text-base font-semibold text-[#153c34]">{tip.heading}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#586c63]">{tip.body}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Related Specs */}
        <section className="mt-8 rounded-2xl border border-[#dae5dc] bg-white p-6">
          <h2 className="text-base font-semibold text-[#153c34]">{l.otherSpecs}</h2>
          <div className="task-links">
            {related.map((item) => (
              <Link key={item.slug} href={`${prefix}/${item.slug}`}>
                {getPassportSpecCopy(item, locale).shortLabel}
              </Link>
            ))}
            <Link href={prefix}>{l.hub}</Link>
            <Link href={localePath("/compress-image-to-50kb", locale)}>{l.compress50kb}</Link>
            <Link href={localePath("/compress-image-to-100kb", locale)}>{l.compress100kb}</Link>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SiteFooter locale={locale} />
    </div>
  );
}
