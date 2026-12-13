import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "联系我们",
  description:
    "联系 PicZip 团队反馈问题、咨询隐私边界或提出功能建议，官方邮箱：support@piczip.app。",
  path: "/zh/contact",
});

export default function Page() {
  return (
    <ContentPage
      title="联系 PicZip"
      description="如果你在使用中遇到问题、有功能建议或隐私/版权咨询，欢迎直接通过邮件联系我们。"
      locale="zh"
      breadcrumbLabel="联系我们"
    >
      <h2>官方联系邮箱</h2>
      <p>
        问题反馈、隐私咨询或版权通知请发送邮件至{" "}
        <a
          className="font-semibold text-teal-700 underline underline-offset-4"
          href="mailto:support@piczip.app"
        >
          support@piczip.app
        </a>
        ，我们通常会在 2 个工作日内回复。
      </p>

      <h2>反馈 Bug 时建议附带的信息</h2>
      <p>
        由于 PicZip 全程在你的浏览器本地处理图片，服务器不会收到你的原图或处理日志。若遇到异常，请尽量在邮件中说明：
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>你使用的具体工具页面（例如“图片压缩到 50KB”或“HEIC 转 JPG”）。</li>
        <li>浏览器和系统环境（例如 macOS Chrome、iOS Safari 或 Windows Edge）。</li>
        <li>图片大致格式、尺寸与所选参数。</li>
      </ul>

      <h2>常见问题自助查询</h2>
      <p>
        关于文件限制、透明背景保留、目标 KB 匹配与隐私边界的常见说明，可以先查看{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/zh/faq">
          常见问题（FAQ）
        </Link>{" "}
        与{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/zh/guide">
          实测使用指南
        </Link>
        。
      </p>
    </ContentPage>
  );
}
