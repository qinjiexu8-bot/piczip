import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Contact PicZip",
  description:
    "Contact the PicZip team for support, bug reports, privacy questions, or feature requests. Reach us at support@piczip.app.",
  path: "/contact",
});

export default function Page() {
  return (
    <ContentPage
      title="Contact PicZip"
      description="Have a question, bug report, privacy inquiry, or feature suggestion? Reach the PicZip team directly by email."
      locale="en"
      breadcrumbLabel="Contact"
    >
      <h2>Email support</h2>
      <p>
        For general support, bug reports, privacy inquiries, or copyright notices, email us at{" "}
        <a
          className="font-semibold text-teal-700 underline underline-offset-4"
          href="mailto:support@piczip.app"
        >
          support@piczip.app
        </a>
        . We aim to respond within 2 business days.
      </p>

      <h2>Helpful details for bug reports</h2>
      <p>
        Because PicZip runs locally inside your browser without uploading your images, we cannot see
        your files or session logs. If you run into an unexpected result, please include:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>The tool URL you used (for example, Compress to 50KB or HEIC to JPG).</li>
        <li>Your browser and operating system (for example, Chrome on macOS or Safari on iOS).</li>
        <li>The approximate image format, pixel dimensions, and settings you chose.</li>
      </ul>

      <h2>Before you write</h2>
      <p>
        Many common questions about file limits, transparency, target KB sizing, and local privacy
        are answered on our{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/faq">
          FAQ page
        </Link>{" "}
        and{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/guide">
          tested guides
        </Link>
        .
      </p>
    </ContentPage>
  );
}
