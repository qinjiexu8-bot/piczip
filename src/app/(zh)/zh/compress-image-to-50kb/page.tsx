import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "图片压缩到 50KB - 证件照/报名照免费本地压缩",
  description:
    "免费在浏览器本地把证件照、报名照、签证照或签名图压缩到 50KB（或 20KB/30KB）以内。默认 JPG 输出，不上传服务器，保护个人隐私。",
  path: "/zh/compress-image-to-50kb",
});

export default function Page() {
  const copy = zhLandingPages["compress-image-to-50kb"];
  return (
    <SeoLandingPage
      locale="zh"
      title="把证件照与图片清晰压缩到 50KB 以内"
      description="专为考公、教资、四六级、护照签证与严格报名系统设计的 50KB JPG 压缩预设。全程在浏览器本地完成，证件照绝不上传服务器。"
      bullets={copy.bullets}
      compressorDefaults={{ targetKb: 50, format: "jpeg" }}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="图片压缩到 50KB"
      relatedGuides={[
        {
          label: "实测指南：证件照/报名照压缩到 50KB 以内",
          href: "/zh/guides/compress-passport-photo-to-50kb",
        },
        {
          label: "实测指南：不上传服务器把图片压到 100KB",
          href: "/zh/guides/compress-image-to-100kb-without-uploading",
        },
        {
          label: "实测指南：按像素或百分比缩放图片尺寸",
          href: "/zh/guides/resize-images-by-pixels-or-percentage",
        },
        {
          label: "需要先裁剪一寸/二寸比例？打开裁剪工具",
          href: "/zh/crop-image",
        },
      ]}
    />
  );
}
