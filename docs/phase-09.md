# Phase 09 · Studio, services and team

Base 6633842, Phase 08 published through PR #8. Owner confirmed 11/11 checks. Local draft copy and fictional bios need explicit owner review.

## Editorial decisions

One shared spread pairs a short introduction with a licensed reference image. A numbered sequence follows the same reading order on desktop and mobile. Studio follows a walk, a day on the plan and a construction detail. Services pairs architecture with House of Light, interiors with Morning Room and material studies with Timber Fold. Each links to the existing unfinished inquiry destination. Team follows one window seat through the eyes of three fictional contributors. No portraits, real-world affiliations or professional claims.

The typed content in src/content/practice.ts feeds Practice.tsx at build time. The static shell supplies headings, links and responsive photos. Phase 08 CSS handles the aperture, exit motion and native page changes. No new client logic, assets, dependencies or service integrations. The build includes the full 1600 px image allowance for each new route. Only the benchmark route allowlist changed.

## Review

Run `npm run check` and `npm run dev` separately. Review /studio/, /services/ and /team/ using [owner checks](acceptance.md). Screenshots in the ignored .artifacts directory use {studio,services,team}-{320,375,768,1440}.png. Physical touch, assistive technology, other engines and remote CI remain unverified. Inquiry remains a placeholder until Phase 10 is authorized.

## Verification

The initial test reproduced the unfinished Studio page. Six new tests cover four widths, image decoding, reduced motion, disclosures, keyboard navigation without scripts and the service destinations. The existing doorway assertion intermittently missed a native transition at default parallelism. Waiting for the source animation did not resolve it, so that experiment was reverted. Playwright now limits concurrent workers to two. The original motion test is unchanged. The final npm run check passed lint, strict types, production budgets, 6 unit and 44 browser tests. Two extra repetitions of the practice and motion suites passed 22/22. Timing sensitivity remains possible. Static HTML inspection confirmed all 51 local route links across the three pages and h1, h2, h3 heading order.

Production estimates in bytes include Studio 436199, Services 559476 and Team 589586. Architecture remains largest at 887455 of 1000000. Timber Fold includes inline SVG at 818147. JS gzip stayed 1220 of 120000, CSS gzip rose from 5570 to 5831 of 35000. Fonts stayed at 35232 of 100000. The largest image variants stayed at 221538 of 350000 mobile and 543966 of 600000 desktop.

## Measurements

Fresh Phase 08 production baseline at 6633842 → Phase 09. New routes have no comparable prior content. Windows, headless Chrome 159.0.8154.108, DPR 1, local Vite preview, no throttling. Run `node scripts/measure.mjs /studio/` after building, substituting the other paths one at a time. Three fresh page contexts per viewport (375×812 and 1440×900), 1.8 seconds of initial loading then 120 frame-driven scroll steps. Medians below. Parentheses show ranges of run p95 values.

| Page and width | Early transfer B | LCP ms | CLS | Frame p95 ms |
|---|---:|---:|---:|---:|
| Home 375 | 197283 → 197549 | 176 → 188 | 0.00058 → 0.00051 | 13.5 (13–13.6) → 9.8 (6.3–10.1) |
| Home 1440 | 666305 → 666571 | 216 → 236 | 0.00310 → 0.00308 | 13.9 (12–14.4) → 6.5 (6.5–6.6) |
| House of Light 375 | 198828 → 199089 | 236 → 168 | 0.00139 → 0.00139 | 14.3 (13.9–14.6) → 6.4 (6.2–6.5) |
| House of Light 1440 | 404138 → 404399 | 304 → 224 | 0.00265 → 0.00265 | 13.6 (12.9–14.4) → 10.8 (10.3–13.6) |
| Studio 375 | 125798 | 148 | 0.00084 | 6.5 (6.2–8.3) |
| Studio 1440 | 435948 | 204 | 0.00479 | 6.5 (6.4–6.6) |
| Services 375 | 226833 | 140 | 0.00083 | 6.5 (6.4–6.6) |
| Services 1440 | 558743 | 204 | 0.00304 | 6.4 (6.3–6.4) |
| Team 375 | 156912 | 152 | 0.00084 | 13.3 (10.6–14.3) |
| Team 1440 | 589342 | 228 | 0.00305 | 12.9 (12–14.4) |

All medians met 16.7 ms, LCP 2500 ms and CLS 0.1. Across Phase 09 there were four individual intervals above 25 ms on the two existing routes, none on the three new routes. Headless timing varied between runs. Lower intervals cannot establish a causal speedup. Confirm smoothness on real devices.
