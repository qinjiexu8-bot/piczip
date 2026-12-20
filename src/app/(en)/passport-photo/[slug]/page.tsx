import { notFound } from "next/navigation";
import { PassportPhotoSpecPage } from "@/components/passport-photo/PassportPhotoSpecPage";
import { getPassportSpec, passportSpecSlugs } from "@/lib/passport-photo/specs";
import { createMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return passportSpecSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const spec = getPassportSpec(slug);
  if (!spec) notFound();
  const c = spec.copy.en;
  return createMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: `/passport-photo/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const spec = getPassportSpec(slug);
  if (!spec) notFound();
  return <PassportPhotoSpecPage locale="en" spec={spec} />;
}
