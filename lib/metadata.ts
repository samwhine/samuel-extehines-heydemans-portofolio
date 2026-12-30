import type { Metadata } from "next";

export const siteConfig = {
  siteName: "Samuel Extehines Heydemans",
  name: "Samuel Extehines Heydemans — Co-founder, The House Works | Creative Technologist & Video Editor",
  description:
    "Samuel Extehines Heydemans (Samuel Heydemans, Samuel E. Heydemans) is a co-founder of The House Works, creative technologist, and video editor. Expert in short-form video editing (Reels, TikTok, Shorts), motion graphics, creative direction, and self-hosted infrastructure. Based in Jakarta, Indonesia.",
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
    // Name variations for search
    "Samuel Extehines Heydemans",
    "Samuel Heydemans",
    "Samuel E Heydemans",
    "Samuel E. Heydemans",
    "Samuel Extehines",
    "Samuel Extehines H",
    "samwhine",
    "Samuel Extehines Heydemans GitHub",
    "Samuel Extehines Heydemans LinkedIn",
    "Samuel Extehines Heydemans Behance",
    "Samuel Extehines Heydemans Instagram",
    
    // Role-based searches
    "Samuel video editor",
    "Samuel editor",
    "Samuel video editor Jakarta",
    "Samuel creative technologist",
    "Samuel cofounder The House Works",
    "Samuel co-founder",
    "Samuel The House Works",
    "Samuel Mercubuana",
    "Samuel Mercu Buana",
    "Samuel Universitas Mercu Buana",
    "Samuel viral editor",
    "Samuel viral video editor",
    "Samuel short form editor",
    "Samuel Reels editor",
    "Samuel TikTok editor",
    "Samuel YouTube Shorts editor",
    "Samuel Instagram Reels editor",
    
    // Professional searches
    "video editor portfolio Jakarta",
    "creative technologist portfolio",
    "short form video editor Indonesia",
    "motion graphics editor Jakarta",
    "video editing portfolio",
    "Reels editor for hire",
    "TikTok video editor",
    "YouTube Shorts editor",
    "video editing services Jakarta",
    "creative staff Legacy ID",
    "music director GMS Kelapa Gading",
    "self-hosted infrastructure engineer",
    "Cloudflare Tunnel setup",
    "WELL Downloader",
    "WELL Ecosystem",
    
    // Industry terms
    "video editor",
    "short form video editor",
    "creative technologist",
    "motion graphics",
    "video editing portfolio",
    "Reels editor",
    "TikTok editor",
    "YouTube Shorts editor",
    "youtube channel manager",
    "music arranger",
    "creative staff Jakarta",
    "Legacy ID",
    "The House Works",
    "The House Works founder",
    "Creative Technologist Jakarta",
    "self-hosted infrastructure",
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
