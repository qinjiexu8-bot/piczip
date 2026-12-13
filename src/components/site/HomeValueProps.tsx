import { Archive, BadgeCheck, ShieldCheck, SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

type ValueCopy = {
  eyebrow: string;
  title: string;
  stats: Array<[string, string]>;
  cards: Array<{ title: string; body: string }>;
};

const copy: Record<Locale, ValueCopy> = {
  en: {
    eyebrow: "Why choose PicZip",
    title: "Built for private files, strict limits, and fast batches",
    stats: [
      ["0 bytes", "Uploaded to servers"],
      ["Up to 50", "Images per ZIP batch"],
      ["100% Free", "No sign-up or watermark"],
      ["Commercial OK", "You keep full rights"],
    ],
    cards: [
      {
        title: "Zero server uploads, verifiable locally",
        body: "All decoding and compression run in your browser worker. Check DevTools Network tab or test offline—IDs, contracts, and private photos never leave your device.",
      },
      {
        title: "Hit exact KB limits automatically",
        body: "Type 50 KB, 100 KB, or 200 KB and PicZip searches for the cleanest quality under your ceiling—no guesswork for passport, visa, or job portals.",
      },
      {
        title: "50-image batch with one-click ZIP",
        body: "Drop mixed JPG, PNG, and WebP files at once, apply one shared target or format, and export every compressed result in a single clean ZIP archive.",
      },
      {
        title: "Free forever, safe for commercial work",
        body: "No daily quotas, no account wall, no watermarks, and no cloud retention. Your compressed images remain 100% yours for client, store, or web projects.",
      },
    ],
  },
  zh: {
    eyebrow: "为什么选择 PicZip",
    title: "专为隐私图片、严格 KB 限制与高效批量处理而设计",
    stats: [
      ["0 字节", "图片上传服务器"],
      ["最多 50 张", "单次批量打包 ZIP"],
      ["100% 免费", "免注册、无水印"],
      ["可放心商用", "图片版权完全归你"],
    ],
    cards: [
      {
        title: "绝不上传服务器，支持 F12 验证",
        body: "所有解码与压缩都在本地浏览器 Worker 中完成。打开开发者工具网络面板或断网实测即可确认，证件照、合同和内部截图绝不外传。",
      },
      {
        title: "精准命中 50KB / 100KB / 200KB 上限",
        body: "只需选好目标体积，工具自动二分搜索最清晰档位，考公报名照、签证照片和简历头像一次过审，告别反复试参数。",
      },
      {
        title: "一次最多 50 张，一键导出 ZIP",
        body: "支持混合拖入 JPG、PNG 和 WebP，全批次统一套用压缩参数与导出命名，压缩完成后一键打包下载。",
      },
      {
        title: "无次数限制，输出图片可自由商用",
        body: "无需登录账号，不限每日压缩次数，不加任何水印，也不留存云端副本，个人与商业项目均可安心使用。",
      },
    ],
  },
  es: {
    eyebrow: "Por qué elegir PicZip",
    title: "Pensado para archivos privados, límites exactos y lotes rápidos",
    stats: [
      ["0 bytes", "Subidos al servidor"],
      ["Hasta 50", "Imágenes en un ZIP"],
      ["100% gratis", "Sin registro ni marcas"],
      ["Uso comercial", "Conservas todos los derechos"],
    ],
    cards: [
      {
        title: "Sin subir archivos, verificable en local",
        body: "Todo ocurre dentro de tu navegador. Comprueba la pestaña Red o úsalo sin conexión: DNI, pasaportes y capturas privadas no salen de tu dispositivo.",
      },
      {
        title: "Alcanza límites exactos en KB",
        body: "Elige 50 KB, 100 KB o 200 KB y PicZip busca automáticamente la mejor calidad por debajo del límite para formularios y trámites.",
      },
      {
        title: "Lotes de hasta 50 imágenes en un ZIP",
        body: "Combina JPG, PNG y WebP en una sola cola, aplica una configuración común y descarga todo en un único archivo ZIP.",
      },
      {
        title: "Gratis y apto para uso comercial",
        body: "Sin cuotas diarias, sin cuentas y sin marcas de agua. Todas las imágenes comprimidas siguen siendo 100% tuyas.",
      },
    ],
  },
  "pt-br": {
    eyebrow: "Por que escolher o PicZip",
    title: "Feito para arquivos privados, limites exatos e lotes rápidos",
    stats: [
      ["0 bytes", "Enviados ao servidor"],
      ["Até 50", "Imagens por lote ZIP"],
      ["100% grátis", "Sem cadastro ou marca"],
      ["Uso comercial", "Seus direitos preservados"],
    ],
    cards: [
      {
        title: "Zero upload, comprovável no navegador",
        body: "A compressão roda localmente no seu dispositivo. Documentos, fotos 3x4 e capturas internas nunca são enviados para servidores externos.",
      },
      {
        title: "Atinja metas exatas em KB",
        body: "Escolha 50 KB, 100 KB ou 200 KB e o PicZip encontra automaticamente a melhor qualidade abaixo do limite exigido pelo portal.",
      },
      {
        title: "Até 50 imagens com download em ZIP",
        body: "Misture JPG, PNG e WebP no mesmo lote, aplique uma regra única e baixe todos os arquivos compactados em um só ZIP.",
      },
      {
        title: "Gratuito e liberado para uso comercial",
        body: "Sem limite diário, sem login e sem marca-d’água. Suas imagens otimizadas continuam 100% suas para lojas, clientes ou sites.",
      },
    ],
  },
  ja: {
    eyebrow: "PicZipが選ばれる理由",
    title: "プライバシー保護・厳格なKB制限・一括処理に特化",
    stats: [
      ["0 バイト", "サーバー送信なし"],
      ["最大 50 枚", "まとめてZIP保存"],
      ["完全無料", "登録不要・透かしなし"],
      ["商用利用OK", "権利は100%あなたのまま"],
    ],
    cards: [
      {
        title: "アップロード不要・完全ローカル処理",
        body: "圧縮はすべてブラウザ内のワーカーで完結します。証明写真や社内資料が外部サーバーに送信・保存されることはありません。",
      },
      {
        title: "50KB / 100KB / 200KBを自動で狙い撃ち",
        body: "目標サイズを指定するだけで、上限内に収まる最もきれいな画質を自動探索。申請フォームの容量制限をスムーズに突破できます。",
      },
      {
        title: "最大50枚を一括圧縮＆ZIP出力",
        body: "JPG・PNG・WebPを混在させたまま一括処理でき、完了後は1つのZIPファイルとしてまとめてダウンロード可能です。",
      },
      {
        title: "回数制限なし・商用プロジェクトにも安心",
        body: "アカウント登録や透かしは一切なし。圧縮後の画像はECサイトやクライアント案件など商用用途でも自由に利用できます。",
      },
    ],
  },
};

const icons = [ShieldCheck, SlidersHorizontal, Archive, BadgeCheck];

export function HomeValueProps({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="home-value-props" aria-labelledby="value-props-heading">
      <div className="value-props-header">
        <span className="home-section-eyebrow">{t.eyebrow}</span>
        <h2 id="value-props-heading">{t.title}</h2>
      </div>

      <dl className="value-stats">
        {t.stats.map(([metric, label]) => (
          <div key={metric} className="value-stat">
            <dt>{label}</dt>
            <dd>{metric}</dd>
          </div>
        ))}
      </dl>

      <div className="value-cards">
        {t.cards.map((card, index) => {
          const Icon = icons[index];
          return (
            <article key={card.title} className="value-card">
              <span className="value-card-icon" aria-hidden="true">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
