import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "PNG 图片压缩 - 保留透明背景、免费不上传",
  description:
    "在浏览器本地压缩 PNG 截图、透明 Logo 和邮件签名，完整保留透明通道，不上传服务器，支持批量 ZIP 导出。",
  path: "/zh/compress-png",
});

export default function Page() {
  const copy = zhLandingPages["compress-png"];
  return (
    <SeoLandingPage
      locale="zh"
      title="本地压缩 PNG 图片，保留透明背景"
      description="减小截图、透明 Logo、邮件签名和 UI 素材的 PNG 体积。全程在浏览器本地运行，不上传第三方服务器。"
      bullets={copy.bullets}
      compressorDefaults={{ format: "png" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="压缩 PNG"
      relatedGuides={[
        {
          label: "实测指南：压缩 PNG 不丢失透明背景",
          href: "/zh/guides/compress-png-without-losing-transparency",
        },
        {
          label: "实测指南：缩小邮件签名 PNG 图片体积",
          href: "/zh/guides/reduce-png-size-for-email-signature",
        },
        {
          label: "实测指南：压缩截图但文字不发糊",
          href: "/zh/guides/compress-screenshot-without-blurry-text",
        },
      ]}
    />
  );
}
