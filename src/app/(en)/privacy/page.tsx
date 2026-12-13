import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "PicZip privacy policy covering local browser image processing, Vercel Web Analytics, Google AdSense advertising cookies, opt-out options, and contact details.",
  path: "/privacy",
});

export default function Page() {
  return (
    <ContentPage
      title="Privacy policy"
      description="PicZip is designed around local browser processing, transparent cookie disclosures, and minimal data collection."
      locale="en"
      breadcrumbLabel="Privacy"
    >
      <p className="text-sm text-slate-500">Last updated: December 13, 2026</p>

      <h2>Image files (100% local processing)</h2>
      <p>
        PicZip processes selected images locally inside your web browser. The image files you choose
        for compression, resizing, conversion, cropping, stitching, watermarking, padding, redaction,
        HEIC conversion, or PDF export are not uploaded to a PicZip server and are never used for
        advertising or model training.
      </p>

      <h2>Browser storage</h2>
      <p>
        Processing results remain in local browser memory. When you choose Continue processing,
        selected results and file names are temporarily stored in your browser to hand off to the
        next tool and are removed immediately after receipt (or automatically expire after 10
        minutes). Saved batch presets store only your preset name and tool settings locally in your
        browser until you delete them or clear site data.
      </p>

      <h2>Analytics</h2>
      <p>
        We use Vercel Web Analytics to measure aggregated page views, referral sources, and browser
        or device categories without third-party tracking cookies. We do not send image files, file
        names, or image hashes to analytics services. See the{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="https://vercel.com/docs/analytics/privacy-policy"
          rel="noopener noreferrer"
          target="_blank"
        >
          Vercel Web Analytics privacy documentation
        </a>
        .
      </p>

      <h2>Advertising and third-party cookies (Google AdSense)</h2>
      <p>
        To keep PicZip free to use, we may display advertisements served by Google AdSense and
        certified third-party ad partners. Third-party vendors, including Google, use cookies to
        serve ads based on a user&apos;s prior visits to PicZip or other websites on the Internet.
      </p>
      <p>
        Google&apos;s use of advertising cookies enables it and its partners to serve ads to users
        based on their visit to this site and/or other sites on the Internet. You may opt out of
        personalized advertising at any time by visiting{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="https://adssettings.google.com/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Google Ads Settings
        </a>{" "}
        or{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="https://www.aboutads.info/choices/"
          rel="noopener noreferrer"
          target="_blank"
        >
          aboutads.info
        </a>
        . You can also manage or block cookies directly through your browser settings.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        PicZip is a general-audience utility website and does not knowingly collect personal
        information from children under 13 (or the applicable age of consent in your jurisdiction).
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this privacy policy or data practices can be sent to{" "}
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
