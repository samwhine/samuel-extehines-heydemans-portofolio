"use client";

import { Glass as GlisseGlass, type GlassProps as GlisseGlassProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassCardProps extends Omit<GlisseGlassProps, "variant" | "interactive"> {
  variant?: "regular" | "clear" | "elevated";
  interactive?: boolean;
  hoverable?: boolean;
  tint?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const GlassCard = Object.assign(
  function GlassCard({
    variant = "regular",
    interactive = false,
    hoverable = false,
    tint,
    children,
    className,
    style,
    ...props
  }: GlassCardProps) {
    const glisseVariant = variant === "elevated" ? "regular" : variant;
    const cardTint = variant === "elevated" ? "rgba(0, 0, 0, 0.02)" : tint ?? "";

    const baseStyle: React.CSSProperties = {
      borderRadius: "var(--radius-lg-lg)",
      padding: "1.5rem",
      ...style,
    };

    const hoverStyle = hoverable
      ? {
          transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1)",
          cursor: interactive ? "pointer" : "default",
        }
      : {};

    return (
      <GlisseGlass
        variant={glisseVariant}
        interactive={interactive}
        tint={cardTint}
        className={className}
        style={{ ...baseStyle, ...hoverStyle }}
        {...props}
      >
        {children}
      </GlisseGlass>
    );
  },
  {
    displayName: "GlassCard",
  }
) as ForwardRefExoticComponent<GlassCardProps & RefAttributes<HTMLDivElement>>;