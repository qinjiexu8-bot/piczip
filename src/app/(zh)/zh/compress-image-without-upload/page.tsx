import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "不上传服务器的图片压缩 - 100% 本地隐私保护",
  description:
    "真正不上传服务器的在线图片压缩工具。证件照、合同扫描件与内部截图全程在浏览器本地处理，可打开 F12 验证零上传。",
  path: "/zh/compress-image-without-upload",
});

export default function Page() {
  const copy = zhLandingPages["compress-image-without-upload"];
  return (
    <SeoLandingPage
      locale="zh"
      title="不上传服务器的图片压缩工具"
      description="PicZip 专为注重隐私的图片处理场景设计：图片在你的浏览器本地解码并压缩，绝不发送到任何远程服务器。"
      bullets={copy.bullets}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="不上传图片压缩"
      relatedGuides={[
        {
          label: "实测指南：不上传服务器把图片压到 100KB",
          href: "/zh/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "实测指南：本地给图片敏感信息打码",
          href: "/zh/guides/pixelate-and-redact-images",
        },
      ]}
    />
  );
}
