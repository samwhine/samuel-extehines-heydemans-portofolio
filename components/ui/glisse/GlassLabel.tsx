"use client";

import type { ForwardRefExoticComponent, RefAttributes, LabelHTMLAttributes } from "react";

export interface GlassLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  size?: "sm" | "md" | "lg";
  required?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
}

export const GlassLabel = Object.assign(
  function GlassLabel({
    size = "md",
    required = false,
    description,
    error,
    children,
    htmlFor,
    className,
    style,
    ...props
  }: GlassLabelProps) {
    const labelId = htmlFor ? `${htmlFor}-label` : `glass-label-${Math.random().toString(36).slice(2, 9)}`;

    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: { fontSize: "0.75rem" },
      md: { fontSize: "0.875rem" },
      lg: { fontSize: "1rem" },
    };

    return (
      <label
        id={labelId}
        htmlFor={htmlFor}
        className={className}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
          color: "var(--color-lg-foreground)",
          fontWeight: 500,
          ...sizeStyles[size],
          ...style,
        }}
        {...props}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
          {children}
          {required && (
            <span style={{ color: "#ef4444", fontSize: "0.75em" }} aria-hidden="true">
              *
            </span>
          )}
        </span>
        {description && !error && (
          <span id={`${labelId}-description`} style={{ fontSize: "0.75rem", opacity: 0.7, fontWeight: 400 }}>
            {description}
          </span>
        )}
        {error && (
          <span id={`${labelId}-error`} style={{ color: "#ef4444", fontSize: "0.75rem", fontWeight: 400 }}>
            {error}
          </span>
        )}
      </label>
    );
  },
  {
    displayName: "GlassLabel",
  }
) as ForwardRefExoticComponent<GlassLabelProps & RefAttributes<HTMLLabelElement>>;