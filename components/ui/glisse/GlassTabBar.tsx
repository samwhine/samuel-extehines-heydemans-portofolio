"use client";

import { TabBar as GlisseTabBar } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";
import Link from "next/link";

export interface GlassTabBarItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  badge?: React.ReactNode;
}

export interface GlassTabBarProps {
  items: GlassTabBarItem[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  "aria-label"?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const GlassTabBar = Object.assign(
  function GlassTabBar({
    items,
    value = null,
    defaultValue = null,
    onValueChange = () => {},
    "aria-label": ariaLabel,
    className,
    style,
  }: GlassTabBarProps) {
    const glisseItems = items.map((item) => ({
      value: item.value,
      label: item.label,
      icon: item.icon,
      href: item.href ?? "",
    }));

    return (
      <GlisseTabBar
        items={glisseItems}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        link={Link}
        aria-label={ariaLabel}
        className={className}
        style={style}
      />
    );
  },
  {
    displayName: "GlassTabBar",
  }
) as ForwardRefExoticComponent<GlassTabBarProps & RefAttributes<HTMLDivElement>>;