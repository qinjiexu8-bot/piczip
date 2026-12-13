import { Lock, Sparkles, Zap } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

type ToolIntroProps = {
  title: string;
  description: string;
  locale?: Locale;
  showTrustPills?: boolean;
};

const trustCopy: Record<Locale, [string, string, string]> = {
  en: ["100% Local · No Upload", "Up to 50 Files · ZIP", "Free · No Sign-up"],
  zh: ["100% 本地处理 · 不上传", "单次最多 50 张 · ZIP", "免费 · 无需注册"],
  es: ["100% local · Sin subir", "Hasta 50 archivos · ZIP", "Gratis · Sin registro"],
  "pt-br": ["100% local · Sem upload", "Até 50 arquivos · ZIP", "Grátis · Sem cadastro"],
  ja: ["100%ローカル · 送信なし", "最大50枚一括 · ZIP", "無料 · 登録不要"],
};

export function ToolIntro({
  title,
  description,
  locale = "en",
  showTrustPills = false,
}: ToolIntroProps) {
  const pills = trustCopy[locale];
  return (
    <section className={`tool-intro ${showTrustPills ? "tool-intro-hero" : ""}`}>
      <div className="tool-intro-copy">
        {showTrustPills ? (
          <ul className="trust-pills" aria-label="Highlights">
            <li><Lock size={13} aria-hidden="true" /><span>{pills[0]}</span></li>
            <li><Zap size={13} aria-hidden="true" /><span>{pills[1]}</span></li>
            <li><Sparkles size={13} aria-hidden="true" /><span>{pills[2]}</span></li>
          </ul>
        ) : null}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
