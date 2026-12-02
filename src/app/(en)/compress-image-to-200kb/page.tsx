import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress Image to 200KB Online Free (No Upload)",
  description:
    "Compress JPG, PNG, or WebP images to under 200KB locally in your browser. Keep sharp detail for resumes, web galleries, and online forms.",
  path: "/compress-image-to-200kb",
});

export default function Page() {
  const copy = enLandingPages["compress-image-to-200kb"];
  return (
    <SeoLandingPage
      title="Compress an image to 200KB without uploading"
      description="Reduce JPG, PNG, or WebP files to a 200KB target locally in your browser. Ideal for resumes, e-commerce listings, online forms, and email attachments."
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 200 }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress to 200KB"
      relatedGuides={[
        {
          label: "Guide: prepare a 200KB image for an online form",
          href: "/guides/compress-image-to-200kb-for-online-forms",
        },
        {
          label: "Guide: reduce image size for email attachments",
          href: "/guides/reduce-image-size-for-email-attachments",
        },
      ]}
    />
  );
}
