# Performance investigation · Phase 12

Windows, Chrome 159.0.8154.108 headless, GPU compositing enabled on RTX 4060 Laptop. No field data or hosted URL. LCP measures when the largest visible item paints. CLS measures unexpected movement. TBT approximates loading-time main-thread blocking, not interaction latency. No field INP or p75 claim.

## What the evidence justified

- The original pages discovered DM Sans and Instrument Serif after CSS. A fresh Home probe saw the stylesheet start at 47 ms and the fonts at 126 and 129 ms. The local 375×812 DPR 2 probe saw font requests 82 and 85 ms behind the stylesheet. Preloading the two WOFF2 files with matching anonymous CORS brought both to the stylesheet's start in that probe. Font bytes stayed at 35,232. This moves work earlier and can compete with the cover. The measurements below show the net result.
- Practice images advertised 92vw while measuring 672 CSS px at 1280×900. Using the actual one- and two-column sizes selects the existing 720 px source at DPR 1 there. Transfer fell from 390,838 to 80,688 B for Studio, 513,514 to 181,604 B for Services and 544,266 to 111,836 B for Team. Higher densities can still select the wider plate. No re-encoding or change of crop. Check image sharpness on physical displays.
- One cold 375×812 DPR 2 visit to every route, 1.2 s after load without scrolling, peaked at Architecture 619,130 B in the final build. The separate conservative build estimate peaked at 891,148 B vs 888,835. Maximum mobile and desktop plate sizes were 221,538 and 543,966 B. Gzip client JS went from 1,988 to 2,037 B and CSS stayed 6,607 B. No budget changes.
- Baseline 1440×900 idle p95 ranged from 6.3 to 14.5 ms with normal motion and 6.2 to 14.5 reduced. Scrolling ranged from 6.2 to 14.4 normal and 6.3 to 16.1 reduced across four alternating trials. Large changes while idle rule out scroll work as the sole explanation. The ten-second normal trace showed a GPU main maximum of 77.06 ms, 20 GPU tasks over 16.7 ms, 11.01 ms renderer maximum and 0.51 ms p95 frame callback. The reduced run saw 16.07 ms maximum on GPU and 2.63 ms renderer maximum. Both frame p95s were 14.4 ms. A separate utility task reached 343.04 ms. These thread maxima cannot establish causation or the physical display cadence.
- The browser handles transform timelines, clipping, snapshot capture and compositing. No continuous JavaScript loop surfaced. Snapshot transitions occur on navigation, outside the steady scroll interval. No evidence justified removing the approved effects or pinning additional GPU layers. The normal and reduced traces and loading results must be interpreted separately.

## Lighthouse 13.9.1

Local production-mode fixture. Chrome with Lighthouse default mobile simulated throttling (150 ms RTT, 1638.4 Kbps, 4× CPU) and desktop preset (40 ms, 10240 Kbps, 1×). Three cold mobile navigations and one desktop per template. Studio represents the shared practice template. House of Light represents project studies. Each navigation uses Lighthouse's storage reset. All 24 audits returned Accessibility, Best Practices and SEO scores of 100. No disabled audits. Other local test workloads were active during part of this series. Final Firefox outgoing cancellation handling added 49 compressed JS bytes after this series. No direct comparison with Phase 11 Lighthouse is available.

| Template | Mobile performance trials | Median | Median LCP ms | Median CLS | Median TBT ms | Desktop performance | Desktop LCP ms |
|---|---|---:|---:|---:|---:|---:|---:|
| Home | 82, 99, 99 | 99 | 2002 | 0.00000 | 73 | 100 | 727 |
| Architecture | 99, 99, 98 | 99 | 2206 | 0.00000 | 63 | 99 | 859 |
| Interiors | 100, 99, 100 | 100 | 1675 | 0.00000 | 57 | 100 | 600 |
| House of Light | 100, 100, 99 | 100 | 1742 | 0.00000 | 49 | 100 | 640 |
| Studio | 100, 100, 99 | 100 | 1514 | 0.00000 | 62 | 100 | 618 |
| Inquiry | 100, 100, 99 | 100 | 764 | 0.00000 | 53 | 100 | 240 |

Home trial one scored 82, below the 95 goal, with TBT 685 ms and a 683 ms unattributed long task. The next two scored 99. An earlier series before the icon and keyboard changes had Home 98, 99 and 95. Do not treat the best trial as typical. Image delivery, critical dependency chains and render-blocking CSS remain opportunities flagged by Lighthouse. The small stylesheet is required for the first layout. Keeping it blocking avoids a flash of unstyled editorial content.

The runner uses existing npm-cached Lighthouse and chrome-launcher modules. Set LH_MODULES to the absolute node_modules folder containing both and run `node scripts/lighthouse.mjs` after building a configured fixture. This opt-in tool adds no dependency to the application. Default preview deliberately blocks indexing and should not be used to grade production SEO.

## Matched local comparison

Fresh Phase 11 build from d6fbfc3 and Phase 12 production fixture. Same scripts/measure.mjs, local Vite preview, Chrome, default DPR, no artificial throttling. Run `node scripts/measure.mjs` with /, /projects/house-of-light/ and /inquiry/ in order. Three cold pages per route at 375×812 and 1440×900. Wait 1800 ms, sample bytes and paint metrics, scroll 120 steps with requestAnimationFrame. Report the median of trial p95 intervals. Each set has 18 trials. Host scheduling and background activity are uncontrolled. See the trial CSV for the complete series.

| Route and width | Transfer bytes 11 → 12 | LCP ms | CLS | p95 interval ms |
|---|---:|---:|---:|---:|
| Home 375 | 199091 → 199712 | 180 → 176 | 0.00058 → 0 | 6.2 → 6.3 |
| Home 1440 | 668113 → 668734 | 188 → 280 | 0.0031 → 0 | 6.4 → 6.4 |
| House of Light 375 | 200676 → 201326 | 212 → 196 | 0.00139 → 0 | 14.4 → 6.3 |
| House of Light 1440 | 405986 → 406636 | 264 → 220 | 0.00265 → 0 | 12.5 → 6.3 |
| Inquiry 375 | 47246 → 47924 | 144 → 176 | 0.02315 → 0 | 14.1 → 16.6 |
| Inquiry 1440 | 47246 → 47924 | 196 → 136 | 0.02948 → 0 | 14.5 → 6.2 |

All six medians met the 2500 ms LCP, 0.1 CLS and 16.7 ms interval budgets. Every median CLS fell to zero. That is consistent with earlier font discovery. It does not establish causality. Home desktop LCP rose from 188 to 280 ms and mobile Inquiry rose from 144 to 176 ms. Each route transferred 621–678 more bytes for the measured page. Median frame p95 improved in three comparisons, stayed level in one and rose in two. Mobile Inquiry reached 15.5–16.7 ms, median 16.6. Two Phase 11 trial p95s exceeded 16.7 ms (20.5 and 22.7) and none did in Phase 12. Individual intervals above 25 ms fell from four to three. Cold Home mobile trial one took 1356 ms in Phase 12. No observations were discarded from either series.

## Ten-second rendering traces

Run `node scripts/profile.mjs --trace` and use the same command without --trace for alternating idle and moving trials. At 1440×900 Home the Phase 12 normal down-and-back trace measured 6.3 ms p95 with 3/1635 intervals above 16.7. Reduced motion measured 6.9 ms p95 with 4/1570 above. Frame callbacks had p95 of 0.53/0.46 ms. Renderer main maxima were 6.55/3.88 ms. GPU main maxima were 47.53/97.62 ms with two reduced-mode tasks above 50 ms. A Chrome utility thread reached 512.32 ms. The reduced trace is evidence that large GPU-thread outliers can occur even when decorative motion is disabled. No renderer or animation callback exceeded 50 ms. Elapsed scheduling outliers remain unresolved. These short traces cannot support a claim that scrolling is universally faster.

The trial series, traces and audit summaries are local evidence. Phase 11 baseline files are before12.log, beforetrace12.log and idle12.log under .artifacts. Phase 12 uses after12.log, trace12.log and verify12/.artifacts/lh-final.log. The supplemental DPR 2 comparison used an archived Phase 11 build without a 404 page on the new preview middleware, which logged missing favicon fallback errors for that older build. The independent matched benchmark used each revision's native preview configuration.
