import type { Metadata } from "next";

export const siteConfig = {
  name: "StudyMind",
  description:
    "AI-powered study assistant that helps students plan study sessions, understand complex topics, and manage their time better. Personalized learning plans, AI explanations, and progress tracking.",
  url: "https://studymind.ai",
  ogImage: "/og-image.png",
  links: {
    twitter: "https://twitter.com/studymind",
    github: "https://github.com/studymind",
  },
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AI learning",
    "study assistant",
    "personalized learning",
    "education technology",
    "study planner",
    "AI tutor",
    "learning analytics",
  ],
  authors: [
    {
      name: "StudyMind Team",
    },
  ],
  creator: "StudyMind",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@studymind",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};
