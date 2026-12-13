import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found | PicZip",
  description: "The requested page could not be found on PicZip.",
};

export default function NotFound() {
  return (
    <div className="grain flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center">
      <div className="w-full max-w-lg rounded-2xl border border-[#dae5dc] bg-white p-8 shadow-[0_14px_36px_rgba(23,60,54,0.07)] sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#087f6b]">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#133a32]">Page not found</h1>
        <p className="mt-3 text-sm leading-7 text-[#546861]">
          The page you are looking for may have moved or does not exist. Jump back to the free
          local image compressor or pick a quick preset below.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="primary-button">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to PicZip Home
          </Link>
          <Link href="/tools" className="secondary-button">
            Browse all tools
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-7 border-t border-[#e8efe9] pt-5">
          <div className="task-links justify-center">
            <Link href="/compress-image-to-50kb">Compress to 50KB</Link>
            <Link href="/compress-image-to-100kb">Compress to 100KB</Link>
            <Link href="/batch-image-compressor">Batch ZIP</Link>
            <Link href="/zh">简体中文首页</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
