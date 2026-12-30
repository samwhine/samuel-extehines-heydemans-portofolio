# Plan 007: Add Experience Timeline Transitions

**Severity**: LOW | **Category**: Missed Opportunities | **Status**: PENDING

## Problem

Experience items in `components/about/experience.tsx` expand/collapse instantly with no transition.

Rule 8: "State changes that teleport (content swaps, layout jumps) where a brief transition would prevent a jarring change."

## Target

Add `transition: height 200ms ease-out, opacity 150ms ease-out` to expandable content.

## Files to Edit

`components/about/experience.tsx`

## Steps

### 1. Read current implementation

First, check the current experience component structure.

### 2. Add CSS transitions to expandable sections

The component likely uses a state-driven height toggle. Add:

```tsx
// On the collapsible content wrapper
<div
  style={{
    overflow: "hidden",
    transition: "height 200ms var(--ease-out), opacity 150ms var(--ease-out)",
  }}
>
  {isOpen && <Content />}
</div>
```

Or if using Framer Motion's `AnimatePresence`:

```tsx
<motion.div
  initial={{ height: 0, opacity: 0 }}
  animate={{ height: "auto", opacity: 1 }}
  exit={{ height: 0, opacity: 0 }}
  transition={{ height: { duration: 0.2, ease: "var(--ease-out)" }, opacity: { duration: 0.15, ease: "var(--ease-out)" } }}
>
  <Content />
</motion.div>
```

Note: `height: "auto"` in Framer Motion requires layout animations or manual measurement. CSS transition on `max-height` is simpler.

### 3. Use CSS max-height transition (recommended)

```tsx
<div
  className="overflow-hidden"
  style={{
    maxHeight: isOpen ? "500px" : "0",
    opacity: isOpen ? 1 : 0,
    transition: "max-height 300ms var(--ease-out), opacity 200ms var(--ease-out)",
  }}
>
  <Content />
</div>
```

## Verification

- Build passes: `npm run build`
- Visual check: Experience items expand/collapse smoothly
- DevTools: Animation inspector shows max-height/opacity transitions
- No layout shift on other content during transition
- Works with reduced motion (opacity only)