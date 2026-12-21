# Phase 08 · Advanced motion and page transitions

Local review against c622ca8. Phase 07 passed 39 automated and 15 owner checks. No new dependency, media, licensing change or route. Studio pages remain placeholders.

## Audit and changes

- Phase 01 Hybrid D and the doorway study set the direction. Review prototypes remain separate. Phase 02 static HTML, native anchors, AbortSignal cleanup and history restoration remain intact.
- Phase 03 Thresholds now retains the rendered caption, credit and pin on decode failure. A separate live status invites retry. Selecting the current view cancels outstanding intent. Only the latest decoded request can replace the scene.
- Phase 04 collection, Phase 05 project links and Phase 06 room index share short hover and focus feedback. Project crop inspection and reference apertures retain their own framing. Phase 07 plans and the comparison slider remain immediate, including when motion is enabled.
- Shared CSS uses 180 ms for feedback, 320 ms for shifts and collection entry, 560 ms for aperture reveals and cubic-bezier(.2,.65,.2,1) for spatial easing. Eligible same-origin document transitions dim the outgoing snapshot while opening the new page from the center. Hide the local door panels during the page reveal. The browser owns cancellation, scroll and history.
- Scroll progress drives a bounded 3% photographic shift with scale to 1.065, a 14 px editorial rise and inner crop drift. A wheel test caught stationary timelines caused by overflow hidden. Clipping without a local scroll container lets the photograph track the viewport. Hover uses the separate translate property to avoid conflicting with scroll transforms. No animation timers, frame loops, observers or input interception added.

## Compatibility

Browsers can skip snapshot transitions, including on interrupted navigation. Without cross-document View Transitions, regular document loads and local entrances work. Without view timelines or clipping support, the new scroll effects remain static. Reduced motion disables decorative animation. JavaScript off preserves CSS, native routes, the lead image, collection links, room notes and both drawings. Check physical touch, zoom, assistive technology and non-Chrome engines manually.

## Local measurements

Production Vite preview on Windows, headless Chrome 159.0.8154.108, DPR 1, no throttling. Same scripts and viewport sizes before and after. Three fresh contexts per row and version. Median early resource transfer in bytes, LCP in ms and CLS after 1.8 seconds. Then 120 animation-frame scroll steps. Frame column gives median of run p95 intervals in ms with range. Local diagnostics only.

| Route and viewport | Bytes 07 → 08 | LCP | CLS | Frame p95 |
|---|---:|---:|---:|---:|
| Home 375×812 | 196862 → 197283 | 136 → 140 | .000637 → .000583 | 6.3 (6.2–6.5) → 14.1 (13.3–14.5) |
| Home 1440×900 | 665884 → 666305 | 192 → 184 | .003075 → .003100 | 6.3 (6.2–6.4) → 14.5 (12.8–14.5) |
| House of Light 375×812 | 198418 → 198828 | 180 → 168 | .000629 → .001389 | 6.4 (6.3–6.6) → 12.4 (10.0–14.5) |
| House of Light 1440×900 | 403728 → 404138 | 164 → 204 | .002647 → .002647 | 6.5 (6.3–6.5) → 10.7 (10.2–12.2) |

All medians meet 16.7 ms, 2500 ms LCP and .1 CLS. One Phase 08 mobile case-study interval exceeded 25 ms. First mobile LCP samples were 1024 and 700 ms. An earlier Phase 07 desktop home pass had median p95 6.4 ms with one 17.9 ms run.

### Signature scene

One 10-second down-and-back homepage trace per mode at 1440×900, GPU compositing enabled on RTX 4060 Laptop. Normal p95 went from 6.4 to 13.5 ms (4 of 1616 → 1 of 1080 intervals above 16.7 ms). Reduced went from 14.5 to 14.8 ms (42 of 1268 → 36 of 1201 above). Normal renderer maximum fell from 4.64 to 2.92 ms, GPU main maximum from 55.27 to 13.08 ms and frame callback p95 from .47 to .37 ms. Layout tree update p95 was .43 ms. The slower measured cadence merits device review. These traces do not isolate a single cause.

Four additional alternating runs per mode with scripts/profile.mjs measured idle then scrolling p95. Median idle was 9.65 ms normal and 9.95 ms reduced. Median scrolling was 11.5 ms normal (10.1–17.4) and 10.5 ms reduced (10.0–18.7). Even idle intervals exceeded the earlier Phase 07 scrolling median. Both modes had one over-budget run. No change to the benchmark or limits.

### Production limits

Gzip JS 1183 → 1220 B of 120000, gzip CSS 5197 → 5570 B of 35000. Fonts 35232 B of 100000. Largest mobile and desktop plates 221538 and 543966 B of 350000 and 600000. Build estimates include raw serialized HTML with inline SVG, compressed bundles, fonts and route-specific image allowances. Largest overall /architecture/ 886784 → 887194 B. Largest plan page /projects/timber-fold/ 817472 → 817882 B. Both below 1000000 B. These estimates differ from observed early transfer.

## Verification and review

`npm run check` passed lint, strict TypeScript, 6 unit and 38 browser tests, production generation and budgets. Five new tests cover failed decode and retry, interrupted scenes, reverse scroll and resize, live motion preference, navigation snapshot detection and keyboard history, emulated touch and script-free links. For repeat runs after building, use `node scripts/measure.mjs /`, `node scripts/measure.mjs /projects/house-of-light/`, `node scripts/profile.mjs` and `node scripts/profile.mjs --trace` separately.

See [acceptance](acceptance.md). Local ignored .artifacts contains motion-{320,375,768,1440}.png, motion-{375,1440}.webm, check8.txt, home8.log, light8.log, profile8.log and cadence8.log. Recordings are illustrative and separate from benchmarks. Phase 09 remains blocked until acceptance and publication.
