import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "图片压缩到 100KB - 免费不上传、精准达标",
  description:
    "免费在浏览器本地把 JPG、PNG、WebP 图片压缩到 100KB 以内，无需注册，不上传服务器，支持批量 ZIP 下载。",
  path: "/zh/compress-image-to-100kb",
});

export default function Page() {
  const copy = zhLandingPages["compress-image-to-100kb"];
  return (
    <SeoLandingPage
      locale="zh"
      title="在浏览器中把图片压缩到 100KB"
      description="预设 100KB 目标上限，本地自动搜索最清晰画质，适合简历头像、报名表单、邮件附件和严格上传限制。"
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 100 }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="图片压缩到 100KB"
      relatedGuides={[
        {
          label: "实测指南：图片压缩到 100KB 且不上传服务器",
          href: "/zh/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "需要更严格的 50KB 证件照限制？点此进入 50KB 压缩",
          href: "/zh/compress-image-to-50kb",
        },
      ]}
    />
  );
}
