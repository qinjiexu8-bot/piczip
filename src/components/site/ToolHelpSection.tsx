import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { isAddedLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routes";
import type { ToolKind } from "@/lib/image-tools/types";
import type { NewFeature } from "@/lib/next-features/catalog";
import { featureGuidePath } from "@/lib/next-features/catalog";
import { featureGuide } from "@/lib/next-features/guides";
import { canvasGuide, canvasGuidePath } from "@/lib/guides/canvas-guides";
import { cropGuidePath, cropGuides } from "@/lib/guides/crop-guide";
import { watermarkGuidePath, watermarkGuides } from "@/lib/guides/watermark-guide";
import { getToolGuide, toolGuidePath } from "@/lib/guides/tool-guides";
import { getTranslatedGuide } from "@/lib/guides/translated-guides";

type HelpLabels = {
  stepsTitle: string;
  faqTitle: string;
  notesTitle: string;
  readGuide: string;
};

const labels: Record<Locale, HelpLabels> = {
  en: { stepsTitle: "How to use this tool", faqTitle: "Common questions", notesTitle: "Good to know", readGuide: "Read the full tested guide" },
  zh: { stepsTitle: "使用步骤", faqTitle: "常见问题", notesTitle: "实用说明", readGuide: "阅读完整实测指南" },
  es: { stepsTitle: "Cómo usar esta herramienta", faqTitle: "Preguntas frecuentes", notesTitle: "Detalles útiles", readGuide: "Leer la guía completa" },
  "pt-br": { stepsTitle: "Como usar esta ferramenta", faqTitle: "Perguntas frequentes", notesTitle: "Boas práticas", readGuide: "Ler o guia completo" },
  ja: { stepsTitle: "使い方ガイド", faqTitle: "よくある質問", notesTitle: "知っておきたいポイント", readGuide: "詳しい実測ガイドを読む" },
};

const slugByTool: Record<"resize" | "convert" | "stitch", "resize-images-by-pixels-or-percentage" | "convert-jpg-png-webp" | "stitch-images-horizontally-vertically"> = {
  resize: "resize-images-by-pixels-or-percentage",
  convert: "convert-jpg-png-webp",
  stitch: "stitch-images-horizontally-vertically",
};

function loadToolHelp(locale: Locale, tool: ToolKind) {
  if (tool === "crop") {
    const g = cropGuides[locale];
    return {
      steps: g.steps,
      faqs: g.faqs.slice(0, 3),
      notes: g.sections.slice(0, 2),
      guideHref: localePath(cropGuidePath, locale),
    };
  }
  if (tool === "watermark") {
    const g = watermarkGuides[locale];
    return {
      steps: g.steps,
      faqs: g.faqs.slice(0, 3),
      notes: g.sections.slice(0, 2),
      guideHref: localePath(watermarkGuidePath, locale),
    };
  }
  if (tool === "padding" || tool === "mosaic") {
    const g = canvasGuide(locale, tool);
    return {
      steps: g.steps,
      faqs: (g.faqs as [string, string][]).slice(0, 3),
      notes: (g.sections as [string, string][]).slice(0, 2),
      guideHref: localePath(canvasGuidePath(tool), locale),
    };
  }
  if (isAddedLocale(locale)) {
    const slug = slugByTool[tool];
    const g = getTranslatedGuide(locale, slug);
    return {
      steps: g.steps,
      faqs: g.faqs.slice(0, 3) as [string, string][],
      notes: g.sections.slice(0, 2) as [string, string][],
      guideHref: localePath(`/guides/${slug}`, locale),
    };
  }
  const g = getToolGuide(tool, locale);
  return {
    steps: g.steps,
    faqs: g.faqs.slice(0, 3).map((item) => [item.question, item.answer] as [string, string]),
    notes: g.sections.slice(0, 2).map((sec) => [sec.title, sec.paragraphs[0]] as [string, string]),
    guideHref: toolGuidePath(g.slug, locale),
  };
}

function loadFeatureHelp(locale: Locale, kind: NewFeature) {
  const g = featureGuide(locale, kind);
  return {
    steps: g.steps,
    faqs: [] as [string, string][],
    notes: g.sections as [string, string][],
    guideHref: localePath(featureGuidePath(kind), locale),
  };
}

export function ToolHelpSection(
  props: { locale: Locale; tool: ToolKind } | { locale: Locale; feature: NewFeature },
) {
  const t = labels[props.locale];
  const data = "tool" in props ? loadToolHelp(props.locale, props.tool) : loadFeatureHelp(props.locale, props.feature);

  return (
    <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <article className="rounded-2xl border border-[#dae5dc] bg-white p-6 shadow-[0_1px_2px_rgba(23,60,54,0.03),0_8px_24px_rgba(23,60,54,0.04)]">
        <h2 className="text-xl font-semibold text-[#153c34]">{t.stepsTitle}</h2>
        <ol className="mt-5 grid gap-4">
          {data.steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8f5ee] text-xs font-bold text-[#087f6b]">
                {index + 1}
              </span>
              <span className="text-sm leading-7 text-slate-600">{step}</span>
            </li>
          ))}
        </ol>
        <Link
          href={data.guideHref}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087f6b] hover:underline underline-offset-4"
        >
          {t.readGuide}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </article>

      <article className="rounded-2xl border border-[#dae5dc] bg-white p-6 shadow-[0_1px_2px_rgba(23,60,54,0.03),0_8px_24px_rgba(23,60,54,0.04)]">
        {data.faqs.length > 0 ? (
          <>
            <h2 className="text-xl font-semibold text-[#153c34]">{t.faqTitle}</h2>
            <div className="mt-5 grid gap-3">
              {data.faqs.map(([question, answer]) => (
                <details key={question} className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#183d34]">
                    {question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-[#153c34]">{t.notesTitle}</h2>
            <div className="mt-5 grid gap-4">
              {data.notes.map(([heading, body]) => (
                <div key={heading} className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] p-4">
                  <h3 className="text-sm font-semibold text-[#183d34]">{heading}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </article>
    </section>
  );
}
