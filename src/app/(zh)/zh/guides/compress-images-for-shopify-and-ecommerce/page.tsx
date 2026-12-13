import type { ReactNode } from "react";
import Link from "next/link";
import { GuideArticlePage } from "@/components/site/GuideArticlePage";
import { createMetadata } from "@/lib/seo/metadata";

const path = "/zh/guides/compress-images-for-shopify-and-ecommerce";

export const metadata = createMetadata({
  title: "电商与独立站商品图怎么批量压缩（尺寸、格式与体积指南）",
  description:
    "针对 Shopify 独立站、亚马逊、Etsy 与 WooCommerce 的商品图批量压缩实操：推荐像素宽度、JPG/WebP 选择、200KB 体积控制与一键 ZIP 导出。",
  path,
  type: "article",
});

export default function Page() {
  return (
    <GuideArticlePage
      locale="zh"
      title="电商与独立站商品图怎么批量压缩（尺寸、格式与体积指南）"
      description="一次批量优化最多 50 张商品主图与详情图，在保留面料与文字锐利度的同时把页面体积压低 70% 以上，提升移动端首屏速度。"
      path={path}
      publishedAt="2026-12-13"
      verifiedAt="2026-12-13"
      readingTime="约 5 分钟"
      breadcrumbLabel="电商商品图批量压缩指南"
      image="/og-image.jpg"
      howToSteps={[
        "打开 PicZip 批量图片压缩器，一次拖入最多 50 张商品实拍图。",
        "将最大宽度设为 1600px–2048px（保证放大镜清晰度），目标大小设为 150KB–200KB。",
        "独立站优先选 WebP，亚马逊/Etsy 选 JPG，压缩完一键导出 ZIP 上传。",
      ]}
    >
      <p>
        影棚实拍或手机直出的商品图单张往往在 3MB 到 8MB 之间。一个商品详情页如果放 10 张未压缩的原图，移动端首屏加载时间会飙升，直接拖垮
        Core Web Vitals（LCP）和下单转化率。用 PicZip 可以在本地一次把 50 张商品图统一瘦身并打包成 ZIP，新品未发布图也不用上传第三方服务器。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        主流电商与独立站图片规格速查表
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-black/15 bg-slate-50">
              <th className="px-4 py-3 font-black text-foreground">平台 / 场景</th>
              <th className="px-4 py-3 font-black text-foreground">推荐像素宽度</th>
              <th className="px-4 py-3 font-black text-foreground">推荐格式</th>
              <th className="px-4 py-3 font-black text-foreground">建议目标体积</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">Shopify 商品主图</td>
              <td className="px-4 py-3">1600px – 2048px（1:1 或 4:5）</td>
              <td className="px-4 py-3">WebP 或 JPG</td>
              <td className="px-4 py-3">150 KB – 220 KB</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">独立站首屏横幅 Banner</td>
              <td className="px-4 py-3">1600px – 1920px</td>
              <td className="px-4 py-3">WebP</td>
              <td className="px-4 py-3">180 KB – 280 KB</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">亚马逊 / Etsy 商品图</td>
              <td className="px-4 py-3">1600px – 2000px（支持放大镜）</td>
              <td className="px-4 py-3">JPG</td>
              <td className="px-4 py-3">180 KB – 300 KB</td>
            </tr>
            <tr className="border-b border-black/10">
              <td className="px-4 py-3 font-medium text-foreground">WooCommerce / 自建站</td>
              <td className="px-4 py-3">1200px – 1600px</td>
              <td className="px-4 py-3">WebP</td>
              <td className="px-4 py-3">100 KB – 180 KB</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        第一步：控宽但不牺牲放大镜清晰度
      </h2>
      <p>
        很多卖家为了压小体积把商品图缩成 600px，结果导致亚马逊或 Shopify 详情页无法触发放大镜预览。将
        <strong>最大宽度</strong> 保持在 <strong>1600px–2048px</strong>，既能砍掉相机多余的 5000px
        像素，又足以看清面料纹理和包装小字。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        第二步：50 张批量压缩 + 统一 SEO 文件命名
      </h2>
      <p>
        打开{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/batch-image-compressor">
          批量图片压缩器
        </Link>
        ，把同一 SKU 的图片全部拖入，目标大小设为 <strong>200 KB</strong>，独立站选{" "}
        <strong>WebP</strong>（第三方平台选 <strong>JPG</strong>）。你还可以顺手在导出设置里把文件名统一重命名为带英文关键词的序号（如{" "}
        <code>linen-shirt-001.webp</code>），方便图片 SEO。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">
        第三步：高频上新用「批量工作流」一条龙处理
      </h2>
      <p>
        如果每次上新都要“统一裁成 1:1 → 加品牌 Logo 水印 → 批量重命名 → 压缩到 200KB”，可以直接在{" "}
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/batch-workflow">
          批量自动化工作流
        </Link>{" "}
        里把预设串起来，一键跑完全套流程。
      </p>

      <h2 className="pt-3 text-3xl font-black text-foreground">常见问题</h2>
      <Faq question="白底商品图应该用 PNG 还是 JPG/WebP？">
        纯白底商品图不需要透明背景，千万别用 PNG——同样尺寸的 PNG 往往比 JPG/WebP 大 5 到 10 倍。只有在真正需要透明抠图时才使用 PNG 或透明 WebP。
      </Faq>
      <Faq question="Shopify 自带 CDN 压缩，还需要提前压吗？">
        建议提前压到 1600px–2048px、200KB 左右。这样不仅后台批量上传快很多，也能避免平台二次重压缩带来的不可控画质损失。
      </Faq>
      <Faq question="批量压缩会保留原文件名吗？">
        会的。默认保留原文件主名（若转成 WebP/JPG 会自动替换后缀），也支持在导出设置中自定义前缀与序号。
      </Faq>

      <p className="pt-2">
        马上给你的商品图库瘦身：
        <Link className="font-black text-teal-700 underline-offset-4 hover:underline" href="/zh/batch-image-compressor">
          打开批量图片压缩工具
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
