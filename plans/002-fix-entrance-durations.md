# Plan 002: Fix Entrance Durations

**Severity**: HIGH | **Category**: Easing & Duration | **Status**: PENDING

## Problem

Default entrance durations exceed 300ms for UI elements per Rule 2:
- `FadeIn`: `duration = 0.8` (800ms) — should be ≤250ms
- `ScaleUnblur`: `duration = 1` (1000ms) — should be ≤300ms

Rule 2: "UI animations stay under 300ms. Modals, drawers, sheets, and toasts are the documented exceptions."

## Target

- `FadeIn`: 250ms default
- `ScaleUnblur`: 300ms default

## Files to Edit

`components/ui/motion-primitives.tsx`

## Steps

### 1. Update FadeIn default duration

```tsx
// Before
export function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {

// After
export function FadeIn({
  children,
  delay = 0,
  duration = 0.25,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {
```

### 2. Update ScaleUnblur default duration

```tsx
// Before
export function ScaleUnblur({
  children,
  delay = 0,
  duration = 1,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {

// After
export function ScaleUnblur({
  children,
  delay = 0,
  duration = 0.3,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {
```

## Verification

- Build passes: `npm run build`
- Visual check: Page entrances feel snappy, not sluggish
- DevTools: Animation inspector shows ~250ms for FadeIn, ~300ms for ScaleUnblur
- No regressions on existing pages (/, /about, /projects, /shop)