import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { Header } from "@/components/site/Header";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ToolIntro } from "@/components/site/ToolIntro";
import { PassportPhotoApp } from "./PassportPhotoApp";
import { localePath } from "@/lib/i18n/routes";
import { getPassportSpecCopy, passportSpecs, type PassportLocale } from "@/lib/passport-photo/specs";

const hubCopy = {
  en: {
    breadcrumb: "Passport & ID Photo",
    title: "Free Passport, Visa & Exam Photo Maker",
    description:
      "Crop to official country specs, align head height, embed 300 DPI metadata, hit exact KB limits, and export a digital JPG or 4×6 printable sheet—100% locally in your browser with zero uploads.",
    visaHeading: "Passport & Visa photo presets (9 countries)",
    examHeading: "Exam & National ID photo presets (6 formats)",
    whyTitle: "Why make passport and ID photos locally?",
    whyItems: [
      {
        heading: "Zero uploads for private IDs",
        body: "Unlike cloud makers that upload your face and passport portraits to remote servers, PicZip processes every pixel strictly inside your browser.",
      },
      {
        heading: "Real 300 DPI + exact KB targets",
        body: "Automatically writes JFIF 300 DPI headers (required by PAN Card and visa portals) and fits strict 20–50KB or ≤240KB ceilings.",
      },
      {
        heading: "Free 4×6 printable sheet",
        body: "Export 6–12 exact-scale photos onto one 4×6 inch (1800×1200px) sheet with cut marks and print at any pharmacy or kiosk for pennies.",
      },
    ],
    compress50kbTitle: "Only need to shrink an existing ID photo under 50 KB or 100 KB?",
    compress50kbLink: "Compress Image to 50 KB",
    compress100kbLink: "Compress Image to 100 KB",
  },
  zh: {
    breadcrumb: "证件照与签证照",
    title: "免费本地签证、护照与考试证件照制作",
    description:
      "内置 15 种热门国家签证/护照及考试官方规格：人像比例引导线、6 项实时合规体检、写入 300 DPI 头、精准 KB 压缩，一键导出电子版与 4×6 寸打印拼版，全程不上传服务器。",
    visaHeading: "热门国家签证与护照规格（9 种）",
    examHeading: "考试报名与标准证件照规格（6 种）",
    whyTitle: "为什么用浏览器本地制作证件照？",
    whyItems: [
      {
        heading: "隐私证件照绝不上传服务器",
        body: "人脸照片、护照与考试报名照全程在你的本机浏览器中处理，不经过任何云端服务器，关闭网页即清除。",
      },
      {
        heading: "真实 300 DPI 头 + 精准 KB 区间",
        body: "导出文件自动写入标准 300 DPI 分辨率头，并自动二分压缩至官方要求的 20–50KB、40–120KB 或 ≤240KB 区间。",
      },
      {
        heading: "免费无水印 4×6 寸打印拼版",
        body: "一键排满 6–12 张精确毫米尺寸照片并附裁剪线，直接拿去照相馆或便利店冲印，立省几十元拍照费。",
      },
    ],
    compress50kbTitle: "只需要把已有证件照压缩到 50 KB 或 100 KB？",
    compress50kbLink: "压缩图片到 50 KB",
    compress100kbLink: "压缩图片到 100 KB",
  },
  es: {
    breadcrumb: "Foto Pasaporte y Carné",
    title: "Creador gratis de fotos de pasaporte, visa y examen",
    description:
      "Recorta según normas oficiales por país, alinea la cabeza, incrusta 300 DPI, ajusta el peso exacto en KB y exporta JPG digital o hoja imprimible 4×6, 100 % local en tu navegador.",
    visaHeading: "Formatos de pasaporte y visa (9 países)",
    examHeading: "Formatos de exámenes y carné (6 formatos)",
    whyTitle: "¿Por qué crear fotos de pasaporte en local?",
    whyItems: [
      {
        heading: "Cero subidas para documentos privados",
        body: "A diferencia de herramientas en la nube que suben tu rostro a servidores externos, PicZip procesa cada píxel solo dentro de tu navegador.",
      },
      {
        heading: "300 DPI reales + límite exacto en KB",
        body: "Escribe automáticamente la cabecera JFIF de 300 DPI y comprime con precisión a 20–50 KB o ≤240 KB según el portal.",
      },
      {
        heading: "Hoja imprimible 4×6 gratis sin marca de agua",
        body: "Exporta de 6 a 12 fotos a escala milimétrica exacta en una hoja 4×6 (1800×1200 px) con marcas de corte para imprimir barato.",
      },
    ],
    compress50kbTitle: "¿Solo necesitas reducir una foto existente a 50 KB o 100 KB?",
    compress50kbLink: "Comprimir imagen a 50 KB",
    compress100kbLink: "Comprimir imagen a 100 KB",
  },
  ja: {
    breadcrumb: "証明写真・ビザ写真",
    title: "無料・ローカル対応 パスポート・ビザ・証明写真作成",
    description:
      "15種類の各国パスポート・ビザ・試験規格に対応。顔比率ガイド、6項目チェック、300 DPI 書き込み、厳密な KB 圧縮、4×6 印刷シート出力までブラウザ内で完結します。",
    visaHeading: "パスポート・ビザ規格（9 か国・地域）",
    examHeading: "試験・標準証明写真規格（6 種類）",
    whyTitle: "ブラウザ内ローカルで証明写真を作る理由",
    whyItems: [
      {
        heading: "顔写真をサーバーへ一切送信しない",
        body: "クラウド型ツールと違い、トリミングや背景補正はすべてお使いの端末内で処理されるためプライバシーが守られます。",
      },
      {
        heading: "実データ 300 DPI + 正確な KB 調整",
        body: "300 DPI の JFIF ヘッダーを自動付与し、20–50 KB や 240 KB 以下などの厳しいオンライン申請条件に合わせます。",
      },
      {
        heading: "透かしなしの 4×6 印刷シートを無料保存",
        body: "実寸ミリ規格で 6〜12 枚並べた 4×6 インチ（1800×1200 px）シートを書き出せるので、コンビニ印刷で大幅に節約できます。",
      },
    ],
    compress50kbTitle: "既存の証明写真を 50 KB や 100 KB 以下に圧縮したいだけですか？",
    compress50kbLink: "画像を 50 KB に圧縮",
    compress100kbLink: "画像を 100 KB に圧縮",
  },
};

export function PassportPhotoHubPage({ locale }: { locale: PassportLocale }) {
  const t = hubCopy[locale];
  const prefix = localePath("/passport-photo", locale);
  const visaSpecs = passportSpecs.filter((s) => s.category === "visa");
  const examSpecs = passportSpecs.filter((s) => s.category === "exam");
  const defaultSlug =
    locale === "zh" ? "china-id-1-inch" : locale === "ja" ? "japan-visa" : locale === "es" ? "schengen-visa" : "us-passport";

  const appName =
    locale === "zh"
      ? "PicZip 本地签证与证件照制作工具"
      : locale === "es"
        ? "PicZip Creador Local de Fotos de Pasaporte y Visa"
        : locale === "ja"
          ? "PicZip ローカル証明写真・パスポート写真作成ツール"
          : "PicZip Local Passport & Visa Photo Maker";

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: appName,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    url: `https://piczip.app${prefix}`,
    description: t.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="grain flex min-h-screen flex-col overflow-x-clip">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-12 sm:px-8">
        <div className="tool-breadcrumb">
          <Breadcrumb locale={locale} items={[{ label: t.breadcrumb }]} />
        </div>
        <ToolIntro title={t.title} description={t.description} locale={locale} showTrustPills />

        <PassportPhotoApp
          locale={locale}
          initialSlug={defaultSlug}
          allowSpecSwitch
        />

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-[#153c34]">{t.visaHeading}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visaSpecs.map((spec) => (
              <Link
                key={spec.slug}
                href={`${prefix}/${spec.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#dae5dc] bg-white p-4 transition hover:border-[#087f6b] hover:shadow-[0_6px_20px_rgba(23,60,54,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#087f6b]">{getPassportSpecCopy(spec, locale).country}</span>
                    <ArrowUpRight size={14} className="text-slate-400 group-hover:text-[#087f6b]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-[#153c34] group-hover:text-[#087f6b]">
                    {getPassportSpecCopy(spec, locale).name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5c7067]">
                    {spec.widthPx}×{spec.heightPx}px · {spec.dpi} DPI · {spec.minKb ? `${spec.minKb}–${spec.maxKb} KB` : `≤ ${spec.maxKb} KB`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-[#153c34]">{t.examHeading}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {examSpecs.map((spec) => (
              <Link
                key={spec.slug}
                href={`${prefix}/${spec.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#dae5dc] bg-white p-4 transition hover:border-[#087f6b] hover:shadow-[0_6px_20px_rgba(23,60,54,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#087f6b]">{getPassportSpecCopy(spec, locale).country}</span>
                    <ArrowUpRight size={14} className="text-slate-400 group-hover:text-[#087f6b]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-[#153c34] group-hover:text-[#087f6b]">
                    {getPassportSpecCopy(spec, locale).name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5c7067]">
                    {spec.widthPx}×{spec.heightPx}px · {spec.dpi} DPI · {spec.minKb ? `${spec.minKb}–${spec.maxKb} KB` : `≤ ${spec.maxKb} KB`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#dae5dc] bg-white p-6 shadow-[0_1px_2px_rgba(23,60,54,0.03)]">
          <h2 className="text-xl font-semibold text-[#153c34]">{t.whyTitle}</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {t.whyItems.map((item) => (
              <div key={item.heading} className="rounded-xl border border-[#e3ece5] bg-[#fafcfa] p-4">
                <h3 className="text-base font-semibold text-[#153c34]">{item.heading}</h3>
                <p className="mt-2 text-sm leading-6 text-[#586c63]">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce8df] bg-[#f4fbf7] px-4 py-3">
            <span className="text-sm font-medium text-[#153c34]">{t.compress50kbTitle}</span>
            <div className="flex flex-wrap gap-2">
              <Link href={localePath("/compress-image-to-50kb", locale)} className="rounded-lg border border-[#b9d9c9] bg-white px-3 py-1.5 text-xs font-semibold text-[#087f6b] transition hover:border-[#087f6b]">
                {t.compress50kbLink}
              </Link>
              <Link href={localePath("/compress-image-to-100kb", locale)} className="rounded-lg border border-[#b9d9c9] bg-white px-3 py-1.5 text-xs font-semibold text-[#087f6b] transition hover:border-[#087f6b]">
                {t.compress100kbLink}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <SiteFooter locale={locale} />
    </div>
  );
}
