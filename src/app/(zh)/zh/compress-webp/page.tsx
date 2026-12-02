import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "WebP 图片压缩 - 免费本地批量优化",
  description:
    "在浏览器本地压缩并批量转换 WebP 图片，保留透明背景，支持指定目标 KB 大小，提升网页加载速度。",
  path: "/zh/compress-webp",
});

export default function Page() {
  const copy = zhLandingPages["compress-webp"];
  return (
    <SeoLandingPage
      locale="zh"
      title="压缩 WebP 图片，让网页加载更快"
      description="在本地优化 WebP 网站配图与商品图，兼顾更小体积与透明通道，支持最多 50 张批量压缩。"
      bullets={copy.bullets}
      compressorDefaults={{ format: "webp" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="压缩 WebP"
      relatedGuides={[
        {
          label: "实测指南：JPG、PNG 与 WebP 文件大小对比",
          href: "/zh/guides/jpg-vs-png-vs-webp-file-size",
        },
        {
          label: "实测指南：批量转换 JPG、PNG 与 WebP",
          href: "/zh/guides/convert-jpg-png-webp",
        },
      ]}
    />
  );
}
