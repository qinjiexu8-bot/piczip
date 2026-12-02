import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress JPG Online Free - No Upload & Exact KB",
  description:
    "Compress JPG photos locally in your browser without uploading. Strip EXIF metadata, hit exact KB targets, and batch download a ZIP for free.",
  path: "/compress-jpg",
});

export default function Page() {
  const copy = enLandingPages["compress-jpg"];
  return (
    <SeoLandingPage
      title="Compress JPG images for free, without uploading"
      description="Reduce JPG photo size directly in your browser. Tune quality or set an exact KB target for application photos, email attachments, and fast websites."
      bullets={copy.bullets}
      compressorDefaults={{ format: "jpeg" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress JPG"
      relatedGuides={[
        {
          label: "Guide: compare JPG, PNG, and WebP file size",
          href: "/guides/jpg-vs-png-vs-webp-file-size",
        },
        {
          label: "Guide: compress an image to 100KB without uploading",
          href: "/guides/compress-image-to-100kb-without-uploading",
        },
      ]}
    />
  );
}
