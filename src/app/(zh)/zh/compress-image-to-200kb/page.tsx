import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "图片压缩到 200KB - 免费不上传、清晰度高",
  description:
    "免费在浏览器中将 JPG、PNG、WebP 图片压缩到 200KB 以内，保留高清晰度，适合简历作品、网站素材和表单上传。",
  path: "/zh/compress-image-to-200kb",
});

export default function Page() {
  const copy = zhLandingPages["compress-image-to-200kb"];
  return (
    <SeoLandingPage
      locale="zh"
      title="在不上传图片的情况下把图片压缩到 200KB"
      description="预设 200KB 目标大小，在浏览器本地平衡清晰度与体积，适合在线表单、电商商品图和邮件附件。"
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 200 }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="图片压缩到 200KB"
      relatedGuides={[
        {
          label: "实测指南：表单图片压缩到 200KB 的最佳参数",
          href: "/zh/guides/compress-image-to-200kb-for-online-forms",
        },
        {
          label: "实测指南：减小邮件附件图片体积",
          href: "/zh/guides/reduce-image-size-for-email-attachments",
        },
      ]}
    />
  );
}
