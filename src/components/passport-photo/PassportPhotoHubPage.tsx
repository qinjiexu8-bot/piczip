import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { Header } from "@/components/site/Header";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ToolIntro } from "@/components/site/ToolIntro";
import { PassportPhotoApp } from "./PassportPhotoApp";
import { passportSpecs, type PassportLocale } from "@/lib/passport-photo/specs";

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
  },
};

export function PassportPhotoHubPage({ locale }: { locale: PassportLocale }) {
  const t = hubCopy[locale];
  const prefix = locale === "zh" ? "/zh/passport-photo" : "/passport-photo";
  const visaSpecs = passportSpecs.filter((s) => s.category === "visa");
  const examSpecs = passportSpecs.filter((s) => s.category === "exam");

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: locale === "zh" ? "PicZip 本地签证与证件照制作工具" : "PicZip Local Passport & Visa Photo Maker",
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
          initialSlug={locale === "zh" ? "china-id-1-inch" : "us-passport"}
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
                    <span className="text-xs font-semibold text-[#087f6b]">{spec.copy[locale].country}</span>
                    <ArrowUpRight size={14} className="text-slate-400 group-hover:text-[#087f6b]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-[#153c34] group-hover:text-[#087f6b]">
                    {spec.copy[locale].name}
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
                    <span className="text-xs font-semibold text-[#087f6b]">{spec.copy[locale].country}</span>
                    <ArrowUpRight size={14} className="text-slate-400 group-hover:text-[#087f6b]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-[#153c34] group-hover:text-[#087f6b]">
                    {spec.copy[locale].name}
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
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <SiteFooter locale={locale} />
    </div>
  );
}
