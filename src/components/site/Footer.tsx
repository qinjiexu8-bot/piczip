"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isChinesePath, localizedHref } from "@/lib/i18n/routes";

export function Footer() {
  const pathname = usePathname();
  const isChinese = isChinesePath(pathname);
  const footerLinks = [
    [isChinese ? "指南" : "Guide", localizedHref(pathname, "/guide")],
    ["FAQ", localizedHref(pathname, "/faq")],
    [isChinese ? "关于" : "About", localizedHref(pathname, "/about")],
    [isChinese ? "隐私" : "Privacy", localizedHref(pathname, "/privacy")],
    [isChinese ? "条款" : "Terms", localizedHref(pathname, "/terms")],
  ];

  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col gap-4 border-t border-[var(--line)] px-5 py-6 text-[11px] text-[#788373] sm:px-8 md:flex-row md:items-center md:justify-between">
      <p>
        {isChinese
          ? "PicZip 在浏览器本地完成图片压缩。"
          : "PicZip runs image compression locally in your browser."}
      </p>
      <nav className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
        {footerLinks.map(([label, href]) => (
          // Footer links are the bottom of the page and rarely the next click, so
          // speculative prefetching here only adds edge requests (Vercel counts
          // prefetches as requests, cached or not). Header navigation keeps its
          // default prefetch because it drives the actual next navigation.
          <Link key={href} href={href} prefetch={false} className="hover:text-foreground">
            {label}
          </Link>
        ))}
        <a href="mailto:support@piczip.app" className="hover:text-foreground">
          {isChinese ? "联系我们" : "Contact"}
        </a>
      </nav>
    </footer>
  );
}
