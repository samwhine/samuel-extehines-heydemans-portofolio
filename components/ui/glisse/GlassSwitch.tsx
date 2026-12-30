"use client";

import { Switch as GlisseSwitch, type SwitchProps as GlisseSwitchProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassSwitchProps extends Omit<GlisseSwitchProps, "checked" | "defaultChecked" | "onCheckedChange"> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const GlassSwitch = Object.assign(
  function GlassSwitch({
    label,
    description,
    checked = false,
    defaultChecked = false,
    onCheckedChange = () => {},
    disabled = false,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
    style,
    ...props
  }: GlassSwitchProps) {
    const switchId = id || `glass-switch-${Math.random().toString(36).slice(2, 9)}`;
    const describedBy = [
      ariaDescribedBy,
      description ? `${switchId}-description` : undefined,
    ].filter(Boolean).join(" ") || undefined;

    return (
      <div className={className} style={style}>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.5 : 1,
          }}
        >
          <GlisseSwitch
            id={switchId}
            checked={checked}
            defaultChecked={defaultChecked}
            onCheckedChange={onCheckedChange}
            disabled={disabled}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={describedBy}
            {...props}
          />
          {(label || description) && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.125rem" }}>
              {label && (
                <span style={{ color: "var(--color-lg-foreground)", fontSize: "0.875rem", fontWeight: 500 }}>
                  {label}
                </span>
              )}
              {description && (
                <span id={`${switchId}-description`} style={{ color: "var(--color-lg-foreground)", fontSize: "0.75rem", opacity: 0.7 }}>
                  {description}
                </span>
              )}
            </div>
          )}
        </label>
      </div>
    );
  },
  {
    displayName: "GlassSwitch",
  }
) as ForwardRefExoticComponent<GlassSwitchProps & RefAttributes<HTMLButtonElement>>;