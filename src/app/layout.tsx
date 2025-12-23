import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "本立之夜 - 化学系2026迎新年晚会",
  description: "浙江大学化学系2026迎新年晚会舞台背景系统",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 字节源镜像 */}
        <link rel="preconnect" href="https://fonts.bytedance.com" crossOrigin="anonymous" />
        {/* 备用：Google Fonts 中国镜像 */}
        <link rel="preconnect" href="https://fonts.googleapis.cn" crossOrigin="anonymous" />
        
        {/* 花体字 - 标题用 (越夸张越好) */}
        {/* 舞蹈体 - 非常飘逸 */}
        <link href="https://fonts.googleapis.cn/css2?family=Liu+Jian+Mao+Cao&display=swap" rel="stylesheet" />
        {/* 芝麻行 - 行书风格 */}
        <link href="https://fonts.googleapis.cn/css2?family=Zhi+Mang+Xing&display=swap" rel="stylesheet" />
        {/* 龙藏体 - 古风飘逸 */}
        <link href="https://fonts.googleapis.cn/css2?family=Long+Cang&display=swap" rel="stylesheet" />
        {/* 马善政毛笔楷书 */}
        <link href="https://fonts.googleapis.cn/css2?family=Ma+Shan+Zheng&display=swap" rel="stylesheet" />
        {/* 站酷小薇 - 优雅书法 */}
        <link href="https://fonts.googleapis.cn/css2?family=ZCOOL+XiaoWei&display=swap" rel="stylesheet" />
        
        {/* 正文字体 - 严肃板正大气 */}
        {/* 思源宋体 - 正式大气 */}
        <link href="https://fonts.googleapis.cn/css2?family=Noto+Serif+SC:wght@400;500;600;700&display=swap" rel="stylesheet" />
        {/* 思源黑体 - 备用 */}
        <link href="https://fonts.googleapis.cn/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
