import { AboutPreview } from "@/components/about/about-preview";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { EditBreakdownTeaser } from "@/components/showcase/edit-breakdown-teaser";
import { Projects } from "@/components/projects/projects";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Samuel Extehines Heydemans — Co-founder, The House Works | Creative Technologist & Video Editor",
  description: "Samuel Extehines Heydemans (Samuel Heydemans, Samuel E. Heydemans) is a co-founder of The House Works, creative technologist, and video editor. Expert in short-form video editing (Reels, TikTok, Shorts), motion graphics, creative direction, and self-hosted infrastructure. Based in Jakarta, Indonesia.",
  path: "/",
  image: "/og-image.png",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col gap-20 sm:gap-28">
      <Hero />
      <AboutPreview />
      <Projects withHeadline />
      <EditBreakdownTeaser />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
