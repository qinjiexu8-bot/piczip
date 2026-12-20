import legacyDescriptions from "@/lib/guides/legacy-descriptions.json";
import chineseGuides from "@/lib/guides/translations/zh.json";
import { passportSpecSlugs } from "@/lib/passport-photo/specs";
import { stripLocale } from "@/lib/i18n/routes";

/**
 * Real per-route content dates, used as `<lastmod>` in the sitemap.
 *
 * Why this file exists: the sitemap previously used `new Date()`, so every build
 * told search engines that all routes had just changed. That is never true, and
 * a `<lastmod>` that always says "now" is a signal crawlers learn to ignore.
 *
 * Rule: only routes with a verifiable date get a `<lastmod>`; everything else
 * omits the field (which is valid and means "unknown"). When you revise a guide,
 * update its editorial modification date here and in Article data. Keep the
 * original verification date when only translating or editing descriptions.
 */
// Crop/watermark: Git 29fd731 / 6fb93fa; the five October 29 guides: e042e9d.
export const newGuideDates = {
  "/guides/convert-heic-photos-to-jpg": { published: "2026-10-29", modified: "2026-10-29" },
  "/guides/combine-images-into-pdf": { published: "2026-10-29", modified: "2026-10-29" },
  "/guides/automate-image-batch-workflow": { published: "2026-10-29", modified: "2026-10-29" },
  "/guides/add-image-padding-and-expand-canvas": { published: "2026-10-29", modified: "2026-10-29" },
  "/guides/pixelate-and-redact-images": { published: "2026-10-29", modified: "2026-10-29" },
  "/guides/crop-rotate-flip-images": { published: "2026-10-23", modified: "2026-10-23" },
  "/guides/batch-watermark-and-rename-images": { published: "2026-10-23", modified: "2026-10-23" },
} as const;

export const guideLastModified: Record<string, string> = {
  ...Object.fromEntries(Object.entries(newGuideDates).map(([path, dates]) => [path, dates.modified])),
  "/guides/resize-images-by-pixels-or-percentage": "2026-12-02",
  "/guides/convert-jpg-png-webp": "2026-10-22",
  "/guides/stitch-images-horizontally-vertically": "2026-10-22",
  "/guides/compress-image-to-100kb-without-uploading": "2026-12-02",
  "/guides/compress-image-to-200kb-for-online-forms": "2026-07-30",
  "/guides/reduce-image-size-for-email-attachments": "2026-07-30",
  "/guides/jpg-vs-png-vs-webp-file-size": "2026-07-30",
  "/guides/compress-screenshot-without-blurry-text": "2026-07-30",
  "/guides/reduce-image-size-without-changing-dimensions": "2026-07-31",
  "/guides/why-compressed-image-is-still-too-large": "2026-07-31",
  "/guides/compress-png-without-losing-transparency": "2026-08-01",
  "/guides/reduce-png-size-for-email-signature": "2026-12-02",
  "/guides/compress-passport-photo-to-50kb": "2026-12-13",
  "/guides/compress-images-for-shopify-and-ecommerce": "2026-12-13",
};

/**
 * The `/guide` hub lists every guide, so its rendered content genuinely changes
 * whenever a guide is added or updated. Derive it instead of hard-coding, so it
 * cannot drift.
 */
export const latestGuideDate = Object.values(guideLastModified).reduce(
  (latest, date) => (date > latest ? date : latest),
  "",
);

// Tool pages and their processing handoffs changed in e042e9d on 2026-10-29.
// Compression landing pages deduplicated and 50KB preset added on 2026-12-02.
const toolLastModified: Record<string, string> = {
  ...Object.fromEntries([
    "/", "/resize-image", "/convert-image", "/crop-image", "/stitch-images",
    "/watermark-image", "/pad-image", "/mosaic-image", "/heic-to-jpg",
    "/batch-workflow", "/images-to-pdf", "/tools",
  ].map(path => [path, "2026-10-29"])),
  ...Object.fromEntries([
    "/compress-jpg", "/compress-png", "/compress-webp",
    "/compress-image-to-50kb", "/compress-image-to-100kb", "/compress-image-to-200kb",
    "/compress-image-without-upload", "/local-image-compressor", "/batch-image-compressor",
  ].map(path => [path, "2026-12-02"])),
  ...Object.fromEntries([
    "/privacy", "/terms", "/contact",
  ].map(path => [path, "2026-12-13"])),
  ...Object.fromEntries([
    "/passport-photo",
    ...passportSpecSlugs.map(slug => `/passport-photo/${slug}`),
  ].map(path => [path, "2026-12-20"])),
};

/** Returns the `<lastmod>` for a route, or `undefined` when no real date exists. */
export function lastModifiedFor(route: string): Date | undefined {
  const normalized = stripLocale(route);
  const chinesePublication = route.startsWith("/zh/guides/") && normalized.slice(8) in chineseGuides ? "2026-10-29" : undefined;
  const descriptionRevision = route in legacyDescriptions ? "2026-10-29" : undefined;
  const date = chinesePublication ?? descriptionRevision ?? toolLastModified[normalized] ?? guideLastModified[normalized] ?? (normalized === "/guide" ? latestGuideDate : undefined);

  return date ? new Date(`${date}T00:00:00Z`) : undefined;
}
