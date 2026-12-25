import { notFound } from "next/navigation";
import { PassportPhotoHubPage } from "@/components/passport-photo/PassportPhotoHubPage";
import { createMetadata } from "@/lib/seo/metadata";

const supportedLocales = ["es", "ja"] as const;
type SupportedLocale = (typeof supportedLocales)[number];

function isSupported(value: string): value is SupportedLocale {
  return (supportedLocales as readonly string[]).includes(value);
}

const hubMeta: Record<SupportedLocale, { title: string; description: string }> = {
  es: {
    title: "Creador gratis de fotos de pasaporte, visa y examen (300 DPI, sin subir)",
    description:
      "Crea y verifica fotos oficiales de pasaporte, visa Schengen, EE. UU., DS-160, Japón y exámenes localmente en tu navegador. 300 DPI reales, límite exacto en KB y hoja 4×6.",
  },
  ja: {
    title: "無料・ローカル対応 パスポート・ビザ・証明写真作成ツール (300 DPI)",
    description:
      "日本ビザ、米国パスポート、シェンゲンビザなど15種類の公式規格に対応。サーバー送信なしのブラウザ内ローカル処理で、300 DPI・KB制限・4×6印刷シートを無料作成。",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupported(locale)) notFound();
  return createMetadata({
    title: hubMeta[locale].title,
    description: hubMeta[locale].description,
    path: `/${locale}/passport-photo`,
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupported(locale)) notFound();
  return <PassportPhotoHubPage locale={locale} />;
}
