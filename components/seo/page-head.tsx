"use client";

import Head from "next/head";

interface PageHeadProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function PageHead({
  title,
  description,
  image = "/og-image.png",
  url,
}: PageHeadProps) {
  const fullTitle = title
    ? `${title} | StudyMind`
    : "StudyMind - AI-Powered Learning Assistant";
  const fullDescription =
    description ||
    "AI-powered study assistant that helps students plan study sessions, understand complex topics, and manage their time better.";

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={image} />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}

