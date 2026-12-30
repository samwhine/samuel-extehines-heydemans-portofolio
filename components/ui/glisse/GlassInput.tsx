"use client";

import { Input as GlisseInput, type InputProps as GlisseInputProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassInputProps extends Omit<GlisseInputProps, "size" | "icon" | "trailing" | "clearable" | "value" | "defaultValue" | "onValueChange"> {
  size?: "sm" | "md" | "lg";
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
  clearable?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const GlassInput = Object.assign(
  function GlassInput({
    size = "md",
    label,
    description,
    error,
    icon,
    trailing,
    clearable = false,
    value = "",
    defaultValue = "",
    onValueChange = () => {},
    disabled,
    required,
    id,
    placeholder,
    type = "text",
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
    style,
    ...props
  }: GlassInputProps) {
    const _size = size; // used via GlisseInput size prop
    const inputId = id || `glass-input-${Math.random().toString(36).slice(2, 9)}`;
    const describedBy = [
      ariaDescribedBy,
      description ? `${inputId}-description` : undefined,
      error ? `${inputId}-error` : undefined,
    ].filter(Boolean).join(" ") || undefined;

    return (
      <div className={className} style={style}>
        {label && (
          <label
            htmlFor={inputId}
            style={{
              display: "block",
              color: "var(--color-lg-foreground)",
              fontSize: "0.875rem",
              fontWeight: 500,
              marginBottom: "0.375rem",
            }}
          >
            {label}
          </label>
        )}
        <GlisseInput
          id={inputId}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          placeholder={placeholder}
          type={type}
          disabled={disabled}
          required={required}
          icon={icon}
          trailing={trailing}
          clearable={clearable}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          size={_size}
          {...props}
          style={{
            width: "100%",
          } as React.CSSProperties}
        />
        {description && !error && (
          <span id={`${inputId}-description`} style={{ display: "block", color: "var(--color-lg-foreground)", fontSize: "0.75rem", opacity: 0.7, marginTop: "0.375rem" }}>
            {description}
          </span>
        )}
        {error && (
          <span id={`${inputId}-error`} style={{ display: "block", color: "#ef4444", fontSize: "0.75rem", marginTop: "0.375rem" }}>
            {error}
          </span>
        )}
      </div>
    );
  },
  {
    displayName: "GlassInput",
  }
) as ForwardRefExoticComponent<GlassInputProps & RefAttributes<HTMLInputElement>>;