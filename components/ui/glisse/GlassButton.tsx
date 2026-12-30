"use client";

import { Button as GlisseButton, type ButtonProps as GlisseButtonProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

type GlassButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
type GlassButtonSize = "sm" | "md" | "lg";

export interface GlassButtonProps extends Omit<GlisseButtonProps, "variant" | "size" | "destructive"> {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  loading?: boolean;
  destructive?: boolean;
  tint?: string;
  children: React.ReactNode;
}

const variantMap = {
  primary: "filled" as const,
  secondary: "glass" as const,
  ghost: "glass" as const,
  destructive: "filled" as const,
} satisfies Record<GlassButtonVariant, GlisseButtonProps["variant"]>;

const tintMap = {
  primary: undefined as string | undefined,
  secondary: undefined as string | undefined,
  ghost: undefined as string | undefined,
  destructive: "#ef4444" as string,
} satisfies Record<GlassButtonVariant, string | undefined>;

export const GlassButton = Object.assign(
  function GlassButton({
    variant = "secondary",
    size = "md",
    loading = false,
    destructive = false,
    tint,
    icon,
    children,
    className,
    style,
    ...props
  }: GlassButtonProps) {
    const resolvedVariant = variant ?? "secondary";
    const resolvedSize = size ?? "md";
    const isDestructive = destructive || resolvedVariant === "destructive";
    const glisseVariant = variantMap[resolvedVariant];
    const glisseTint = tint ?? tintMap[resolvedVariant] ?? "";

    return (
      <GlisseButton
        variant={glisseVariant}
        size={resolvedSize}
        loading={loading}
        destructive={isDestructive}
        tint={glisseTint}
        icon={icon}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </GlisseButton>
    );
  },
  {
    displayName: "GlassButton",
  }
) as ForwardRefExoticComponent<GlassButtonProps & RefAttributes<HTMLButtonElement>>;