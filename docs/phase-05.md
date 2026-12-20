# Phase 05 · Immersive project studies
Phase 04 was completed and merged in PR #4 at 7efc5c0. The existing feat/form-phase-05 branch started clean on that revision. Owner review and publication pending.

## Experience
Each of the six existing project URLs opens with the shared Thresholds aperture, a title and an immediate jump to the concept. The editorial sequence pairs a question and response with typology, discipline and proposed materials. No location, year, area, contractor or client was invented. Each close view reframes the opening photograph. Four studies include an independent visual reference. See [asset register](assets.md).

Previous and Next are regular links following the full catalog in number order, wrapping at the ends. Browser Back returns to the actual collection URL including filters. The Architecture collection link opens the full index. Static HTML contains all content and links. No scroll interception, hydration or new dependencies. Only the existing homepage script runs where applicable.

## Implementation
ProjectStudy replaces the sample card. Typed stories in src/content/stories.ts supply focal points, design text and optional reference keys. The build rejects missing stories or invalid companion keys. It budgets the largest cover once and the optional 720px image. Identical responsive selection for the opening and lazy close view lets the browser reuse a download. Stable boxes reserve image space. CSS view timelines shift the crop slightly and open the inset on the additional photograph. Reduced motion and unsupported timelines leave the figures static. No Phase 06 room navigation or dedicated interiors experience.

## Validation
Run npm run check and then node scripts/measure.mjs /projects/house-of-light/ or node scripts/measure.mjs /projects/timber-fold/. Tests write local screenshots under .artifacts/ for House of Light and Grove House. See [manual checklist](acceptance.md).

Oxlint, strict TypeScript, 6 Node unit tests, production build and 21 Playwright tests passed. Existing homepage, Thresholds and collection regression cases passed. The new cases cover the full no-script loop, credit, optional content, return to filtered results, keyboard navigation, single cover download, motion and all six studies at 320, 375, 768 and 1440.

Chrome 159.0.8154.108 headless, production Vite preview, 1× DPR, default motion, no throttling. Three fresh contexts per viewport. Medians at 1.8 seconds followed by 120 synthetic scroll steps. Early transfer excludes images still deferred. The 16.7 ms frame target held in these samples. No field claims.

| Project | Viewport | Early transfer B | LCP ms | CLS | p95 interval ms (range) |
|---|---|---:|---:|---:|---:|
| House of Light | 375×812 | 194861 | 104 | .00038 | 6.3 (6.2–6.4) |
| House of Light | 1440×900 | 400171 | 136 | .00258 | 6.3 (6.3–6.3) |
| Timber Fold | 375×812 | 376626 | 120 | .00033 | 6.3 (6.2–6.3) |
| Timber Fold | 1440×900 | 587218 | 204 | .00225 | 6.3 (6.2–6.3) |

Gzip JS unchanged 976 B, CSS 2992 → 3651 B. Fonts 35232 B. Largest mobile / desktop plate 221538 / 543966 B. Largest estimated detail Timber Fold 809528 B, site maximum architecture 885031 B. Physical devices, screen readers, non-Chromium browsers and remote CI pending.
