# Plan 001: Unify Easing Tokens

**Severity**: LOW | **Category**: Cohesion & Tokens | **Status**: PENDING

## Problem

Two conflicting ease tokens exist:
- `lib/motion.tsx:86`: `ease: [0.4, 0, 0.2, 1]` (ease-in-out)
- `components/ui/motion-primitives.tsx:6`: `EASE = [0.22, 1, 0.36, 1]` (ease-out)

Rule 7: "Five hand-typed cubic-beziers that almost match is a consolidation finding."

## Target

Unify on strong ease-out: `cubic-bezier(0.23, 1, 0.32, 1)` as CSS custom property `--ease-out`.

## Files to Edit

1. `app/globals.css` — Add `--ease-out` token
2. `lib/motion.tsx` — Replace `defaultTransition.ease` with reference to token
3. `components/ui/motion-primitives.tsx` — Replace `EASE` with reference to token

## Steps

### 1. Add token to globals.css

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}
```

### 2. Update lib/motion.tsx

```tsx
// Before
export const defaultTransition = {
  duration: 0.3,
  ease: [0.4, 0, 0.2, 1] as const,
};

// After
export const defaultTransition = {
  duration: 0.3,
  ease: "var(--ease-out)",
};
```

### 3. Update motion-primitives.tsx

```tsx
// Before
const EASE = [0.22, 1, 0.36, 1] as const;

// After
const EASE = "var(--ease-out)";
```

## Verification

- Build passes: `npm run build`
- Visual check: FadeIn, ScaleUnblur, MotionDiv entrances feel responsive (start fast)
- DevTools: Animation inspector shows `cubic-bezier(0.23, 1, 0.32, 1)` on all entrances
- No `ease-in-out` on any entrance animation