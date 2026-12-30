# Plan 006: Add Press Feedback Transitions

**Severity**: MEDIUM | **Category**: Physicality & Origin | **Status**: PENDING

## Problem

Hero CTA links use `active:scale-[0.98]` but lack transition for the press feedback.

Rule 3: "Press feedback: `transform: scale(0.97)` on `:active` with `transition: transform 160ms var(--ease-out)`. Keep it subtle (0.95–0.98)."

Current: `className="... active:scale-[0.98]"` — no transition, so scale snaps instantly.

## Target

Add `transition: transform 160ms var(--ease-out)` to active state.

## Files to Edit

`components/hero/hero-ctas.tsx`

## Steps

### 1. Add transition to View My Work link

```tsx
// Before
<Link
  href="/projects"
  className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors"
  style={{
    backgroundColor: "var(--color-lg-background)",
    border: "1px solid var(--color-lg-border)",
    color: "var(--color-lg-foreground)",
    backdropFilter: "var(--blur-lg)",
    boxShadow: "var(--shadow-lg-sm)",
  }}
>
  View My Work
  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
</Link>

// After
<Link
  href="/projects"
  className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors"
  style={{
    backgroundColor: "var(--color-lg-background)",
    border: "1px solid var(--color-lg-border)",
    color: "var(--color-lg-foreground)",
    backdropFilter: "var(--blur-lg)",
    boxShadow: "var(--shadow-lg-sm)",
    transition: "transform 160ms var(--ease-out), background-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out)",
  }}
>
  View My Work
  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
</Link>
```

### 2. Add transition to The House Works link

```tsx
// Same style prop as above
```

### 3. Ensure active scale works

The `active:scale-[0.98]` in className should work with the new transition. If not, add explicit `:active` in style:

```tsx
style={{
  ...
  transition: "transform 160ms var(--ease-out), background-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out)",
}}
```

Tailwind's `active:` modifier applies `:active` pseudo-class, which will use the transition.

## Verification

- Build passes: `npm run build`
- Visual check: Press and hold on CTA buttons — smooth scale down to 0.98, smooth return
- DevTools: Animation inspector shows 160ms transform transition on `:active`
- No layout shift during press