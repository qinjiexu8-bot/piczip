import type { ReactNode } from "react";
import Link from "next/link";
import { GuideArticlePage } from "@/components/site/GuideArticlePage";
import { createMetadata } from "@/lib/seo/metadata";

const path = "/guides/compress-passport-photo-to-50kb";

export const metadata = createMetadata({
  title: "How to Compress a Passport or ID Photo to 50KB Without Uploading",
  description:
    "Step-by-step guide to compressing passport, visa, PAN card, SSC, and exam photos under 50KB locally in your browser without blurring faces or uploading private IDs.",
  path,
  type: "article",
});

export default function Page() {
  return (
    <GuideArticlePage
      title="How to compress a passport or ID photo to 50KB without uploading"
      description="A privacy-first browser workflow for hitting strict 20KB–50KB government, visa, and exam portal limits while keeping faces and signatures clear."
      path={path}
      publishedAt="2026-12-13"
      verifiedAt="2026-12-13"
      readingTime="6 min read"
      breadcrumbLabel="Compress passport photo to 50KB"
      image="/og-image.jpg"
      howToSteps={[
        "Open PicZip's 50KB compressor (preset to 50 KB and JPG output).",
        "Set Max width to 600px–800px (or the exact pixel width required by your portal) before compressing.",
        "Run local compression, verify the output is under 50,000 bytes if your form uses decimal KB, and inspect the portrait at 100% zoom.",
      ]}
    >
      <p>
        Government visa forms, passport renewals, and national exam portals (such as SSC, UPSC, PAN
        card, or university admission portals) frequently enforce strict 20KB to 50KB image limits.
        Uploading a private ID photo or handwritten signature to a random cloud compressor carries
        unnecessary privacy risk. With PicZip, the entire resize and compression loop runs inside
        your own browser—zero image bytes leave your device.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Common 20KB–50KB portal requirements
      </h2>
      <p>
        Before compressing, check whether your portal specifies both pixel dimensions and a byte
        ceiling. Matching the required pixel width first is the single best way to keep a 50KB
        headshot sharp.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-black/15 bg-slate-50">
              <th className="px-4 py-3 font-black text-foreground">Common portal type</th>
              <th className="px-4 py-3 font-black text-foreground">Typical size limit</th>
              <th className="px-4 py-3 font-black text-foreground">Recommended PicZip settings</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Exam &amp; government ID headshot</td>
              <td className="px-4 py-3">20 KB – 50 KB (JPG)</td>
              <td className="px-4 py-3">Target 45 KB · Output JPG · Max width 500–600px</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Passport / visa square photo</td>
              <td className="px-4 py-3">Under 50 KB – 240 KB (JPG)</td>
              <td className="px-4 py-3">Crop 1:1 first · Target 46 KB · Max width 600px</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Scanned handwritten signature</td>
              <td className="px-4 py-3">10 KB – 20 KB (JPG)</td>
              <td className="px-4 py-3">Target 18 KB · Output JPG · Max width 400px</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 1: Open the 50KB JPG preset
      </h2>
      <p>
        Open{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/compress-image-to-50kb">
          PicZip&apos;s 50KB image compressor
        </Link>
        . Target size is prefilled to <strong>50 KB</strong> and Output is locked to{" "}
        <strong>JPG</strong>. Avoid leaving Output on Auto for official forms: Auto may choose
        WebP for smaller size, which many older government and HR portals reject on upload.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 2: Lower Max width before compressing
      </h2>
      <p>
        Modern phone cameras capture 3000px to 4000px portraits. Forcing 12 million pixels into 50KB
        leaves almost no bits per pixel, producing blocky artifacts around the eyes and background.
        Instead, set <strong>Max width</strong> to <strong>600px</strong> (or the exact pixel width
        listed in your application instructions). If your photo is not yet cropped to the required
        aspect ratio (such as 1:1 or 35×45mm), crop it first in the{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/crop-image">
          local crop tool
        </Link>{" "}
        and pass the result directly into compression.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 3: Leave a small buffer for decimal KB portals
      </h2>
      <p>
        Operating systems and PicZip define 1 KB as 1,024 bytes (so 50 KB = 51,200 bytes). Some
        strict upload forms instead check against 50,000 bytes. If a portal rejects a 49.5 KB file
        as &ldquo;too large,&rdquo; change Target size from <code>50</code> to <code>45</code> or{" "}
        <code>46</code> KB and click Compress again.
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        Step 4: Inspect clarity before submitting
      </h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Download the compressed JPG and open it at 100% zoom on your device.</li>
        <li>Confirm facial features, glasses edges, and background remain clean without heavy ringing.</li>
        <li>Check file properties to verify both the file extension (<code>.jpg</code>) and exact byte size.</li>
      </ol>

      <h2 className="pt-3 text-3xl font-black text-foreground">Frequently asked questions</h2>
      <Faq question="Are my passport or ID photos uploaded during compression?">
        No. PicZip decodes and re-encodes the image strictly inside your browser&apos;s local memory.
        You can verify zero image uploads in your browser&apos;s Network tab or even disconnect your
        internet after loading the page.
      </Faq>
      <Faq question="Why did my 50KB photo become blurry?">
        Usually because the original pixel dimensions (such as 3000×4000px) were left too large.
        Lowering Max width to 500px–800px lets the JPG encoder allocate much higher quality to the
        remaining pixels.
      </Faq>
      <Faq question="Can I compress a signature scan down to 20KB?">
        Yes. Type <code>18</code> or <code>20</code> into Target size, set Max width to 400px, keep
        Output on JPG, and crop tightly around the signature first so blank white paper does not
        waste bytes.
      </Faq>

      <p className="pt-2">
        Ready to prepare your photo privately?{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/compress-image-to-50kb">
          Open the 50KB photo compressor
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
