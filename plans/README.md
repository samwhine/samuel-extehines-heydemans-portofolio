# Animation Improvement Plans

Generated from `improve-animations audit` on the portfolio codebase.

## Audit Summary

**Stack**: Next.js 16, React 19, Framer Motion 12 (via `motion` package), Tailwind CSS v4, Lenis smooth scroll, Matter.js physics, OGL WebGL shaders.

**Motion Locations**:
- Global: `lib/motion.tsx` (variants, transitions), `components/ui/motion-primitives.tsx` (FadeIn, ScaleUnblur)
- Hero: `components/hero/hero.tsx` (scroll-driven CSS animations), `hero-ctas.tsx` (layout animations), `hero-social-links.tsx` (CSS transitions)
- Contact: `contact-button.tsx` (modal with springs), `rate-card-button.tsx` (modal with springs), `contact-card-ctas.tsx` (layout animations)
- About: `polaroid-strip.tsx` (spring physics), `stack.tsx` (Matter.js physics), `experience.tsx` (CSS transitions)
- Projects: `projects.tsx` (FadeIn, hover CSS transitions)
- Shop: `digital-products.tsx` (FadeIn, hover CSS transitions)
- Nav: `nav.tsx` (view transitions for theme toggle)

**Tokens**:
- `EASE = [0.22, 1, 0.36, 1]` (cubic-bezier) — used widely
- `defaultTransition = { duration: 0.3, ease: [0.4, 0, 0.2, 1] }` in lib/motion.tsx
- `springTransition = { type: "spring", stiffness: 300, damping: 30 }` in lib/motion.tsx
- CSS scroll-driven animations in hero.tsx

**Personality**: Creative technologist portfolio — crisp, deliberate, premium feel. Not playful/bouncy.

**Frequency Map**:
- High: Nav theme toggle (view transition), Hero scroll animations (every visit)
- Medium: Modal open/close (Contact, Rate Card), Hover effects on cards/buttons
- Low: Page entrance (FadeIn), Polaroid strip, Scroll-driven hero

---

## Vetted Findings (Ordered by Leverage)

| # | Severity | Category | Location | Finding | Fix Summary |
|---|----------|----------|----------|---------|-------------|
| 1 | HIGH | Easing & Duration | `lib/motion.tsx:84-87` | `defaultTransition.ease = [0.4, 0, 0.2, 1]` is `ease-in-out` but used for entrances. Entrances should use `ease-out` per Rule 2. | Change to `[0.23, 1, 0.32, 1]` (strong ease-out) |
| 2 | HIGH | Easing & Duration | `components/ui/motion-primitives.tsx:6,24,48` | `EASE = [0.22, 1, 0.36, 1]` is correct ease-out, but duration defaults (0.8s, 1s) exceed 300ms for UI entrances per Rule 2. | Reduce FadeIn default to 250ms, ScaleUnblur to 300ms |
| 3 | HIGH | Physicality & Origin | `components/ui/motion-primitives.tsx:49` | `ScaleUnblur` uses `transformOrigin: "center"` with `scale(0.7)` entrance. Rule 3: never `scale(0)`; start from `scale(0.9–0.97)`. | Change initial scale from 0.7 to 0.95 |
| 4 | HIGH | Interruptibility | `components/hero/hero-ctas.tsx:15-62` | Uses `layout` animations with `transition: { layout: { duration: 0.55, ease: EASE } }`. Layout animations on Framer Motion < 14.2 run on main thread and drop frames under load per Rule 5. | Remove layout animations or upgrade Motion to 14.2+ |
| 5 | MEDIUM | Easing & Duration | `components/contact/rate-card-button.tsx:63-65` | Modal entrance uses `duration: 0.35` with spring `[0.22, 1, 0.36, 1]`. Modals allowed 200-500ms per Rule 2, but spring config could be tuned. | Tune spring: `{ stiffness: 360, damping: 30, mass: 0.72 }` (match contact-button.tsx) |
| 6 | MEDIUM | Physicality & Origin | `components/hero/hero-ctas.tsx:28,50` | Links use `scale(0.98)` on `:active` via `active:scale-[0.98]`. Rule 3: press feedback should be `scale(0.95–0.98)` with `transition: transform 160ms ease-out`. Current CSS lacks transition. | Add `transition: transform 160ms var(--ease-out)` to active state |
| 7 | MEDIUM | Performance | `components/hero/hero-ctas.tsx:15-62` | Multiple `motion.div` with `layout` props. Layout animations on busy pages run on main thread per Rule 5. | Replace with CSS transitions where possible |
| 8 | MEDIUM | Accessibility | `components/hero/hero.tsx:74-80` | Scroll-driven animations correctly gated by `prefers-reduced-motion: reduce`. Good. | No action needed |
| 9 | LOW | Cohesion & Tokens | `lib/motion.tsx:84-87` vs `motion-primitives.tsx:6` | Two different ease tokens: `[0.4, 0, 0.2, 1]` (ease-in-out) and `[0.22, 1, 0.36, 1]` (ease-out). Rule 7: consolidate. | Unify on `[0.23, 1, 0.32, 1]` as `--ease-out` token |
| 10 | LOW | Missed Opportunities | `components/about/experience.tsx` | Expandable experience items teleport open/closed with no transition. Rule 8: state changes should animate. | Add `transition: height 200ms ease-out, opacity 150ms ease-out` |

---

## Missed Opportunities (Additive)

1. **Experience timeline expansion** — Add height/opacity transition when expanding/collapsing
2. **Project card image zoom** — Already has CSS transition, good
3. **Stack chip reset button** — Could add subtle press feedback
4. **Nav pill indicator** — Already uses spring, good

---

## Execution Order

1. 001-unify-easing-tokens
2. 002-fix-entrance-durations
3. 003-fix-scaleunblur-physicality
4. 004-remove-layout-animations
5. 005-tune-modal-springs
6. 006-add-press-feedback-transitions
7. 007-add-experience-transitions