import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { HeroSocialLinks } from "./hero-social-links";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { PortraitMorph } from "./portrait-morph";

// Only one portrait is available for now, so both slots point to the same
// image — swap PORTRAIT_HOVER_SRC for a second photo later to get the
// full morph effect on hover.
const PORTRAIT_SRC = "/samuel-extehines-heydemans-portrait.png";
const PORTRAIT_HOVER_SRC = "/samuel-extehines-heydemans-portrait-hover.png";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-48 pb-32 sm:px-10 sm:pt-64 sm:pb-40">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          <FadeIn className="flex flex-col gap-5">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              Hey
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              , I&rsquo;m Samuel Extehines Heydemans
            </p>

            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-foreground/50">
              Creative Technologist &amp; Video Editor
            </p>

            <h1 className="font-serif text-[3rem] font-medium leading-[1.02] tracking-tight text-foreground md:text-[3.25rem] lg:text-[4rem]">
              <span className="block">Creative Technologist</span>
              <span className="block">&amp; Video Editor</span>
            </h1>

            <p className="max-w-[34ch] text-[20px] leading-[1.5] tracking-tight text-foreground/65">
              Samuel Extehines Heydemans (Samuel Heydemans / Samuel E Heydemans) is a co-founder,
              video editor, and technical builder working across creative production,
              web products, and self-hosted systems.
            </p>

            <HeroCtas />
            <HeroSocialLinks />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <div className="glass-panel relative aspect-square w-full md:max-w-105 overflow-hidden rounded-[2rem] p-1.5">
              <div className="relative h-full w-full overflow-hidden rounded-[1.8rem]">
                <PortraitMorph
                  srcA={PORTRAIT_SRC}
                  srcB={PORTRAIT_HOVER_SRC}
                  alt="Samuel Extehines Heydemans"
                />
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
