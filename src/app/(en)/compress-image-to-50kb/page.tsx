import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress Image to 50KB Online Free - Passport, Exam & ID Photos",
  description:
    "Compress JPG or PNG photos to under 50KB locally in your browser without uploading. Built for passport, visa, PAN card, SSC, UPSC, and strict exam portals.",
  path: "/compress-image-to-50kb",
});

export default function Page() {
  const copy = enLandingPages["compress-image-to-50kb"];
  return (
    <SeoLandingPage
      title="Compress an image to 50KB without uploading"
      description="Meet strict 20KB–50KB limits for passport photos, visa portals, exam forms (SSC, UPSC, PAN), and signatures—processed 100% locally in your browser so private IDs stay on your device."
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 50, format: "jpeg" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress to 50KB"
      relatedGuides={[
        {
          label: "Free Passport, Visa & Exam Photo Maker (300 DPI + Exact KB)",
          href: "/passport-photo",
        },
        {
          label: "India PAN Card (10–50KB) & SSC Exam (20–50KB) Photo Maker",
          href: "/passport-photo/india-pan-card",
        },
        {
          label: "Guide: compress a passport or ID photo to 50KB",
          href: "/guides/compress-passport-photo-to-50kb",
        },
        {
          label: "Guide: compress an image to 100KB without uploading",
          href: "/guides/compress-image-to-100kb-without-uploading",
        },
      ]}
    />
  );
}
