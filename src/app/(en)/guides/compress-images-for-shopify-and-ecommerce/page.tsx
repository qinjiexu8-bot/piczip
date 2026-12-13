import type { ReactNode } from "react";
import Link from "next/link";
import { GuideArticlePage } from "@/components/site/GuideArticlePage";
import { createMetadata } from "@/lib/seo/metadata";

const path = "/guides/compress-images-for-shopify-and-ecommerce";

export const metadata = createMetadata({
  title: "How to Batch Compress Product Photos for Shopify and E-Commerce",
  description:
    "Optimize up to 50 product photos at once for Shopify, Amazon, Etsy, and WooCommerce. Recommended pixel widths, JPG vs WebP choices, and target KB budgets.",
  path,
  type: "article",
});

export default function Page() {
  return (
    <GuideArticlePage
      title="How to batch compress product photos for Shopify and e-commerce"
      description="A practical, local batch workflow to cut product gallery weight by 70%+ and improve mobile Core Web Vitals without losing fabric or label sharpness."
      path={path}
      publishedAt="2026-12-13"
      verifiedAt="2026-12-13"
      readingTime="6 min read"
      breadcrumbLabel="Compress product photos for e-commerce"
      image="/og-image.jpg"
      howToSteps={[
        "Open PicZip's Batch Image Compressor and drop up to 50 product photos from your shoot.",
        "Set Max width to 1600px–2048px (square or 4:5 catalog) and Target size to 150KB–200KB.",
        "Choose WebP for modern storefronts (or JPG for marketplaces like Amazon/Etsy) and export one ZIP.",
      ]}
    >
      <p>
        Uncompressed studio or smartphone product photos routinely weigh 3 MB to 8 MB each. Putting
        ten of those on a single product page slows mobile checkout, hurts Largest Contentful Paint
        (LCP), and lowers conversion rates. With PicZip, you can standardize up to 50 product images
        locally in one pass and download a clean ZIP ready for upload.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Recommended dimensions, formats &amp; KB targets by platform
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-black/15 bg-slate-50">
              <th className="px-4 py-3 font-black text-foreground">Storefront / Marketplace</th>
              <th className="px-4 py-3 font-black text-foreground">Recommended width</th>
              <th className="px-4 py-3 font-black text-foreground">Best format</th>
              <th className="px-4 py-3 font-black text-foreground">Target KB budget</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Shopify product gallery</td>
              <td className="px-4 py-3">1600px – 2048px (1:1 or 4:5)</td>
              <td className="px-4 py-3">WebP or JPG</td>
              <td className="px-4 py-3">150 KB – 220 KB</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Shopify hero banner</td>
              <td className="px-4 py-3">1600px – 1920px</td>
              <td className="px-4 py-3">WebP</td>
              <td className="px-4 py-3">180 KB – 280 KB</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Amazon / Etsy listings</td>
              <td className="px-4 py-3">1600px – 2000px (enables zoom)</td>
              <td className="px-4 py-3">JPG</td>
              <td className="px-4 py-3">180 KB – 300 KB</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">WooCommerce / custom store</td>
              <td className="px-4 py-3">1200px – 1600px</td>
              <td className="px-4 py-3">WebP</td>
              <td className="px-4 py-3">100 KB – 180 KB</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 1: Standardize dimensions without killing zoom quality
      </h2>
      <p>
        A common mistake is shrinking product photos too aggressively (such as 600px wide), which
        disables hover-zoom on Shopify and Amazon. Keep <strong>Max width</strong> at{" "}
        <strong>1600px to 2048px</strong> so shoppers can zoom into fabric grain or packaging labels,
        while still trimming excess 5000px DSLR pixels.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 2: Batch compress up to 50 photos in one ZIP
      </h2>
      <p>
        Open the{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/batch-image-compressor">
          Batch Image Compressor
        </Link>{" "}
        and drop your product folder (up to 50 files per run). Set Target size to{" "}
        <strong>200 KB</strong>, pick <strong>WebP</strong> for self-hosted/Shopify stores (or{" "}
        <strong>JPG</strong> for Amazon/Etsy), and optionally configure shared export naming (such
        as <code>summer-linen-shirt-001.webp</code>) for cleaner SEO filenames.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 3: Automate repeat shoots with Batch Workflow
      </h2>
      <p>
        If every new product drop needs the same sequence—such as 1:1 square cropping, logo
        watermarking, renaming, and 200KB compression—save your presets once and chain them together
        inside{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/batch-workflow">
          PicZip Batch Workflow
        </Link>
        . All processing stays local in your browser so unreleased product photos never touch a
        third-party server.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">Frequently asked questions</h2>
      <Faq question="Doesn't Shopify already compress uploaded images automatically?">
        Shopify serves WebP via its CDN, but uploading 5MB–8MB originals still slows down admin
        uploads and can result in inconsistent recompression. Pre-optimizing to 1600px–2048px and
        ~200KB gives you predictable sharpness and faster catalog management.
      </Faq>
      <Faq question="Should I use PNG for white-background product photos?">
        No. Pure white backgrounds do not require transparency, and PNG product photos are often
        5×–10× heavier than JPG or WebP. Only keep PNG or transparent WebP when you genuinely need
        an alpha-transparent cutout.
      </Faq>
      <Faq question="Will batch compression strip EXIF metadata from product shoots?">
        Yes. Re-encoding in the browser removes camera EXIF data and embedded thumbnails, saving
        extra kilobytes on every product photo.
      </Faq>

      <p className="pt-2">
        Ready to optimize your catalog?{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/batch-image-compressor">
          Open the Batch Image Compressor
        </Link>
        .
      </p>
    </GuideArticlePage>
  );
}

function Faq({ question, children }: { question: string; children: ReactNode }) {
  return (
    <section className="border-t border-black/10 pt-4">
      <h3 className="text-xl font-black text-foreground">{question}</h3>
      <p className="mt-2">{children}</p>
    </section>
  );
}
