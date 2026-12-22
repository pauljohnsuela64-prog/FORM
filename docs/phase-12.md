# FORM Phase 12 · Performance, SEO and testing

22 December 2026 · feat/form-phase-12 from d6fbfc3 · local only. Phase 11 was merged after 59 automated tests, 68 axe scans, 468 responsive checks and 10 owner checks. Safari and VoiceOver remain deferred. No publication or Phase 13 work authorized.

## What changed

| Files | Purpose |
|---|---|
| scripts/build.tsx, scripts/metadata.tsx, assets/favicon.svg | Shared static metadata, strict origin checks, robots, sitemap, 404, preload both local fonts and embed the icon to avoid late requests. |
| vite.config.ts, tsconfig.json | Use multi-page preview routing, serve a real 404 for missing paths and include the configuration in strict type checking. |
| src/components/primitives.tsx, src/pages/Practice.tsx | Match the image hint to the actual practice grid. Give shared links an explicit zero tab index to preserve keyboard access on Windows WebKit. |
| src/client.ts | Handle the outgoing browser snapshot cancellation observed on Firefox. No animation loop, client-side router or answer persistence added. |
| scripts/lighthouse.mjs, scripts/accessibility.mjs | Run free local Lighthouse audits using existing tooling. Keep Phase 12 screenshots separate. |
| playwright.config.ts, tests/motion.spec.ts, tests/spatial.spec.ts, tests/consultation.spec.ts, tests/seo.spec.ts | Cross-engine configuration, snapshot lifecycle checks, platform input adapters and four new regressions for origin validation, crawl integrity, missing paths and approved USD options. |
| docs/phase-12.md, performance.md, seo-audit.md, production-readiness.md, acceptance.md, progress.md, roadmap.md, handoff.md | Findings, evidence, acceptance and readiness. The central FORM brief and ignored local record track the same gate. |

No manifest, lockfile or production dependency changes. The approved Phase 01 direction, Phase 08 motion CSS, photography, project content and Phase 10 prices remain intact.

## Verification

- `npm run check` on the production fixture passed lint with warnings denied, strict TypeScript, 6 Node tests, production build and budget checks, then 57 Chrome tests. The same 57 browser cases passed on Firefox and WebKit (114/114). These are 63 unique checks and 177 test executions across the three engines before dedicated repetitions. Built twice with Node 24.17.0 and Vite 8.4.4. SHA-256 matched all 39 files. `npm audit --omit=dev` returned zero known vulnerabilities at check time. No fresh package installation, dependency upgrade or remote CI.
- Run `npm run smoke` for Chrome or set FORM_CROSS=1 and run `npm run smoke -- --project=firefox --project=webkit`. FIREFOX and WEBKIT can specify existing executable paths. Used Chrome 159.0.8154.108, Firefox 162.0 (Playwright build 1586) and WebKit 27.2 (2405) on Windows. Playwright's default browser revisions were unavailable. Firefox uses a phone-sized viewport with touch enabled because it lacks isMobile emulation. Native CDP drag stays in Chromium. Firefox and WebKit exercise touch taps and the same range endpoint. All engines also drag with a mouse and test keyboard alternatives.
- The test matrix covers Thresholds selection, decode failure and interruption, reduced motion, filters, empty recovery and history, all studies and credits, room disclosures, plans, comparisons, practice, review, correction, clear, discard, Back and JavaScript-disabled alternatives. No answer requests, persistent storage, cookies or URL changes during review. The four existing USD brackets and Undecided are asserted. The default preview separately passed all 11 SEO and consultation browser cases.
- The custom 404 initially intercepted valid HTML before Vite rendered it. Passing existing HTML through restored normal routes. A late favicon request initially broke the empty request assertion. The small SVG is now embedded. No test exception was added. A 30-second Firefox selection timeout during concurrent runs did not recur in the full verification. An early WebKit keyboard failure reproduced with Tab and Alt+Tab skipping anchors. Explicit tabIndex 0 on shared links restored the original assertions.
- axe-core 4.14.1 from the local cache, 68 Chrome scans without reported violations. Three-engine geometry matrix passed 468 checks including 200% root text, 320 CSS px and landscape. 52 full-page images at 320, 375, 768 and 1440 px in .artifacts/phase12. The first scan overlapped a rebuild that removed dist temporarily. That run was invalid and the matrix was rerun on stable output. This matrix predates the inline icon and Firefox cancellation handler, neither of which changes rendered content. Final 400% Chromium zoom and script-free keyboard/text spacing sweeps covered all 13 routes. Accessibility automation cannot establish full WCAG conformance.
- The two pre-existing design fonts, stills, reading order, slider percentage feedback and original motion vocabulary remain. No upload to a social validator, public crawl, deployment, commit or push.

## Motion investigation

The source collection enters over 320 ms. The browser may skip the subsequent cross-document snapshot. A single animation list taken at ready was insufficient for diagnosis. A 14-navigation probe initially showed the expected doorway. During a full run, pagereveal arrived with no transition object. The absence of an incoming snapshot explains why waiting five seconds for its name did not help. No evidence showed that the CSS keyframes were missing.

The regression now foregrounds the page, observes source reveal, waits for fonts, the finite card animations and two rendering frames, then performs real navigation. The assertion still requires the named doorway animation on supporting engines. It records actual pseudo-element animationstart as well as the ready snapshot and reports missing or rejected transitions. Chromium uses one worker. No retries, sleeps in the assertion, synthetic animation or unconditional success. A first isolated batch passed 12/12, yet a later stress batch overlapping Lighthouse missed two of twelve transitions. Final one-worker repetitions passed 12/12 on each of Chrome, Firefox and WebKit (36/36). Chrome was isolated from Lighthouse and other browser runs. See .artifacts/chrome-isolated12.log and isolated12.log. Browser snapshot availability under contention remains a limitation. Ordinary links and history must work even if snapshots are skipped.

A separate Firefox probe with 900 ms between pages showed outgoing pageswap.ready rejecting with InvalidStateError when the old document became hidden. Its finished promise and the incoming ready and finished promises resolved. Reduced motion created neither snapshot. The application now handles this specific error class on the outgoing promise and rethrows other errors. The normal-motion crawl now passes without filtering console messages.

See [performance](performance.md), [SEO audit](seo-audit.md), [owner acceptance](acceptance.md) and [future readiness](production-readiness.md).
