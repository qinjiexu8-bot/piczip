import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "隐私政策",
  description:
    "PicZip 隐私政策：说明浏览器本地图片处理边界、Vercel 访问统计、Google AdSense 广告 Cookie 说明及退订方式。",
  path: "/zh/privacy",
});

export default function Page() {
  return (
    <ContentPage
      title="隐私政策"
      description="PicZip 围绕浏览器本地处理、透明的 Cookie 说明和最少数据收集原则设计。"
      locale="zh"
      breadcrumbLabel="隐私政策"
    >
      <p className="text-sm text-slate-500">最后更新日期：2026 年 12 月 13 日</p>

      <h2>图片文件（100% 本地处理）</h2>
      <p>
        PicZip 在你的浏览器本地处理所选图片。你用于压缩、调整尺寸、格式转换、裁剪、拼接、水印、补边、打码、HEIC 转换或图片转 PDF 的文件均不会上传到 PicZip 服务器，也不会被用于广告定向或模型训练。
      </p>

      <h2>浏览器本地存储</h2>
      <p>
        处理结果保存在浏览器内存中。当你使用“继续处理”将图片传递到下一个工具时，相关文件仅暂存于当前浏览器并在接收后立即清理（未接收的传递会在 10 分钟后自动过期）。你主动保存的批量预设仅在本地记录名称与参数，不包含图片，也不会跨设备同步。
      </p>

      <h2>访问统计</h2>
      <p>
        我们使用 Vercel Web Analytics 统计聚合的页面访问量、访问来源与设备类型，不使用第三方追踪 Cookie，也不会发送任何图片文件、文件名或图片哈希。详见{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="https://vercel.com/docs/analytics/privacy-policy"
          rel="noopener noreferrer"
          target="_blank"
        >
          Vercel Web Analytics 隐私文档
        </a>
        。
      </p>

      <h2>广告与第三方 Cookie（Google AdSense）</h2>
      <p>
        为保持 PicZip 免费开放，本站可能会展示由 Google AdSense 及经过认证的第三方广告合作伙伴提供的广告。包括 Google 在内的第三方供应商可能会使用 Cookie，根据用户此前对本站或互联网上其他网站的访问记录投放广告。
      </p>
      <p>
        Google 使用广告 Cookie 使其及其合作伙伴能够根据用户对本站和/或其他网站的访问情况展示相关广告。你可以随时访问{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="https://adssettings.google.com/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Google 广告设置
        </a>{" "}
        或{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="https://www.aboutads.info/choices/"
          rel="noopener noreferrer"
          target="_blank"
        >
          aboutads.info
        </a>{" "}
        停用个性化广告，也可以在浏览器设置中随时管理或禁用 Cookie。
      </p>

      <h2>联系方式</h2>
      <p>
        如果你对本隐私政策或数据安全有任何疑问，请发邮件至{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="mailto:support@piczip.app"
        >
          support@piczip.app
        </a>
        ，或访问我们的{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/zh/contact">
          联系我们页面
        </Link>
        。
      </p>
    </ContentPage>
  );
}
