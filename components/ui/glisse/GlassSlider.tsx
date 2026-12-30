"use client";

import { Slider as GlisseSlider, type SliderProps as GlisseSliderProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassSliderProps extends Omit<GlisseSliderProps, "value" | "defaultValue" | "onValueChange"> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  showValue?: boolean;
  valueLabel?: (value: number) => React.ReactNode;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

export const GlassSlider = Object.assign(
  function GlassSlider({
    label,
    description,
    showValue = false,
    valueLabel,
    value = 0,
    defaultValue = 0,
    onValueChange = () => {},
    min = 0,
    max = 100,
    step = 1,
    disabled,
    required,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
    style,
    ...props
  }: GlassSliderProps) {
    const sliderId = id || `glass-slider-${Math.random().toString(36).slice(2, 9)}`;
    const currentValue = value ?? defaultValue ?? min;
    const describedBy = [
      ariaDescribedBy,
      description ? `${sliderId}-description` : undefined,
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
              <span id={`${sliderId}-description`} style={{ color: "var(--color-lg-foreground)", fontSize: "0.75rem", opacity: 0.7 }}>
                {description}
              </span>
            )}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <GlisseSlider
            id={sliderId}
            value={value}
            defaultValue={defaultValue}
            onValueChange={onValueChange}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            required={required}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={describedBy}
            aria-valuetext={showValue ? String(valueLabel?.(currentValue) ?? currentValue) : undefined}
            {...props}
            style={{
              flex: 1,
              minWidth: 0,
            } as React.CSSProperties}
          />
          {showValue && (
            <span
              style={{
                color: "var(--color-lg-foreground)",
                fontSize: "0.875rem",
                fontVariantNumeric: "tabular-nums",
                minWidth: "3rem",
                textAlign: "right",
              }}
              aria-hidden="true"
            >
              {valueLabel?.(currentValue) || String(currentValue)}
            </span>
          )}
        </div>
      </div>
    );
  },
  {
    displayName: "GlassSlider",
  }
) as ForwardRefExoticComponent<GlassSliderProps & RefAttributes<HTMLInputElement>>;