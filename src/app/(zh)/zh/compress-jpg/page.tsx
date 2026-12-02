import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "JPG 图片压缩 - 免费、不上传、支持指定 KB",
  description:
    "免费在浏览器本地压缩 JPG 照片，不上传服务器。自动清理 EXIF 信息，支持指定目标 KB 大小和批量 ZIP 下载。",
  path: "/zh/compress-jpg",
});

export default function Page() {
  const copy = zhLandingPages["compress-jpg"];
  return (
    <SeoLandingPage
      locale="zh"
      title="免费压缩 JPG 图片，不上传服务器"
      description="在浏览器本地减小 JPG 照片体积，支持质量调节或指定 KB 目标，适合报名照、邮件附件和网站图片。"
      bullets={copy.bullets}
      compressorDefaults={{ format: "jpeg" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="压缩 JPG"
      relatedGuides={[
        {
          label: "实测指南：JPG、PNG 与 WebP 体积对比",
          href: "/zh/guides/jpg-vs-png-vs-webp-file-size",
        },
        {
          label: "实测指南：把图片压缩到 100KB 且不上传服务器",
          href: "/zh/guides/compress-image-to-100kb-without-uploading",
        },
      ]}
    />
  );
}
