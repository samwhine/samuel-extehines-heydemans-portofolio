"use client";

import { GlassTabBar } from "@/components/ui/glisse";
import { GlassSwitch } from "@/components/ui/glisse";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function NavThemeToggle(): ReactNode {
  const mounted = useIsMounted();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const forgetPersistedTheme = (): void => {
    if (typeof window !== "undefined") window.setTimeout(() => window.localStorage.removeItem("theme-v2"), 50);
  };

  const toggleTheme = (checked: boolean): void => {
    const next = checked ? "dark" : "light";
    const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsViewTransitions = typeof document !== "undefined" && typeof document.startViewTransition === "function";

    if (!supportsViewTransitions || prefersReducedMotion) {
      setTheme(next);
      forgetPersistedTheme();
      return;
    }

    const root = document.documentElement;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const radius = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
    root.style.setProperty("--theme-cx", `${cx}px`);
    root.style.setProperty("--theme-cy", `${cy}px`);
    root.style.setProperty("--theme-r", `${radius}px`);
    root.dataset.themeAnim = "1";

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });
    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
    forgetPersistedTheme();
  };

  useEffect(() => {
    if (!mounted) return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (resolvedTheme === "system") {
        setTheme("system");
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [mounted, resolvedTheme, setTheme]);

  return (
    <GlassSwitch
      checked={isDark}
      onCheckedChange={toggleTheme}
      aria-label={mounted ? (isDark ? "Switch to light theme" : "Switch to dark theme") : "Toggle theme"}
    />
  );
}

const NAV_ITEMS = [
  { value: "/", label: "Home", href: "/" },
  { value: "/projects", label: "Projects", href: "/projects" },
  { value: "/shop", label: "Shop", href: "/shop" },
  { value: "/about", label: "About", href: "/about" },
];

export function Nav(): ReactNode {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  const mounted = useIsMounted();

  const activeValue = NAV_ITEMS.find((item) =>
    item.value === "/" ? pathname === "/" : pathname === item.value || pathname.startsWith(`${item.value}/`)
  )?.value ?? "/";

  const themeForNav = mounted && resolvedTheme === "system"
    ? (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : resolvedTheme;

  return (
    <nav aria-label="Primary" className="fixed left-1/2 top-6 z-50 -translate-x-1/2" data-theme={themeForNav}>
      <div className="flex items-center gap-4">
        <GlassTabBar
          items={NAV_ITEMS}
          value={activeValue}
          onValueChange={() => {}}
          aria-label="Primary navigation"
        />
        <NavThemeToggle />
      </div>
    </nav>
  );
}