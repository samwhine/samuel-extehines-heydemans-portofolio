import type { Metadata } from "next";

export const siteConfig = {
  siteName: "Samuel Extehines Heydemans",
  name: "Samuel Extehines Heydemans — Creative Technologist & Video Editor",
  description:
    "Samuel Extehines Heydemans (Samuel Heydemans / Samuel E Heydemans) is a Creative Technologist and Video Editor based in Jakarta. Co-founder of The House Works, Creative Staff at Legacy ID, and Music Director at GMS Kelapa Gading. Specializing in short-form video editing, 2D animation, and self-hosted infrastructure.",
  url: "https://samuelheydemans.my.id",
  ogImage: "/og-image.png",
  creator: "@samuelheydemans",
  authors: [
    {
      name: "Samuel Extehines Heydemans",
      url: "https://samuelheydemans.my.id",
    },
  ],
  keywords: [
    "Samuel Extehines Heydemans",
    "Samuel Heydemans",
    "Samuel E Heydemans",
    "Samuel video editor",
    "Samuel the house",
    "Samuel mercubuana",
    "Samuel viral",
    "Samuel short form editing",
    "Samuel Extehines Heydemans The House Works",
    "Samuel Extehines Heydemans GitHub",
    "samwhine",
    "video editor",
    "video editor Jakarta",
    "Creative Technologist Jakarta",
    "short form video editor",
    "short-form video editing",
    "Reels editor",
    "TikTok editor",
    "YouTube Shorts editor",
    "youtube channel manager",
    "video editing portfolio",
    "music arranger",
    "creative staff Jakarta",
    "Legacy ID",
    "The House Works",
    "The House Works founder",
    "Creative Technologist",
    "self-hosted infrastructure",
    "WELL Ecosystem",
    "WELL Downloader",
    "Ableton MIDI Remote Script",
  ],
} as const;

export const THE_HOUSE_WORKS_URL = "https://thehouseworks.vercel.app/";

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | Samuel Extehines Heydemans`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  publisher: siteConfig.name,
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
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.siteName,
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
    creator: siteConfig.creator,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;

  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      siteName: siteConfig.siteName,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title ?? siteConfig.name,
        },
      ],
    },
    twitter: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      images: [ogImage],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
