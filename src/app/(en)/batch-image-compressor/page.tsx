import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Batch Image Compressor Online Free - Up to 50 Files & ZIP",
  description:
    "Batch compress up to 50 JPG, PNG, and WebP images locally in your browser. Apply one KB target across the queue and download a single ZIP—no upload, no sign-up.",
  path: "/batch-image-compressor",
});

export default function Page() {
  const copy = enLandingPages["batch-image-compressor"];
  return (
    <SeoLandingPage
      title="Batch compress up to 50 images and download one ZIP"
      description="Compress an entire folder of JPG, PNG, or WebP files locally with one shared KB target and export everything in a single ZIP archive—no upload wait and no daily limits."
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 200 }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Batch Image Compressor"
      relatedGuides={[
        {
          label: "Guide: batch compress product photos for Shopify & e-commerce",
          href: "/guides/compress-images-for-shopify-and-ecommerce",
        },
        {
          label: "Guide: reduce image size for email attachments",
          href: "/guides/reduce-image-size-for-email-attachments",
        },
        {
          label: "Guide: automate multi-step image batch workflows",
          href: "/guides/automate-image-batch-workflow",
        },
        {
          label: "Need resize + watermark + compress? Open Batch Workflow",
          href: "/batch-workflow",
        },
      ]}
    />
  );
}
