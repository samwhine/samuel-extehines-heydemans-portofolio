# Plan 004: Remove Layout Animations on Hero CTAs

**Severity**: HIGH | **Category**: Interruptibility / Performance | **Status**: PENDING

## Problem

`components/hero/hero-ctas.tsx` uses Framer Motion `layout` animations:

```tsx
<motion.div
  layout
  transition={{ layout: { duration: 0.55, ease: EASE } }}
  className="mt-2 flex flex-wrap items-center gap-3"
>
```

Rule 5: "Layout animations (`layout`, `layoutId`) run on the main thread in every version." On busy pages (Hero with WebGL shader, Lenis scroll, portrait morph), this drops frames.

Rule 4: Layout animations are not interruptible — they retarget from current state but are expensive.

## Target

Replace `layout` animations with CSS transitions for reordering/resizing.

## Files to Edit

`components/hero/hero-ctas.tsx`

## Steps

### 1. Remove layout props and use CSS transitions

```tsx
// Before
<motion.div
  layout
  transition={{ layout: { duration: 0.55, ease: EASE } }}
  className="mt-2 flex flex-wrap items-center gap-3"
>

// After
<div className="mt-2 flex flex-wrap items-center gap-3" style={{ transition: "transform 0.55s var(--ease-out), opacity 0.55s var(--ease-out)" }}>
```

### 2. Remove layout from child motion.div elements

```tsx
// Before
<motion.div
  layout
  transition={{ layout: { duration: 0.55, ease: EASE } }}
>

// After
<div style={{ transition: "transform 0.55s var(--ease-out), opacity 0.55s var(--ease-out)" }}>
```

### 3. Keep Framer Motion for `whileHover`/`whileTap` on individual buttons

The `ContactButton` and link hover/tap animations are fine — they're on individual elements, not layout.

## Verification

- Build passes: `npm run build`
- Visual check: CTA buttons reorder smoothly on resize/theme change
- Performance: No main-thread layout animation cost (check DevTools Performance tab)
- Hero still has WebGL shader, Lenis scroll, portrait morph — all 60fps