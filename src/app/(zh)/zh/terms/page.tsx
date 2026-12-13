import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "使用条款",
  description:
    "PicZip 使用条款，说明免费浏览器本地图片工具的使用规则、版权归属、第三方广告与联系方式。",
  path: "/zh/terms",
});

export default function Page() {
  return (
    <ContentPage
      title="使用条款"
      description="以下条款说明使用 PicZip 及其浏览器本地图片工具的基本规则。"
      locale="zh"
      breadcrumbLabel="使用条款"
    >
      <p className="text-sm text-slate-500">最后更新日期：2026 年 12 月 13 日</p>

      <h2>服务使用</h2>
      <p>
        PicZip 提供免费的浏览器本地图片工具，包括图片压缩、尺寸调整、裁剪旋转、格式转换、拼接、批量水印、补边、打码、HEIC 转 JPG、图片转 PDF 与批量工作流。你需对自己选择处理的文件负责，并在正式使用前检查导出结果。
      </p>

      <h2>知识产权与文件归属</h2>
      <p>
        你对使用 PicZip 处理和导出的图片保留 100% 的所有权与知识产权（包括商业用途）。所有处理均在本地浏览器完成，PicZip 不对你的图片主张任何许可或权利。
      </p>

      <h2>免责声明</h2>
      <p>
        PicZip 按“现状”提供，不作任何明示或暗示的担保。压缩体积、画质与批量能力受浏览器支持、图片格式及设备内存影响，重要原图请务必自行保留备份。
      </p>

      <h2>合规使用</h2>
      <p>
        请勿干扰网站正常运行、滥用自动化流量或违反适用法律法规，亦不得使用本工具处理违法、侵权、恶意软件或钓鱼相关内容。
      </p>

      <h2>第三方链接与广告</h2>
      <p>
        本站可能展示第三方广告或指向外部文档的链接。我们不对第三方网站的内容或隐私政策承担责任。
      </p>

      <h2>条款更新与联系</h2>
      <p>
        随着工具迭代，本条款可能会适时更新。如有疑问，请联系{" "}
        <a
          className="font-medium text-teal-700 underline underline-offset-4"
          href="mailto:support@piczip.app"
        >
          support@piczip.app
        </a>{" "}
        或访问{" "}
        <Link className="font-medium text-teal-700 underline underline-offset-4" href="/zh/contact">
          联系我们页面
        </Link>
        。
      </p>
    </ContentPage>
  );
}
