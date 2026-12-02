import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress Image to 100KB Online Free (No Upload)",
  description:
    "Compress JPG, PNG, or WebP images to under 100KB locally in your browser. Exact KB target search, zero uploads, and batch ZIP download.",
  path: "/compress-image-to-100kb",
});

export default function Page() {
  const copy = enLandingPages["compress-image-to-100kb"];
  return (
    <SeoLandingPage
      title="Compress an image to 100KB in your browser"
      description="Hit a strict 100KB file limit without uploading your image to a server. Built for job portals, visa applications, profile photos, and email forms."
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 100 }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress to 100KB"
      relatedGuides={[
        {
          label: "Guide: reach 100KB without uploading",
          href: "/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "Need a stricter 50KB limit? Open the 50KB compressor",
          href: "/compress-image-to-50kb",
        },
      ]}
    />
  );
}
