import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

const copy = {
  zh: ["让创意，继续生长", "把产品放进好画面", "用 AI 探索产品配图与视觉灵感。", "让想象成为画面", "GPT Image、Nano Banana、FLUX，一个工作台。", "去 Pizyn 创作"],
  en: ["Make room for imagination", "Give your product a scene", "Explore product imagery and visual ideas with AI.", "Turn ideas into images", "GPT Image, Nano Banana and FLUX. One studio.", "Create with Pizyn"],
  es: ["Dale espacio a la imaginación", "Una escena para tu producto", "Explora imágenes de producto e ideas visuales con IA.", "De ideas a imágenes", "GPT Image, Nano Banana y FLUX. Un solo estudio.", "Crear con Pizyn"],
  "pt-br": ["Espaço para imaginar", "Um cenário para seu produto", "Explore imagens de produtos e ideias visuais com IA.", "Transforme ideias em imagens", "GPT Image, Nano Banana e FLUX. Um só estúdio.", "Criar com Pizyn"],
  ja: ["想像の、その先へ", "商品に、新しい世界を", "AI で商品ビジュアルや表現のアイデアを探そう。", "アイデアを一枚に", "GPT Image、Nano Banana、FLUX を一つのスタジオで。", "Pizyn で作成"],
};
export function PizynAdLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  const t = copy[locale];
  return <div className="pizyn-ad-layout">{children}<aside className="pizyn-ad-rail" aria-label="Pizyn">
    <div className="pizyn-ad-stack"><p className="pizyn-ad-heading">{t[0]}</p>
      {["product", "imagination"].map((kind, index) => <a className={`pizyn-image-ad pizyn-image-ad-${kind}`} key={kind} href="https://pizyn.com" target="_blank" rel="sponsored noopener noreferrer">
        <div className="pizyn-ad-art"><Image src={`/ads/pizyn-${kind}.webp`} alt="" width={640} height={640} sizes="(min-width: 1440px) 220px, (min-width: 640px) 320px, 100vw" /><span>Pizyn</span></div>
        <div className="pizyn-ad-copy"><h2>{t[index * 2 + 1]}</h2><p>{t[index * 2 + 2]}</p><span className="pizyn-ad-link">{t[5]}<ArrowUpRight size={14} aria-hidden="true" /></span></div>
      </a>)}
    </div>
  </aside></div>;
}
