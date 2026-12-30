import { AboutPreview } from "@/components/about/about-preview";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { EditBreakdownTeaser } from "@/components/showcase/edit-breakdown-teaser";
import { Projects } from "@/components/projects/projects";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Samuel Extehines Heydemans | Creative Technologist & Video Editor",
  description:
    "Samuel Extehines Heydemans (Samuel Heydemans / Samuel E Heydemans) — Creative Technologist and Video Editor based in Jakarta. Co-founder of The House Works, Creative Staff at Legacy ID, Music Director at GMS Kelapa Gading. Short-form video editing, 2D animation, and self-hosted infrastructure.",
  path: "/",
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
