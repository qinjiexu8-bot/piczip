import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ToolGuideLinks } from "@/components/guides/ToolGuideLinks";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Image Guides - Compress, Resize, Convert and Batch Workflows",
  description:
    "Step-by-step tested guides for compressing passport photos to 50KB, optimizing Shopify product galleries, keeping PNG transparency, resizing, and batch workflows.",
  path: "/guide",
});

const featuredGuides = [
  {
    tag: "New · Forms & IDs",
    title: "Compress a passport or ID photo to 50KB without uploading",
    description:
      "Hit strict 20KB–50KB limits for passport, visa, PAN card, and exam portals while keeping faces and signatures crisp.",
    href: "/guides/compress-passport-photo-to-50kb",
  },
  {
    tag: "New · E-Commerce",
    title: "Batch compress product photos for Shopify and e-commerce",
    description:
      "Recommended widths, WebP vs JPG choices, and 150KB–220KB budgets for Shopify, Amazon, Etsy, and WooCommerce.",
    href: "/guides/compress-images-for-shopify-and-ecommerce",
  },
];

const compressionGuides = [
  {
    title: "Compress an image to 100KB without uploading",
    description: "Tested 2.9MB → 99KB workflow with exact browser settings and screenshots.",
    href: "/guides/compress-image-to-100kb-without-uploading",
  },
  {
    title: "Compress an image to 200KB for online forms",
    description: "Compare target-size compression vs resizing for resumes and portals.",
    href: "/guides/compress-image-to-200kb-for-online-forms",
  },
  {
    title: "Reduce PNG size for an email signature",
    description: "Right-size transparent logos for Gmail, Outlook, and Apple Mail.",
    href: "/guides/reduce-png-size-for-email-signature",
  },
  {
    title: "Compress PNG without losing transparency",
    description: "Keep alpha edges clean on light and dark backgrounds.",
    href: "/guides/compress-png-without-losing-transparency",
  },
  {
    title: "JPG vs PNG vs WebP file size comparison",
    description: "Measured byte results from the same source image across all three formats.",
    href: "/guides/jpg-vs-png-vs-webp-file-size",
  },
  {
    title: "Compress screenshots without blurry text",
    description: "Keep UI labels and code snippets sharp while trimming file weight.",
    href: "/guides/compress-screenshot-without-blurry-text",
  },
  {
    title: "Reduce image size for email attachments",
    description: "Shrink multi-photo batches and decide when to send a single ZIP.",
    href: "/guides/reduce-image-size-for-email-attachments",
  },
  {
    title: "Reduce file size without changing dimensions",
    description: "Lower KB weight while preserving exact pixel width and height.",
    href: "/guides/reduce-image-size-without-changing-dimensions",
  },
  {
    title: "Why a compressed image is still too large",
    description: "Step-by-step troubleshooting when files refuse to drop under your target.",
    href: "/guides/why-compressed-image-is-still-too-large",
  },
];

export default function Page() {
  return (
    <ContentPage
      title="Image editing & compression guides"
      description="Tested, browser-local workflows for strict KB limits, product catalogs, transparent PNGs, resizing, format conversion, and batch automation."
      locale="en"
      breadcrumbLabel="Guide"
    >
      <section aria-labelledby="featured-guides">
        <h2 id="featured-guides" className="text-xl font-semibold text-[#153c34]">
          Latest guides
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#cde0d3] bg-[#f4faf6] p-5 transition hover:border-[#087f6b] hover:shadow-[0_8px_24px_rgba(8,127,107,0.08)]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#dff3e8] px-2.5 py-0.5 text-xs font-semibold text-[#0a6b58]">
                  {guide.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold leading-snug text-[#133a32] group-hover:text-[#087f6b]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#546861]">{guide.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#087f6b]">
                Read guide <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-2" aria-labelledby="compression-guides">
        <h2 id="compression-guides" className="text-xl font-semibold text-[#153c34]">
          Compression, formats &amp; troubleshooting
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {compressionGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group rounded-xl border border-[#dae5dc] bg-white p-5 transition hover:border-[#8cc2ab] hover:shadow-[0_6px_20px_rgba(23,60,54,0.06)]"
            >
              <h3 className="text-base font-semibold leading-snug text-[#153c34] group-hover:text-[#087f6b]">
                {guide.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#586c63]">{guide.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <ToolGuideLinks locale="en" />
      </div>

      <section className="rounded-2xl border border-[#dae5dc] bg-[#f4faf6] p-6">
        <h2 className="text-lg font-semibold text-[#133a32]">Ready to try these workflows locally?</h2>
        <p className="mt-2 text-sm leading-7 text-[#546861]">
          Every guide on this page runs 100% inside your browser with zero uploads and no sign-up.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/" className="primary-button">
            Open image compressor
          </Link>
          <Link href="/compress-image-to-50kb" className="secondary-button">
            50KB ID &amp; passport preset
          </Link>
          <Link href="/batch-image-compressor" className="secondary-button">
            Batch ZIP compressor
          </Link>
        </div>
      </section>
    </ContentPage>
  );
}
