import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Local Image Compressor - Offline-Capable Browser Tool",
  description:
    "Run a local image compressor directly in Chrome, Safari, or Edge. No software install, no upload wait, exact KB targets, and batch ZIP export.",
  path: "/local-image-compressor",
});

export default function Page() {
  const copy = enLandingPages["local-image-compressor"];
  return (
    <SeoLandingPage
      title="Local image compressor for private files"
      description="Compress images using your own device's CPU and memory—no desktop install and no cloud upload wait. Works offline once loaded."
      bullets={copy.bullets}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Local Image Compressor"
      relatedGuides={[
        {
          label: "Guide: reduce file size without changing dimensions",
          href: "/guides/reduce-image-size-without-changing-dimensions",
        },
        {
          label: "Guide: automate an offline batch workflow",
          href: "/guides/automate-image-batch-workflow",
        },
      ]}
    />
  );
}
