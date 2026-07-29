import type { Metadata } from "next";

export const siteConfig = {
  name: "Doba Foods",
  description:
    "Doba Foods is a trusted producer of premium idli and dosa batter, delivering fresh, hygienic, and convenient batter for homes, restaurants, and food businesses.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://dobafoods.com",
  creator: "Doba Foods",
  keywords: [
    "idli dosa batter",
    "idly dosa batter",
    "dosa batter",
    "idli batter",
    "Doba Foods",
    "doba foods",
    "fresh batter",
    "restaurant batter",
    "homemade batter",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: `${siteConfig.name} | Premium Idli & Dosa Batter`,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: siteConfig.url,
  },
  creator: siteConfig.creator,
  publisher: siteConfig.creator,
  authors: [{ name: siteConfig.creator, url: siteConfig.url }],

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

  openGraph: {
    title: `${siteConfig.name} | Premium Idli & Dosa Batter`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/img/doba_logo.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} logo`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Premium Idli & Dosa Batter`,
    description: siteConfig.description,
    images: ["/img/doba_logo.png"],
  },

  icons: {
    icon: "/img/doba_logo.png",
    shortcut: "/img/doba_logo.png",
    apple: "/img/doba_logo.png",
  },
};
