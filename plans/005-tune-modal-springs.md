# Plan 005: Tune Modal Springs

**Severity**: MEDIUM | **Category**: Easing & Duration | **Status**: PENDING

## Problem

`components/contact/rate-card-button.tsx` uses custom spring for modal:

```tsx
const itemTransition = shouldReduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 440, damping: 32, mass: 0.55 };
```

But `components/contact/contact-button.tsx` uses a more refined spring:

```tsx
const modalTransition = shouldReduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 360, damping: 30, mass: 0.72 };
const itemTransition = shouldReduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 440, damping: 32, mass: 0.55 };
```

Rule 7: "Five hand-typed cubic-beziers that almost match is a consolidation finding." Springs should be consistent across similar UI.

Rule 2: Modals allowed 200-500ms. Current springs are in range but inconsistent.

## Target

Unify on `contact-button.tsx` spring config:
- Modal: `{ type: "spring", stiffness: 360, damping: 30, mass: 0.72 }`
- Items: `{ type: "spring", stiffness: 440, damping: 32, mass: 0.55 }`

## Files to Edit

`components/contact/rate-card-button.tsx`

## Steps

### 1. Update spring config to match contact-button.tsx

```tsx
// Before
const itemTransition = shouldReduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 440, damping: 32, mass: 0.55 };

// After (add modalTransition matching contact-button.tsx)
const modalTransition = shouldReduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 360, damping: 30, mass: 0.72 };
const itemTransition = shouldReduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 440, damping: 32, mass: 0.55 };
```

### 2. Apply modalTransition to modal backdrop and container

```tsx
// Before
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.24, ease: EASE }}

// After
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={modalTransition}
```

```tsx
// Before
<motion.div
  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12, scale: shouldReduceMotion ? 1 : 0.98 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 8, scale: shouldReduceMotion ? 1 : 0.985 }}
  transition={modalTransition}

// After (already uses modalTransition, just ensure it's defined)
```

## Verification

- Build passes: `npm run build`
- Visual check: Rate card modal opens/closes with same feel as Contact modal
- DevTools: Animation inspector shows spring config on both modals
- No regressions on Contact button modal