import { notFound } from "next/navigation";
import { PassportPhotoSpecPage } from "@/components/passport-photo/PassportPhotoSpecPage";
import { getPassportSpec, getPassportSpecCopy, passportSpecSlugs } from "@/lib/passport-photo/specs";
import { createMetadata } from "@/lib/seo/metadata";

const supportedLocales = ["es", "ja"] as const;
type SupportedLocale = (typeof supportedLocales)[number];

function isSupported(value: string): value is SupportedLocale {
  return (supportedLocales as readonly string[]).includes(value);
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    passportSpecSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isSupported(locale)) notFound();
  const spec = getPassportSpec(slug);
  if (!spec) notFound();
  const c = getPassportSpecCopy(spec, locale);
  return createMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: `/${locale}/passport-photo/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isSupported(locale)) notFound();
  const spec = getPassportSpec(slug);
  if (!spec) notFound();
  return <PassportPhotoSpecPage locale={locale} spec={spec} />;
}
