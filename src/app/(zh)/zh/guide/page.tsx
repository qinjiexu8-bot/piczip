import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import compressionGuides from "@/lib/guides/translations/zh.json";
import { ToolGuideLinks } from "@/components/guides/ToolGuideLinks";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "图片处理指南 - 压缩、证件照 50KB、电商批量优化与格式转换",
  description:
    "从证件照压缩到 50KB、电商商品图批量瘦身，到尺寸调整、透明 PNG 优化、格式转换与自动化工作流，查看完整实测步骤与常见问题。",
  path: "/zh/guide",
});

const featuredGuides = [
  {
    tag: "最新 · 证件照 / 报名",
    title: "如何把证件照/报名照压缩到 50KB 以内（不上传服务器）",
    description:
      "面向考公、教资、签证与各类在线报名表的隐私安全压缩流程，避开模糊和 1000 进制卡线报错。",
    href: "/zh/guides/compress-passport-photo-to-50kb",
  },
  {
    tag: "最新 · 电商 / 独立站",
    title: "电商与独立站商品图怎么批量压缩（尺寸、格式与体积指南）",
    description:
      "Shopify、亚马逊、Etsy 与 WooCommerce 推荐宽度、WebP/JPG 格式选择与 50 张批量 ZIP 方案。",
    href: "/zh/guides/compress-images-for-shopify-and-ecommerce",
  },
];

export default function Page() {
  return (
    <ContentPage
      title="图片处理与压缩指南"
      description="从证件照严格 KB 限制、电商批量优化到透明背景保留与格式转换，每篇指南均基于浏览器本地实测编写。"
      locale="zh"
      breadcrumbLabel="指南"
    >
      <section aria-labelledby="zh-featured-guides">
        <h2 id="zh-featured-guides" className="text-xl font-semibold text-[#153c34]">
          最新专题指南
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#cde0d3] bg-[#f4faf6] p-5 transition hover:border-[#087f6b] hover:shadow-[0_8px_24px_rgba(8,127,107,0.08)]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#dff3e8] px-2.5 py-0.5 text-xs font-semibold text-[#0a6b58]">
                  {guide.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold leading-snug text-[#133a32] group-hover:text-[#087f6b]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#546861]">{guide.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#087f6b]">
                阅读指南 <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-2" aria-labelledby="zh-compression-guides">
        <h2 id="zh-compression-guides" className="text-xl font-semibold text-[#153c34]">
          压缩场景与问题排查
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {Object.entries(compressionGuides).map(([slug, guide]) => (
            <Link
              key={slug}
              data-guide-card
              href={`/zh/guides/${slug}`}
              className="group rounded-xl border border-[#dae5dc] bg-white p-5 transition hover:border-[#8cc2ab] hover:shadow-[0_6px_20px_rgba(23,60,54,0.06)]"
            >
              <h3 className="text-base font-semibold leading-snug text-[#153c34] group-hover:text-[#087f6b]">
                {guide.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#586c63]">{guide.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <ToolGuideLinks locale="zh" />
      </div>

      <section className="rounded-2xl border border-[#dae5dc] bg-[#f4faf6] p-6">
        <h2 className="text-lg font-semibold text-[#133a32]">准备在本地实操一遍？</h2>
        <p className="mt-2 text-sm leading-7 text-[#546861]">
          所有指南涉及的功能均在浏览器本地运行，无需注册账号，不上传任何原图。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/zh" className="primary-button">
            打开免费图片压缩器
          </Link>
          <Link href="/zh/compress-image-to-50kb" className="secondary-button">
            50KB 证件照预设
          </Link>
          <Link href="/zh/batch-image-compressor" className="secondary-button">
            批量 ZIP 压缩
          </Link>
        </div>
      </section>
    </ContentPage>
  );
}
