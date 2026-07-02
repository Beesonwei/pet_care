import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "宠物洗护预约 | 澄澈宠物护理",
  description:
    "澄澈宠物护理提供猫犬友好的宠物洗护预约、皮毛评估、温和清洁、吹干梳理和洗后护理反馈。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
