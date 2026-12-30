import Link from "next/link";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

export function AboutPreview(): ReactNode {
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        <FadeIn>
          <div className="glass-panel rounded-[1.8rem] p-8 sm:p-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="max-w-[50ch] text-[17px] leading-[1.6] tracking-tight text-foreground/80 sm:text-[18px]">
                Samuel Extehines Heydemans (Samuel Heydemans / Samuel E Heydemans) is based in Jakarta. At{" "}
                <strong className="font-semibold text-foreground">
                  Legacy ID
                </strong>
                , he is entrusted as a{" "}
                <strong className="font-semibold text-foreground">
                  Creative Staff, Video Editor &amp; YouTube Channel Manager
                </strong>
                , running the office&rsquo;s self-hosted servers and Cloudflare
                Tunnel infrastructure — including a custom dashboard built to manage it all. He is also a{" "}
                <strong className="font-semibold text-foreground">
                  Music Director
                </strong>{" "}
                at GMS Kelapa Gading, and a co-founder of{" "}
                <a
                  href="https://thehouseworks.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground/70"
                >
                  The House Works
                </a>, a creative production business built with Stefanny Simanjuntak, while studying Informatics Engineering.
              </p>

              <Link
                href="/about"
                className="btn btn--bordered btn-sm focus-ring-apple group inline-flex shrink-0 items-center gap-1.5 self-start px-5 py-2.5 md:self-center"
              >
                More about me
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
