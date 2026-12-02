import { SeoLandingPage } from "@/components/site/SeoLandingPage";
import { createMetadata } from "@/lib/seo/metadata";
import { zhLandingPages } from "@/lib/seo/zh-landing-pages";

export const metadata = createMetadata({
  title: "本地图片压缩器 - 免安装、断网可用",
  description:
    "打开浏览器即可使用的本地图片压缩器，无需安装软件，页面加载后断网也能用。支持指定 KB 与批量 ZIP 导出。",
  path: "/zh/local-image-compressor",
});

export default function Page() {
  const copy = zhLandingPages["local-image-compressor"];
  return (
    <SeoLandingPage
      locale="zh"
      title="面向隐私文件的浏览器本地图片压缩器"
      description="利用本机算力在浏览器中直接压缩图片，免安装客户端、无需等待上传，页面加载完成后断网也能继续使用。"
      bullets={copy.bullets}
      guideTitle={copy.guideTitle}
      guide={copy.guide}
      tipsSection={copy.tipsSection}
      faqs={copy.faqs}
      breadcrumbLabel="本地图片压缩器"
      relatedGuides={[
        {
          label: "实测指南：不改分辨率也能减小图片体积",
          href: "/zh/guides/reduce-image-size-without-changing-dimensions",
        },
        {
          label: "实测指南：本地批量自动化处理工作流",
          href: "/zh/guides/automate-image-batch-workflow",
        },
      ]}
    />
  );
}
