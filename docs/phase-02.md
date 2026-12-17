# Phase 02 | Application foundation
Phase 01 merged at 4254e2e. Owner selected D. The shell combines ivory #F6F4EF, charcoal #20211F and bronze #775139, fluid Instrument Serif titles, DM Sans text, a large reference plate and numbered links. Grids use 12, 8 and 4 tracks with breakpoints at 56rem and 37.5rem. The single sample demonstrates routing only.

## Build and runtime
scripts/build.tsx uses tsx to run typed JSX. Validate project slugs and plate references before generating HTML. Missing asset files fail the copy. React DOM renders eight documents at build time. Vite bundles only src/client.ts and imported CSS. No React hydration needed for the native disclosure control. Serve dist at the origin root with directory indexes. No router, database, external font request or animation dependency.

src/content owns data. src/features/projects renders the sample using src/components. src/pages owns landmarks and navigation. src/utils supplies paths. src/styles and src/motion own layout and opt-in interaction transitions. Without scripts all links remain visible. A single render function updates hidden state, label and aria-expanded together. Escape restores focus. AbortController removes listeners on pagehide and pageshow restores them after back-forward cache navigation. No timing dependency or animation loop.

## Local evidence
Node 24.17.0, npm 11.13.0, Windows Chrome via Playwright. Fresh npm ci reported zero known vulnerabilities. Oxlint, TypeScript, four Node tests, build and five smoke tests passed. CI runs the same check on push and pull request with Chromium. Remote execution pending.

| Resource | Measured bytes | Build limit |
|---|---:|---:|
| JS gzip | 366 | 120000 |
| CSS gzip | 1153 | 35000 |
| Fonts | 35232 | 100000 |
| Small image | 87234 | 350000 |
| Large image | 356886 | 600000 |
| Largest estimated page | 395432 | 1000000 |

Cold local preview transferSize sum for navigation and resources after screenshot, one fresh context per width, reduced motion, default DPR 1, no throttling. 320px 127221 B, 375px 126921 B, 768px 126921 B, 1440px 396573 B. The build estimate uses raw HTML, compressed bundles, fonts and largest plate without response overhead. Revisit accounting if routes gain more images or chunks. Field Core Web Vitals, actual devices, assistive technology and cross-browser checks remain open.
