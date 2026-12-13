import type { ReactNode } from "react";
import Link from "next/link";
import { GuideArticlePage } from "@/components/site/GuideArticlePage";
import { createMetadata } from "@/lib/seo/metadata";

const path = "/zh/guides/compress-passport-photo-to-50kb";

export const metadata = createMetadata({
  title: "如何把证件照/报名照压缩到 50KB 以内（不上传服务器实测）",
  description:
    "考公、教资、四六级、护照签证与简历报名照压缩到 20KB–50KB 的本地实操指南：如何锁定 JPG、调整最大宽度并避开 1000 进制卡线报错。",
  path,
  type: "article",
});

export default function Page() {
  return (
    <GuideArticlePage
      locale="zh"
      title="如何把证件照/报名照压缩到 50KB 以内（不上传服务器）"
      description="面向考公、教资、签证与各类在线报名表的隐私安全压缩流程，帮你一次过审且尽量保留清晰五官。"
      path={path}
      publishedAt="2026-12-13"
      verifiedAt="2026-12-13"
      readingTime="约 5 分钟"
      breadcrumbLabel="证件照压缩到 50KB 指南"
      image="/og-image.jpg"
      howToSteps={[
        "打开 PicZip 的 50KB 压缩预设页（已自动锁定 50 KB 目标与 JPG 输出）。",
        "先将最大宽度调整为 500px–800px（或报名表要求的像素宽度），避免高分辨率原图硬压发糊。",
        "本地完成压缩后检查文件字节数，如遇严格 50,000 字节限制，把目标改为 45 KB 即可稳妥通过。",
      ]}
    >
      <p>
        无论是公务员考试、教师资格证、四六级报名，还是护照签证与招聘系统，上传证件照或手写签名时经常会遇到“图片不能超过
        50KB（或 20KB–30KB）”的硬限制。证件照包含敏感个人隐私，不建议随意上传到第三方云端网站。使用
        PicZip，所有缩放与压缩全部在你的浏览器本地内存里完成，照片不会发往任何服务器。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        常见报名与证件照参数速查表
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-black/15 bg-slate-50">
              <th className="px-4 py-3 font-black text-foreground">常见上传场景</th>
              <th className="px-4 py-3 font-black text-foreground">典型体积要求</th>
              <th className="px-4 py-3 font-black text-foreground">推荐 PicZip 参数</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">考公 / 教资 / 职业资格报名照</td>
              <td className="px-4 py-3">20 KB – 50 KB（JPG）</td>
              <td className="px-4 py-3">目标 45 KB · 输出 JPG · 最大宽度 400–600px</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">签证 / 护照电子证件照</td>
              <td className="px-4 py-3">50 KB – 200 KB（JPG）</td>
              <td className="px-4 py-3">先裁剪对应比例 · 目标 46 KB · 最大宽度 600px</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">手写电子签名扫描件</td>
              <td className="px-4 py-3">10 KB – 20 KB（JPG）</td>
              <td className="px-4 py-3">目标 18 KB · 输出 JPG · 最大宽度 400px</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        第一步：直接打开 50KB JPG 预设页
      </h2>
      <p>
        进入{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/compress-image-to-50kb">
          PicZip 图片压缩到 50KB 专用页
        </Link>
        ，目标体积已默认设为 <strong>50 KB</strong>，输出格式已锁定为 <strong>JPG</strong>。报名系统切忌使用“自动”输出，因为自动模式可能会导出体积更小的
        WebP，而大多数政务与考试系统只识别 <code>.jpg</code> 文件。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        第二步：先调低最大宽度，画质立刻清晰一倍
      </h2>
      <p>
        手机直接拍出来的证件照往往宽达 3000px 以上。如果保留原分辨率硬压进 50KB，每个像素分到的信息极少，人脸和发丝会出现明显马赛克。建议先将
        <strong>最大宽度</strong> 调到 <strong>500px–600px</strong>（如果报名表写了具体像素如
        295×413，可先用{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/crop-image">
          裁剪工具
        </Link>{" "}
        或{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/resize-image">
          尺寸调整工具
        </Link>{" "}
        处理，再点击“继续处理”无缝交给压缩器）。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        第三步：遇到“49KB 仍提示超限”怎么破？
      </h2>
      <p>
        电脑系统按 1024 进制计算（50 KB = 51,200 字节），但部分老旧报名系统按 1000 进制校验（50,000
        字节）。遇到刚好卡线被拒时，只需要把目标大小从 <code>50</code> 改成 <code>45</code> 或{" "}
        <code>46</code> KB 重新压缩一次即可 100% 通过。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">常见问题</h2>
      <Faq question="压缩身份证或证件照真的不会上传到服务器吗？">
        是的。PicZip 的解码、缩放和压缩完全运行在你的浏览器本地内存中，不发任何图片上传请求。你甚至可以在网页打开后断开 Wi-Fi，依然能正常完成压缩与保存。
      </Faq>
      <Faq question="手写签名要求压到 20KB 以内怎么办？">
        先用裁剪工具把签名四周多余的白纸裁掉，再把目标大小改为 <code>18</code> KB、最大宽度设为 400px、输出保持 JPG，既小又清晰。
      </Faq>
      <Faq question="压缩后提示图片尺寸太小或比例不对怎么办？">
        部分考试系统要求固定一寸（295×413px）或二寸（413×579px）分辨率，请先核对官网简章要求的宽高像素，再做压缩。
      </Faq>

      <p className="pt-2">
        现在就可以在本地安全处理你的照片：
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/compress-image-to-50kb">
          打开 50KB 证件照压缩工具
        </Link>
        。
      </p>
    </GuideArticlePage>
  );
}

function Faq({ question, children }: { question: string; children: ReactNode }) {
  return (
    <section className="border-t border-black/10 pt-4">
      <h3 className="text-xl font-black text-foreground">{question}</h3>
      <p className="mt-2">{children}</p>
    </section>
  );
}
