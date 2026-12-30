"use client";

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
    <section className="relative w-full" style={{ overflow: "clip" }}>
      <style jsx>{`
        .hero-content {
          animation: hero-reveal linear;
          animation-timeline: view();
          animation-range: entry 0% cover 30%;
        }
        .hero-headline {
          animation: hero-headline-reveal linear;
          animation-timeline: view();
          animation-range: entry 10% cover 40%;
        }
        .hero-description {
          animation: hero-desc-reveal linear;
          animation-timeline: view();
          animation-range: entry 20% cover 50%;
        }
        .hero-ctas {
          animation: hero-ctas-reveal linear;
          animation-timeline: view();
          animation-range: entry 30% cover 60%;
        }
        .hero-social {
          animation: hero-social-reveal linear;
          animation-timeline: view();
          animation-range: entry 40% cover 70%;
        }
        .hero-portrait {
          animation: hero-portrait-parallax linear;
          animation-timeline: view();
          animation-range: entry 0% cover 100%;
        }
        @keyframes hero-reveal {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-headline-reveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-desc-reveal {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-ctas-reveal {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-social-reveal {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-portrait-parallax {
          from { transform: translateY(-60px) scale(1.05); }
          to { transform: translateY(60px) scale(0.95); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-content,
          .hero-headline,
          .hero-description,
          .hero-ctas,
          .hero-social,
          .hero-portrait {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4 hero-content">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              Hey
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              , I&rsquo;m Samuel Extehines Heydemans
            </p>

            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-foreground/50">
              Co-founder, The House Works
            </p>

            <h1 className="text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[2.5rem] lg:text-[3.65rem] hero-headline">
              <span className="block">Creative Technologist</span>
              <span className="block">&amp; Video Editor</span>
            </h1>

            <p className="max-w-[34ch] text-[22px] leading-[1.4] tracking-tight text-foreground/65 hero-description">
              I&rsquo;m Samuel, a co-founder, video editor, and technical builder working
              across creative production, web products, and self-hosted systems.
            </p>

            <HeroCtas className="hero-ctas" />
            <HeroSocialLinks className="hero-social" />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <div className="relative aspect-square w-full md:max-w-105 overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] hero-portrait">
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
