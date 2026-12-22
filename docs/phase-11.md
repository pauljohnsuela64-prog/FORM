# FORM · Phase 11 · Mobile and accessibility

22 December 2026 · feat/form-phase-11 · uncommitted from main 87816d2. Owner confirmed Phase 10 passed 57 tests and 10 acceptance checks, including the existing USD choices. Local validation complete. Real-device and reader acceptance remain open. No publication or Phase 12 work.

## Implementation

The [audit](accessibility-audit.md) maps defects to criteria, fixes and checks. The [owner checklist](acceptance.md) is the remaining gate.

- src/styles/{base,architecture,home,interiors,spatial,study}.css adjust wrapping, native menu flow, targets, text scaling and photographic contrast. Hybrid D fonts, photography, grid direction and Phase 08 motion files remain intact.
- src/pages/Architecture.tsx uses native card names. src/features/projects/{SpatialStudy.tsx,comparison.ts} reuse the existing range update to show the same before/after percentages in the instructions and accessibility description.
- src/pages/Consultation.tsx and src/features/consultation.ts list invalid fields and move focus directly to Edit on request. Moving focus is how the browser tells keyboard users which control receives their next keystroke. No additional storage, navigation, data transport or form submission. Approved budget options unchanged.
- tests/accessibility.spec.ts adds route and review regressions. tests/spatial.spec.ts adds assertions without removing existing checks. scripts/accessibility.mjs runs the audit and generates captures. Progress, roadmap, acceptance, handoff and this report record scope and evidence.

## Reproduction and tools

From C:/FORM run `npm run check`. Passed lint with warnings denied, strict TypeScript, 6 Node and 53 Chrome tests, production build and asset limits. Chrome smoke suite includes no-script, privacy, navigation and motion checks. Firefox and WebKit ran the layout matrix, not the Chrome-only smoke suite.

Run `node scripts/accessibility.mjs` after the build with AXE_PATH pointing to a trusted local axe.min.js, Chrome installed and Playwright Firefox/WebKit present. FIREFOX and WEBKIT can point to installed executable paths. The run used axe-core 4.14.1 from the existing npm cache under .artifacts/package. No dependency or lockfile changes. The local script fails on detected violations or geometry issues and prints incomplete rule IDs separately. Screenshots under .artifacts/phase11 cover every route at 320, 375, 768 and 1440 px, reduced motion and decoded images. Full-page capture height varies.

Playwright supplies keyboard, touch emulation and geometry checks. Axe adds semantic and contrast rules without runtime code. Browser accessibility trees and pixel sampling supplement incomplete rules. Lighthouse CLI was unavailable. No Lighthouse score, field INP, mobile throttling or three-run Lighthouse template series is claimed. No external scan or paid service.

## Comparable performance

Windows, headless Chrome 159.0.8154.108, local Vite production preview, same machine and scripts/measure.mjs at 87816d2 and after edits. No CPU or network throttling. Three fresh pages per route and width, 375×812 and 1440×900. Medians below, baseline → current. Frame column is the median of trial p95 intervals during 120 scroll steps. Local lab proxies only.

| Route and width | Transfer B | LCP ms | CLS | Frame ms |
|---|---:|---:|---:|---:|
| Home 375 | 198912 → 199091 | 120 → 196 | 0 → 0.00058 | 6.3 → 14 |
| Home 1440 | 667934 → 668113 | 220 → 288 | 0.0031 → 0.0031 | 6.3 → 12.7 |
| House of Light 375 | 200468 → 200676 | 148 → 200 | 0.00139 → 0.00139 | 18.1 → 14.4 |
| House of Light 1440 | 405778 → 405986 | 220 → 324 | 0.00265 → 0.00265 | 9.7 → 13.8 |
| Inquiry 375 | 47044 → 47246 | 140 → 144 | 0.02315 → 0.02317 | 6.2 → 9.8 |
| Inquiry 1440 | 47044 → 47246 | 156 → 192 | 0.02318 → 0.02948 | 6.4 → 14.4 |

All median LCP, CLS and frame intervals met 2500 ms, 0.1 and 16.7 ms. LCP increased on all six and five frame medians slowed. Inquiry desktop reached 17 ms p95 once. Two individual intervals exceeded 25 ms across current runs versus one at baseline. Variability and concurrent machine activity limit attribution. No continuous page work was added.

scripts/profile.mjs --trace on desktop Home, RTX 4060 Laptop, ten seconds down and back. Normal p95 15.7 ms with 9/1095 intervals over 16.7 ms. Reduced p95 14.8 ms with 3/1140 over. Renderer main maxima 6.92/5.42 ms and GPU main 13.25/13.51 ms. One reduced-mode Chrome utility task reached 288.65 ms. No attribution to a page animation.

Gzip JS 1,988 B and CSS 6,607 B. Fonts 35,232 B. Largest mobile and desktop plates 221,538 and 543,966 B. Largest estimated initial route Architecture 888,835 B versus 888,820 B. All below the unchanged [limits](architecture.md).

Ignored evidence in .artifacts includes verified11.txt, audit-final.txt, native-final.txt, zoom-final.txt, contrast11.txt, ax-final.txt, before11.log, perf-final.log and trace-final.log. Earlier exploratory runs include superseded failures.
