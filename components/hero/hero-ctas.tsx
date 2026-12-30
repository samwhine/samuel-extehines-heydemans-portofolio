"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactButton } from "@/components/contact/contact-button";
import { THE_HOUSE_WORKS_URL } from "@/lib/metadata";

export function HeroCtas({ className }: { className?: string }): ReactNode {
  const containerStyle: React.CSSProperties = {
    transition: "transform 0.55s var(--ease-out), opacity 0.55s var(--ease-out)",
  };

  const itemStyle: React.CSSProperties = {
    transition: "transform 0.55s var(--ease-out), opacity 0.55s var(--ease-out)",
  };

  const linkStyle: React.CSSProperties = {
    backgroundColor: "var(--color-lg-background)",
    border: "1px solid var(--color-lg-border)",
    color: "var(--color-lg-foreground)",
    backdropFilter: "var(--blur-lg)",
    boxShadow: "var(--shadow-lg-sm)",
    transition: "transform 160ms var(--ease-out), background-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out)",
  };

  return (
    <div style={containerStyle} className={`mt-2 flex flex-wrap items-center gap-3 ${className || ""}`}>
      <ContactButton />

      <div style={itemStyle}>
        <Link
          href="/projects"
          className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors"
          style={linkStyle}
        >
          View My Work
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      <div style={itemStyle}>
        <a
          href={THE_HOUSE_WORKS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors"
          style={linkStyle}
        >
          The House Works
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}