import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Terms of Use",
  description:
    "Terms of use for PicZip, covering free browser-based image tools, intellectual property ownership, acceptable use, and third-party advertising.",
  path: "/terms",
});

export default function Page() {
  return (
    <ContentPage
      title="Terms of use"
      description="These terms describe the baseline rules for using PicZip and its browser-based image tools."
      locale="en"
      breadcrumbLabel="Terms"
    >
      <p className="text-sm text-slate-500">Last updated: December 13, 2026</p>

      <h2>Use of the service</h2>
      <p>
        PicZip provides free browser-based image tools, including compression, resizing, cropping,
        format conversion, stitching, watermarking, canvas padding, redaction, HEIC conversion,
        image-to-PDF export, and batch workflows. You are responsible for the files you choose to
        process and for verifying outputs before using them.
      </p>

      <h2>Intellectual property &amp; your files</h2>
      <p>
        You retain 100% ownership and all intellectual property rights to the images you process and
        download with PicZip, including for commercial projects. Because processing runs locally in
        your browser, PicZip does not claim any license or rights over your files.
      </p>

      <h2>No warranty</h2>
      <p>
        PicZip is provided &ldquo;as is&rdquo; without warranties of any kind. Output quality, file
        size, and batch capacity depend on browser support, image format, device memory, and chosen
        settings. Always keep backup copies of important originals.
      </p>

      <h2>Acceptable use &amp; prohibited content</h2>
      <p>
        Do not interfere with the website, abuse automated traffic, or violate applicable laws. You
        must not use PicZip to process, create, distribute, or support illegal, harmful, or
        copyright-infringing material, malware, or phishing content.
      </p>

      <h2>Third-party links and advertising</h2>
      <p>
        PicZip may display third-party advertisements or links to external documentation. We are not
        responsible for the content, policies, or practices of external websites.
      </p>

      <h2>Changes &amp; contact</h2>
      <p>
        These terms may be updated as PicZip improves existing tools or adds new features. Questions
        can be sent to{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="mailto:support@piczip.app"
        >
          support@piczip.app
        </a>{" "}
        or via our{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/contact">
          Contact page
        </Link>
        .
      </p>
    </ContentPage>
  );
}
