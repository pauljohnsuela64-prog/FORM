# Phase 06 · Interior design experience
Phase 05 merged through PR #5 at f67f69f with 27 automated and 13 owner checks passed. The existing feat/form-phase-06 branch was clean at that same commit. Phase 06 awaits owner acceptance and publication.

## Room sequence
The numbered index leads to native page fragments. Each room has a short narrative, two proposed material notes, its canonical study, a direct #materials link, and related work. Each applicable project page links back to its room. House of Light keeps one URL across both disciplines.

| Room | Study | Proposed finishes | Related work |
|---|---|---|---|
| Garden lounge | House of Light | Steel and glass | Morning Room |
| Window seat | Morning Room | Linen and oak | Timber Fold |
| Listening room | Timber Fold | Timber and concrete | House of Light |

The build derives room order and material labels from the catalog and validates notes and related slugs. The first photograph is an independent reference. The garden lounge is described from its relationship with the facade. The room images use credited project plates. Alternating spreads stack on narrow screens. The inherited CSS doorway and scroll drift respect reduced motion. Native details, summary and anchors work without hydration. Header menu cleanup is scoped to the header. Phase 07 content is excluded.

## Verification
Run npm run check. Playwright stores .artifacts/interiors-{320,375,768,1440}.png after decoding all page images with reduced motion. Use npm run dev to review /interiors/. For the performance sample run node scripts/measure.mjs /interiors/ and then node scripts/measure.mjs /. Smoke screenshots request all images, while benchmark navigation keeps lazy loading intact.

Oxlint, strict TypeScript, static production build, six unit and 27 Chrome tests passed. The six new tests cover four widths, reduced motion, keyboard selection, a no-script round trip for all rooms, related navigation, shared URL and entrance motion. The previous 27 tests passed unchanged.

Local Chrome 159.0.8154.108 headless preview, DPR 1, unthrottled, motion enabled. Medians of three fresh contexts per width. Transfer, LCP and early CLS sampled after 1.8 seconds. p95 uses 120 synthetic scroll steps. Field vitals, real touch hardware and assistive technology remain unverified.

| Page | Viewport | Early transfer B | LCP ms | CLS | Median p95 ms (range) |
|---|---|---:|---:|---:|---:|
| Interiors | 375×812 | 242604 | 116 | .00757 | 6.3 (6.3–6.3) |
| Interiors | 1440×900 | 414894 | 116 | .01163 | 6.4 (6.3–6.5) |
| Home | 375×812 | 195939 | 124 | .00064 | 6.2 (6.2–6.4) |
| Home | 1440×900 | 664961 | 128 | .00308 | 6.3 (6.2–6.4) |

All measured median p95 intervals met 16.7 ms. Build estimates include deferred pictures. Interiors 528923 B, largest page 885861 B. Gzip JS 981 B and CSS 4476 B. Fonts 35232 B. Interior opening 46018 / 218308 B. No new dependency.
