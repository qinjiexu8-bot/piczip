import { PassportPhotoHubPage } from "@/components/passport-photo/PassportPhotoHubPage";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "免费签证、护照与考试证件照制作 - 本地合规检测不上传",
  description:
    "免费在浏览器本地制作美国/申根/英国/日本/加拿大/中国签证照及考公/一寸/二寸/PAN/SSC 考试照，写入 300 DPI 头、精准控 KB，一键导出电子版与 4×6 打印拼版。",
  path: "/zh/passport-photo",
});

export default function Page() {
  return <PassportPhotoHubPage locale="zh" />;
}
