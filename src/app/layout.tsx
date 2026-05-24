import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "YouTube ABループツール | 無料で簡単区間再生",
  description: "YouTube動画をABループ再生できる無料ツール。ギター練習、語学学習、ダンスレッスンに最適。スマホ対応で操作簡単。",
  keywords: ["YouTube ABループ", "区間再生", "ギター練習", "語学学習", "動画リピート", "スマホ"],
  authors: [{ name: "YouTube ABループツール" }],
  creator: "YouTube ABループツール",
  publisher: "YouTube ABループツール",

  openGraph: {
    title: "YouTube ABループツール | 無料で簡単区間再生",
    description: "YouTube動画をABループ再生できる無料ツール。ギター練習、語学学習に最適。",
    url: "https://your-domain.com",
    siteName: "YouTube ABループツール",
    locale: "ja_JP",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "YouTube ABループツール | 無料で簡単区間再生",
    description: "YouTube動画をABループ再生できる無料ツール。ギター練習、語学学習に最適。",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://your-domain.com",
  },

  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={inter.className}>
      <head>
        {/* 構造化データ（JSON-LD） */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "YouTube ABループツール",
              description: "YouTube動画のABループ再生を可能にするWebアプリケーション",
              url: "https://your-domain.com",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Any",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "JPY",
              },
              featureList: [
                "ABループ再生",
                "再生速度調整",
                "ループ回数設定",
                "プリセット保存",
              ],
              browserRequirements: "JavaScriptを有効にする必要があります",
              softwareVersion: "1.0.0",
              author: {
                "@type": "Organization",
                name: "YouTube ABループツール",
              },
            }),
          }}
        />

        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
