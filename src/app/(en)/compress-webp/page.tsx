import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress WebP Online Free - Fast Local WebP Optimizer",
  description:
    "Compress WebP images locally in your browser without uploading. Preserve transparency, set exact KB targets, and speed up website LCP.",
  path: "/compress-webp",
});

export default function Page() {
  const copy = enLandingPages["compress-webp"];
  return (
    <SeoLandingPage
      title="Compress WebP images for faster web pages"
      description="Optimize WebP files locally for websites, product galleries, and blogs. Keep transparency while cutting file weight for faster mobile loading."
      bullets={copy.bullets}
      compressorDefaults={{ format: "webp" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress WebP"
      relatedGuides={[
        {
          label: "Guide: compare JPG, PNG, and WebP file size",
          href: "/guides/jpg-vs-png-vs-webp-file-size",
        },
        {
          label: "Guide: convert JPG, PNG, and WebP",
          href: "/guides/convert-jpg-png-webp",
        },
      ]}
    />
  );
}
