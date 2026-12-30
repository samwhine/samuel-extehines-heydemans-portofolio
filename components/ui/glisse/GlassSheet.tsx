"use client";

import { Sheet as GlisseSheet, type SheetProps as GlisseSheetProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassSheetProps extends Omit<GlisseSheetProps, "size"> {
  size?: "sm" | "md" | "lg" | "full";
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}

type SheetSize = NonNullable<GlassSheetProps["size"]>;

const snapPointsMap: Record<SheetSize, (number | string)[]> = {
  sm: ["0.3", "0.5"],
  md: ["0.5", "0.75"],
  lg: ["0.75", "0.95"],
  full: ["1"],
};

export const GlassSheet = Object.assign(
  function GlassSheet({
    size = "md",
    title,
    description,
    children,
    open = false,
    onOpenChange = () => {},
    defaultOpen = false,
    dismissible = true,
    handle = true,
    closeButton = false,
    action,
    fullWidth = false,
    className,
    style,
    ...props
  }: GlassSheetProps) {
    return (
      <GlisseSheet
        open={open}
        onOpenChange={onOpenChange}
        defaultOpen={defaultOpen}
        snapPoints={snapPointsMap[size]}
        title={title}
        aria-label={title ? undefined : "Sheet"}
        dismissible={dismissible}
        handle={handle}
        closeButton={closeButton}
        action={action}
        fullWidth={fullWidth}
        className={className}
        style={style}
        {...props}
      >
        {description && (
          <div style={{ padding: "1rem 1.5rem 0", color: "var(--color-lg-foreground)", opacity: 0.7 }}>
            {description}
          </div>
        )}
        <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem", flex: 1, overflow: "auto" }}>
          {children}
        </div>
      </GlisseSheet>
    );
  },
  {
    displayName: "GlassSheet",
  }
) as ForwardRefExoticComponent<GlassSheetProps & RefAttributes<HTMLDialogElement>>;