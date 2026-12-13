import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PicZip — Free Local Image Compressor",
    short_name: "PicZip",
    description:
      "Compress JPG, PNG, and WebP images locally in your browser without uploading. Exact KB targets and batch ZIP export.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f8f4",
    theme_color: "#087f6b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48 32x32 16x16",
        type: "image/x-icon",
      },
    ],
  };
}
