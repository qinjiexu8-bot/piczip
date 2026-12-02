import { FeatureRoute, featureMetadata } from '@/components/next-features/FeatureRoute';
import { featureForRoute, featurePaths } from '@/lib/next-features/catalog';
import { ToolsDirectoryPage, toolsDirectoryMetadata } from "@/components/site/ToolsDirectoryPage";
import { notFound } from "next/navigation";
import { isAddedLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routes";
import { createMetadata } from "@/lib/seo/metadata";
import { ImageToolPage } from "@/components/image-tools/ImageToolPage";
import { InfoPage, infoMetadata } from "@/components/site/InfoPage";
import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { intlCompressSlugs, intlLandingPages, isIntlCompressSlug } from "@/lib/seo/intl-landing-pages";

import { toolCatalog } from "@/lib/image-tools/catalog";
const tools = { "pad-image": "padding", "mosaic-image": "mosaic", "watermark-image": "watermark", "crop-image": "crop", "resize-image": "resize", "convert-image": "convert", "stitch-images": "stitch" } as const;
type Props = { params: Promise<{ locale: string; tool: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...Object.keys(tools), ...Object.values(featurePaths).map(path => path.slice(1)), ...intlCompressSlugs, "faq", "about", "tools"].map(tool => ({ tool })); }
export async function generateMetadata({ params }: Props) {
  const { locale, tool } = await params;
  if (!isAddedLocale(locale) || (!featureForRoute(tool) && !(tool in tools) && !isIntlCompressSlug(tool) && tool !== "faq" && tool !== "about" && tool !== "tools")) notFound();
  if (isIntlCompressSlug(tool)) {
    const entry = intlLandingPages[locale][tool];
    return createMetadata({ title: entry.metaTitle, description: entry.metaDescription, path: localePath(`/${tool}`, locale) });
  }
  const feature = featureForRoute(tool);
  if (feature) return featureMetadata(locale, feature);
  if (tool === "tools") return toolsDirectoryMetadata(locale);
  if (tool === "faq" || tool === "about") return infoMetadata(locale, tool);
  const [title, description] = toolCatalog[tools[tool as keyof typeof tools]][locale];
  return createMetadata({ title, description, path: localePath(`/${tool}`, locale) });
}
export default async function Page({ params }: Props) {
  const { locale, tool } = await params;
  if (!isAddedLocale(locale)) notFound();
  if (isIntlCompressSlug(tool)) {
    const entry = intlLandingPages[locale][tool];
    return (
      <SeoLandingPage
        locale={locale}
        title={entry.h1}
        description={entry.intro}
        bullets={entry.bullets}
        compressorDefaults={entry.compressorDefaults}
        guideTitle={entry.guideTitle}
        guide={entry.guide}
        tipsSection={entry.tipsSection}
        faqs={entry.faqs}
        breadcrumbLabel={entry.breadcrumbLabel}
        relatedGuides={entry.relatedGuides}
      />
    );
  }
  const feature = featureForRoute(tool);
  if (feature) return <FeatureRoute locale={locale} kind={feature} />;
  if (tool === "tools") return <ToolsDirectoryPage locale={locale} />;
  if (tool === "faq" || tool === "about") return <InfoPage locale={locale} kind={tool} />;
  if (!(tool in tools)) notFound();
  return <ImageToolPage locale={locale} tool={tools[tool as keyof typeof tools]} />;
}
