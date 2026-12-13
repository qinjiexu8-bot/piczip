import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "批量图片压缩 - 一次 50 张，免费一键打包 ZIP",
  description:
    "免费在浏览器本地批量压缩最多 50 张 JPG、PNG、WebP 图片，统一设定目标 KB 大小并一键导出 ZIP，不上传服务器。",
  path: "/zh/batch-image-compressor",
});

export default function Page() {
  const copy = zhLandingPages["batch-image-compressor"];
  return (
    <SeoLandingPage
      locale="zh"
      title="一次批量压缩最多 50 张图片，一键打包 ZIP"
      description="批量拖入 JPG、PNG 或 WebP 图片，统一设定目标体积并在本地完成压缩，一键导出完整 ZIP 压缩包。"
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 200 }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="批量图片压缩"
      relatedGuides={[
        {
          label: "实测指南：电商与独立站商品图批量压缩",
          href: "/zh/guides/compress-images-for-shopify-and-ecommerce",
        },
        {
          label: "实测指南：批量缩小邮件附件图片体积",
          href: "/zh/guides/reduce-image-size-for-email-attachments",
        },
        {
          label: "实测指南：批量自动化图片工作流",
          href: "/zh/guides/automate-image-batch-workflow",
        },
        {
          label: "需要缩放 + 水印 + 压缩一条龙？打开批量工作流",
          href: "/zh/batch-workflow",
        },
      ]}
    />
  );
}
