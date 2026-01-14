import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "个人记账",
  description: "简单的个人记账应用"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
