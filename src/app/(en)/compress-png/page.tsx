import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress PNG Online Free - Keep Transparency, No Upload",
  description:
    "Compress PNG screenshots, logos, and transparent graphics locally in your browser without uploading. Preserve alpha transparency and export as ZIP.",
  path: "/compress-png",
});

export default function Page() {
  const copy = enLandingPages["compress-png"];
  return (
    <SeoLandingPage
      title="Compress PNG images while keeping transparency local"
      description="Shrink PNG file size for screenshots, transparent logos, email signatures, and UI assets directly in your browser so private files stay on your device."
      bullets={copy.bullets}
      compressorDefaults={{ format: "png" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress PNG"
      relatedGuides={[
        {
          label: "Guide: compress PNG without losing transparency",
          href: "/guides/compress-png-without-losing-transparency",
        },
        {
          label: "Guide: reduce PNG size for an email signature",
          href: "/guides/reduce-png-size-for-email-signature",
        },
        {
          label: "Guide: compress screenshots without blurry text",
          href: "/guides/compress-screenshot-without-blurry-text",
        },
        {
          label: "Guide: why a compressed image can still be too large",
          href: "/guides/why-compressed-image-is-still-too-large",
        },
      ]}
    />
  );
}
