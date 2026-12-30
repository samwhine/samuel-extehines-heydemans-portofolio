"use client";

import { Stepper as GlisseStepper, type StepperProps as GlisseStepperProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassStepperProps extends Omit<GlisseStepperProps, "size" | "value" | "defaultValue" | "onValueChange"> {
  size?: "sm" | "md" | "lg";
  label?: React.ReactNode;
  description?: React.ReactNode;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

export const GlassStepper = Object.assign(
  function GlassStepper({
    size = "md",
    label,
    description,
    value = 0,
    defaultValue = 0,
    onValueChange = () => {},
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    name = "stepper",
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
    style,
    ...props
  }: GlassStepperProps) {
    const _size = size;
    const stepperId = id || `glass-stepper-${Math.random().toString(36).slice(2, 9)}`;
    const describedBy = [
      ariaDescribedBy,
      description ? `${stepperId}-description` : undefined,
    ].filter(Boolean).join(" ") || undefined;

    return (
      <div className={className} style={style}>
        {(label || description) && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.125rem", marginBottom: "0.5rem" }}>
            {label && (
              <span style={{ color: "var(--color-lg-foreground)", fontSize: "0.875rem", fontWeight: 500 }}>
                {label}
              </span>
            )}
            {description && (
              <span id={`${stepperId}-description`} style={{ color: "var(--color-lg-foreground)", fontSize: "0.75rem", opacity: 0.7 }}>
                {description}
              </span>
            )}
          </div>
        )}
        <GlisseStepper
          id={stepperId}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          name={name}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={describedBy}
          size={_size}
          {...props}
          style={{} as React.CSSProperties}
        />
      </div>
    );
  },
  {
    displayName: "GlassStepper",
  }
) as ForwardRefExoticComponent<GlassStepperProps & RefAttributes<HTMLDivElement>>;