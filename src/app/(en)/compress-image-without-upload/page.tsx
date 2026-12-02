import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { enLandingPages } from "@/lib/seo/landing-pages";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Compress Images Without Uploading - 100% Private Browser Tool",
  description:
    "Compress JPG, PNG, and WebP images without uploading to any server. Safe for IDs, passports, contracts, and private screenshots—verifiable in DevTools.",
  path: "/compress-image-without-upload",
});

export default function Page() {
  const copy = enLandingPages["compress-image-without-upload"];
  return (
    <SeoLandingPage
      title="Compress images without uploading them"
      description="PicZip is built for privacy-sensitive image compression. Your selected files are decoded and compressed strictly inside your browser, never sent to a remote server."
      bullets={copy.bullets}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="Compress Without Upload"
      relatedGuides={[
        {
          label: "Guide: compress an image to 100KB without uploading",
          href: "/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "Guide: pixelate and redact sensitive areas locally",
          href: "/guides/pixelate-and-redact-images",
        },
      ]}
    />
  );
}
