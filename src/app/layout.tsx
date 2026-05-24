import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Universal Love Engine · The Nature of Compassion, Universal Love, Empathy, Connection & Civilizational Harmony";
const TITLE_ZH = "普世之爱引擎 · 关于慈悲、博爱、共情、连接与文明和谐的本质";
const DESC =
  "A civilisation-scale, bilingual exploration of love, compassion, empathy, trust and cooperation — reading love not merely as emotion but as alignment and resonance between conscious beings: a coordination technology that lets large systems of minds cooperate, find meaning, and flourish.";

export const metadata: Metadata = {
  metadataBase: new URL("https://universal-love-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "love", "universal love", "compassion", "empathy", "altruism", "kindness",
    "trust", "cooperation", "emotional resonance", "attachment", "oxytocin",
    "mirror neurons", "emotional intelligence", "collective consciousness",
    "human connection", "moral circle", "moral expansion", "agape", "ren",
    "benevolence", "Buddhist compassion", "karuna", "metta", "Christian love",
    "Stoic cosmopolitanism", "humanitarianism", "sacrifice", "forgiveness",
    "loneliness", "parasocial", "AI companionship", "synthetic empathy",
    "AI empathy", "planetary cooperation", "civilization ethics", "coordination",
    "爱", "博爱", "慈悲", "共情", "同理心", "利他", "善意", "信任", "合作",
    "情感共鸣", "依恋", "催产素", "镜像神经元", "情商", "集体意识", "道德圈",
    "仁", "agape", "慈", "悲", "斯多葛", "人道主义", "牺牲", "宽恕", "孤独",
    "拟社会关系", "AI 陪伴", "合成共情", "行星合作", "文明伦理", "协调",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Universal Love Engine · 普世之爱引擎 — the nature of compassion, universal love, empathy, connection & civilizational harmony",
      },
    ],
    title: TITLE_EN,
    description:
      "Love may not be merely emotion. It may be civilisation's deepest coordination technology — the synchronisation between conscious beings that reduces conflict, widens the moral circle, and lets billions of minds cooperate. A bilingual atlas of compassion, empathy and connection.",
    url: "https://universal-love-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description:
      "Compassion, empathy, trust, cooperation, AI empathy and planetary harmony — one bilingual model of love as the coordination technology that holds conscious systems together.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0d0710" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://universal-love-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-bone-100 antialiased">
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
