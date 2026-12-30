import { DigitalProducts } from "@/components/products/digital-products";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Shop — Samuel Extehines Heydemans | CapCut Text Animation Packs for Video Editors",
  description: "Shop Samuel Extehines Heydemans' (Samuel Heydemans, Samuel E. Heydemans) ready-to-use CapCut text animation packs for sharper hooks, cleaner pacing, and more expressive short-form edits. Premium Text Animation Pack Vol. 1 (20+ presets) and Basic Text Animation Pack Vol. 1 (17 presets). For Reels, TikTok, YouTube Shorts editors. Available on Lynk.id.",
  path: "/shop",
  image: "/og-image.png",
});

export default function ShopPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col gap-20 pb-20 sm:gap-28 sm:pb-28">
      <section className="mx-auto w-full max-w-275 px-6 pt-44 sm:px-10 sm:pt-56">
        <FadeIn className="flex flex-col gap-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground/45">
            Samuel&apos;s shop
          </p>
          <h1 className="max-w-[14ch] font-serif text-[3rem] font-medium leading-[1.02] tracking-tight text-foreground md:text-[4rem]">
            Tools for better motion.
          </h1>
          <p className="max-w-[48ch] text-[19px] leading-[1.5] tracking-tight text-foreground/65 sm:text-[21px]">
            Ready-to-use digital products for editors who want more rhythm, clarity, and personality in every cut.
          </p>
        </FadeIn>
      </section>

      <DigitalProducts />

      <section className="mx-auto w-full max-w-275 px-6 sm:px-10">
        <FadeIn>
          <div className="flex flex-col gap-4 rounded-3xl p-6 sm:p-8" style={{
            backgroundColor: "var(--color-lg-background)",
            border: "1px solid var(--color-lg-border)",
            backdropFilter: "var(--blur-lg)",
            boxShadow: "var(--shadow-lg-lg)",
          }}>
            <p className="text-sm font-medium text-foreground">More products live on Lynk.id</p>
            <p className="max-w-[52ch] text-sm leading-relaxed text-foreground/60">
              Browse the current collection and product updates through Samuel&apos;s Lynk.id storefront.
            </p>
            <a
              href="https://lynk.id/samuelextehinesheydemans"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group inline-flex self-start cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-opacity"
              style={{
                backgroundColor: "var(--color-lg-background)",
                border: "1px solid var(--color-lg-border)",
                color: "var(--color-lg-foreground)",
                backdropFilter: "var(--blur-lg)",
                boxShadow: "var(--shadow-lg-sm)",
              }}>
              Open Lynk.id shop <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
