import { PassportPhotoHubPage } from "@/components/passport-photo/PassportPhotoHubPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Free Passport, Visa & Exam Photo Maker - Local Compliance Checker",
  description:
    "Make compliant passport, visa, DV lottery, PAN card, SSC, and ID photos locally in your browser without uploading. Exact pixels, 300 DPI, KB limits, and 4×6 print sheets.",
  path: "/passport-photo",
});

export default function Page() {
  return <PassportPhotoHubPage locale="en" />;
}
