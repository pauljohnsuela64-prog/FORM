# Phase 03 · Cinematic homepage

Phase 02 was merged via PR #2 at 3a0990a. Phase 03 starts from that synchronized main revision on feat/form-phase-03. Owner accepted all 12 checks. Publication pending.

## Art direction
Hybrid D keeps Instrument Serif against ivory, bronze and charcoal. The header and numbered selectors frame one large photographic field. The open center of the entrance gives an immediate view through the facade. The text and skip link remain usable through the transition. A line drawing locates three illustrative views. It is a decorative diagram without measured floor plan data.

[Norm Architects](https://normcph.com/project/polene-flagship-store/) describes a material experience through light and proportion. Our essay follows the light from eaves to a curtain to timber. [John Pawson’s index](https://www.johnpawson.com/johnpawson-index) keeps project information consistent. FORM uses the same three fields on staggered previews. These are independent fictional studies sharing photographs with an illustrative montage. No built work or common site is claimed.

## Implementation
React still produces static HTML. Native details supplies the small-screen menu before scripts run, preventing a flash of expanded navigation. With scripts, Escape returns focus and leaving the menu closes it. Without scripts, use the visible facade, selected studies and consultation link. Six unfinished routes are labeled. Morning Room and Timber Fold reuse the sample template.

The latest requested image must finish [decoding](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode) before the picture, caption, credit, pressed state and plan marker change together. Abandoned decodes cannot update the interface. Page lifecycle aborts listeners and restores them on history return. At most two portal images remain mounted. No synchronization timer or application frame loop.

CSS transforms slide two panels out. A clipped reveal changes views. Native [view timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view) drive a 20px editorial entrance and 4% image drift. Unsupported browsers show complete static content. Reduced motion bypasses the entrance, reveal and drift. No pinning, timeline sequencing or virtual scrolling is needed, so GSAP, ScrollTrigger and Lenis would add weight without serving an unmet requirement. No 3D rendering.

## Reproduction
Run npm run check and then node scripts/measure.mjs with port 4359 free. This separate diagnostic uses installed Chrome through Playwright and Vite preview. It samples three fresh contexts per width at DPR 1, 375×812 and 1440×900, default motion, no throttling. It records Performance API transferSize, last LCP and accumulated unexpected layout shift after 1.8s. A synthetic 120-frame scroll samples requestAnimationFrame intervals. The wait and frame sampling exist only in the measurement script. The smoke test forces below-fold images to decode for screenshots, so its transfer log is not the cold-load baseline.

The Phase 02 page barely scrolls. Frame intervals reflect scheduling and machine load, not a GPU trace or measured FPS on phones. Short local samples cannot establish field vitals, INP or accessibility conformance. Check real devices before release.

## Local results · Chrome 159.0.8154.107
Medians across three runs, Phase 02 → Phase 03.

| Metric | 375px | 1440px |
|---|---:|---:|
| Transfer bytes | 126921 → 193652 | 396573 → 662674 |
| LCP ms | 120 → 144 | 104 → 188 |
| CLS | 0.00038 → 0.00046 | 0.00107 → 0.00310 |
| p95 frame interval ms | 6.3 → 22.8 | 6.3 → 25.5 |

Gzip JS 366 → 713 B, CSS 1153 → 2457 B, fonts unchanged 35232 B. Conservative homepage estimate 663451 B includes all previews. Build budgets pass. Initial mobile LCP varied from 76 to 716 ms. Phase 02 mobile CLS reached 0.162 once, final Phase 03 max was 0.00059. The 16.7ms frame goal is unverified. In six additional alternating desktop runs the median p95 was 26.5ms with effects and 25.4ms reduced. Disabling motion alone did not reliably fix pacing. Inspect on physical hardware.

## Final validation · Owner accepted 12/12

The runtime, images and scripts/measure.mjs were unchanged throughout validation. Rerun npm run check, node scripts/measure.mjs, node scripts/profile.mjs, node scripts/profile.mjs --headed and node scripts/profile.mjs --trace separately. The new diagnostic uses local Vite preview on 4368 with Chrome 159.0.8154.107, ANGLE D3D11 on NVIDIA RTX 4060 Laptop, GPU compositing enabled. Windows reported 165 Hz (6.06 ms nominal). No throttling or forced refresh flags.

### Unchanged benchmark
Three fresh contexts per width. Mobile median p95 was 14.4 ms (14.4–14.4) versus historical 22.8. Desktop was 14.4 ms (14.3–14.5) versus 25.5. Median transfer was unchanged at 193652 / 662674 B. Median LCP 168 / 208 ms, early CLS 0.00058 / 0.00290. Same build, so no optimization gain is claimed. LCP and shifts cover the early window only.

The original p95 index 113 is correct for 120 intervals. Its slow counter uses 25 ms, so the new diagnostic independently counts intervals above 16.7 ms. A requestAnimationFrame timestamp measures browser scheduling, not confirmed display presentation. Fixed frame count means different scroll velocity as cadence changes. Each step reads scroll height before scrolling ~20px. The initial 1.8s settle excludes the doorway and the benchmark does not exercise Thresholds.

### Same-content controls
Four fresh contexts per condition, alternating order, desktop DPR 1, 120 idle intervals then 120 scroll intervals. Scroll travel 2386px headless and 2378px headed due to browser geometry. Median of run p95 values in ms with min–max for scrolling. Last column counts all intervals over the unchanged 16.7ms target.

| Chrome | Effects | Idle p95 | Scroll p95 (range) | Over target / 480 |
|---|---|---:|---:|---:|
| Headless | Normal | 13.2 | 13.9 (13.6–14.8) | 10 |
| Headless | Reduced | 11.85 | 13.2 (12.7–14.5) | 5 |
| Headed | Normal | 13.9 | 14.0 (13.1–14.4) | 6 |
| Headed | Reduced | 14.05 | 14.35 (14.2–14.5) | 6 |

Idle medians per frame varied from 8.3 to 10.3 ms, already above the nominal refresh period. No stable headless penalty or consistent effects penalty emerged. The historical 25–26 ms is near four nominal periods, but these data cannot establish why that session stalled.

### Chrome DevTools Protocol traces
Two separate 10-second down-and-back captures per mode, instrumentation enabled. Normal p95 19.8 and 14.5 ms, reduced 14.8 and 16.3 ms. The first trace exceeded target. The second pair grouped RunTask durations by thread. Normal / reduced renderer main maxima 3.86 / 3.34 ms, animation-frame callback p95 0.47 / 0.51 ms, scroll layer p95 0.13 / 0.14 ms, raster maxima 0.88 / 0.87 ms. Normal style update p95 was 0.29 ms. No recurring Layout or Paint events were observed. GPU process main thread tasks peaked at 102.62 / 71.47 ms with 2 / 1 above 50 ms. These spans can include waiting and are not measurements of GPU execution. An unrelated utility thread also showed a long task. The first capture did not label the 87.92 ms task by thread. Browser scheduling and GPU process stalls are plausible contributors. No demonstrated page-side bottleneck warrants changing the approved effects. Individual frames still exceed target. Physical-device performance passed per owner.
