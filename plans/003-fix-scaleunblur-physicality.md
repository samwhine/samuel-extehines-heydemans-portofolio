# Plan 003: Fix ScaleUnblur Physicality

**Severity**: HIGH | **Category**: Physicality & Origin | **Status**: PENDING

## Problem

`ScaleUnblur` uses `scale(0.7)` entrance with `transformOrigin: "center"`.

Rule 3: "Never `scale(0)`. Nothing in the real world appears from nothing. Start from `scale(0.9–0.97)` + `opacity: 0`."

Current initial state: `{ opacity: 0, scale: 0.7, filter: "blur(20px)" }`

## Target

Change initial scale from 0.7 to 0.95.

## Files to Edit

`components/ui/motion-primitives.tsx`

## Steps

### 1. Update ScaleUnblur initial state

```tsx
// Before
initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7, filter: "blur(20px)" }}

// After
initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, filter: "blur(20px)" }}
```

### 2. Optionally adjust transform-origin for cards

For card-like elements, `transform-origin: center` is acceptable per Rule 3 exception: "Modals are exempt. They appear centered, so `transform-origin: center` is correct there."

Since ScaleUnblur is used for the Hero portrait (card-like), center origin is fine.

## Verification

- Build passes: `npm run build`
- Visual check: Portrait entrance feels natural, not like it's "popping in from nothing"
- DevTools: Animation inspector shows scale from 0.95 → 1.0
- No layout shift during entrance