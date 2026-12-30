import { Nav } from "@/components/layout/nav";
import { PageBackdrop } from "@/components/layout/page-backdrop";
import { Providers } from "@/components/layout/providers";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { baseMetadata, siteConfig, THE_HOUSE_WORKS_URL } from "@/lib/metadata";
import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import "glisse/styles.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>): ReactNode {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: "Samuel Extehines Heydemans",
    alternateName: [
      "Samuel Heydemans",
      "Samuel E. Heydemans",
      "Samuel E Heydemans",
      "Samuel Extehines",
      "Samuel Extehines H",
      "samwhine",
      "Samuel Video Editor",
      "Samuel Editor",
      "Samuel Creative Technologist",
      "Samuel Cofounder The House Works",
      "Samuel Mercubuana",
      "Samuel Mercu Buana",
    ],
    url: siteConfig.url,
    jobTitle: "Co-founder, The House Works | Creative Technologist & Video Editor",
    description: siteConfig.description,
    image: `${siteConfig.url}/samuel-extehines-heydemans-portrait.png`,
    worksFor: {
      "@type": "Organization",
      name: "The House Works",
      url: THE_HOUSE_WORKS_URL,
      description: "Independent creative production business for video editing, animation, and creative direction",
    },
    affiliation: [
      {
        "@type": "Organization",
        name: "Legacy ID",
        description: "Music industry creative staff, video editor, YouTube channel manager, self-hosted server administrator",
        url: "https://legacyid.id",
      },
      {
        "@type": "Organization",
        name: "GMS Kelapa Gading",
        description: "Music Director & Worship Volunteer",
      },
      {
        "@type": "Organization",
        name: "Universitas Mercu Buana",
        description: "Informatics Engineering Student",
      },
    ],
    knowsAbout: [
      "Video Editing",
      "Short-form Video Editing (Reels, TikTok, YouTube Shorts)",
      "Motion Graphics",
      "Creative Direction",
      "After Effects",
      "Premiere Pro",
      "CapCut",
      "DaVinci Resolve",
      "2D Animation",
      "Creative Technologist",
      "Web Development",
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Self-hosted Infrastructure",
      "Cloudflare Tunnel",
      "Docker",
      "Linux Server Administration",
      "Music Production",
      "Ableton Live",
      "MIDI Remote Scripts",
      "Music Director",
      "Worship Leading",
    ],
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "GitHub username",
        value: "samwhine",
        url: "https://github.com/samwhine",
      },
      {
        "@type": "PropertyValue",
        propertyID: "LinkedIn",
        value: "samuel-extehines-heydemans",
        url: "https://www.linkedin.com/in/samuel-extehines-heydemans/",
      },
      {
        "@type": "PropertyValue",
        propertyID: "Behance",
        value: "samuelheydemans",
        url: "https://www.behance.net/samuelheydemans",
      },
    ],
    sameAs: [
      "https://www.behance.net/samuelheydemans",
      "https://www.linkedin.com/in/samuel-extehines-heydemans/",
      "https://www.instagram.com/samuelheydemans",
      "https://github.com/samwhine",
      "https://lynk.id/samuelextehinesheydemans",
      "https://thehouseworks.vercel.app/",
    ],
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.siteName,
    alternateName: [
      "Samuel Heydemans",
      "Samuel E. Heydemans",
      "Samuel Extehines Heydemans",
      "samwhine",
      "samuelheydemans.my.id",
      "Samuel Video Editor Portfolio",
      "Samuel Creative Technologist",
    ],
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: "Samuel Extehines Heydemans",
      url: siteConfig.url,
      memberOf: {
        "@type": "Organization",
        name: "The House Works",
        url: THE_HOUSE_WORKS_URL,
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/projects?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Providers>
          <div className="site-frame site-frame--top" aria-hidden="true" />
          <div className="site-frame site-frame--left" aria-hidden="true" />
          <div className="site-frame site-frame--right" aria-hidden="true" />
          <svg className="site-corner site-corner--top-left" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor"/>
          </svg>
          <svg className="site-corner site-corner--top-right" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor"/>
          </svg>
          <SkipToContent />
          <PageBackdrop />
          <Nav />
          {children}
        </Providers>
      </body>
    </html>
  );
}
