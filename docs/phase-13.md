# FORM · Phase 13 release candidate report

**v1.0.0 · Local RC · 23 December 2026**
Branch feat/form-phase-13, uncommitted changes on ff94f131ed228ad944e5537ac83f43b6bb101ceb. Local main and GitHub PR #12 agree on the merged SHA. The central workspace resolves FORM to C:/FORM. The older handoff was superseded by this merge. Owner approved Gate 1. No release, tag, deployment or public URL is recorded.

## Implementation

- Version 1.0.0 in package.json and both root entries in package-lock.json. The package remains private. No dependency, motion, pricing, content or theme changes.
- vercel.json selects a static dist build, trailing slashes, revalidation, safe response headers and no automatic Git deployment. .vercelignore and .gitignore protect local records and environment files. The [hosting comparison](hosting.md) recommends Vercel Hobby only for eligible personal, noncommercial use. The repository is public and personally owned. Owner eligibility and the actual free account remain unverified.
- scripts/build.tsx and scripts/metadata.tsx separate protected previews from the reserved local fixture. Production requires provider production context, the owner-confirmed HTTPS origin, verification flag and matching project domain. Tests exercise both accepted and rejected configurations without using a real site. No origin was assigned. Provider verification must still happen outside the application.
- tests/release.test.ts and tests/seo.spec.ts cover versions, static configuration, environment boundaries and the existing crawl assertions. scripts/accessibility.mjs and scripts/lighthouse.mjs preserve earlier evidence by using .artifacts/rc13. scripts/profile.mjs adds mobile Inquiry profiling with the same sampling algorithm.
- README, [architecture](architecture.md), [asset credits](assets.md), SEO, readiness, acceptance, progress and handoff now reflect the RC. [Release draft](../RELEASE_NOTES.md), [hosted validation](production-validation.md) and [closure instructions](closure.md) are prepared for future owner decisions.

## Local verification

Windows, Node 24.17.0, npm 11.13.0, Vite 8.4.4. Chrome 159.0.8154.108, Playwright Firefox 162.0 and WebKit 27.2. Used local browser executables, axe-core 4.14.1 and cached Lighthouse 13.9.1. No installation or spend.

| Area | Observed result |
|---|---|
| Code | Oxlint with warnings denied, strict tsc, 8 Node tests. Existing tests and budgets retained. |
| Browser fixture | 58/58 Chromium, 58/58 Firefox and 58/58 WebKit. 174 browser executions, 58 distinct scenarios. The expanded positive origin test also ran in a separate Chrome SEO pass. |
| Doorway | 12/12 additional Chromium runs and 5/5 each on Firefox and WebKit. One worker, no retries. Native snapshot skipping remains possible under contention. |
| Accessibility | 68 Chrome axe scans without reported violations. Some contrast and accessible-name checks remain inconclusive. 468 geometry checks across 13 pages, six widths, two type scales and three engines. 52 screenshots at 320, 375, 768 and 1440 px. |
| Consultation | Invalid field focus, review, editing, discard, clearing, completion and Back tested. Sample-only answers, four approved USD brackets and Undecided. No answer requests, cookies, URL data or web storage during review. Native worksheet remains usable without scripts. |
| Crawl | Thirteen distinct routes, links and fragments, image decoding, metadata, share assets, sitemap, robots, structured data, console and real local 404 checks passed. A simulated Vercel preview with production variables retained noindex and disallow. A reserved example production origin failed the build as expected. |
| Repeatability | 39/39 fixture paths and SHA-256 digests matched in two separate build directories with the same installed toolchain. Production and full npm audits reported zero known vulnerabilities. No fresh install or remote CI claim. |
| Size | Gzip JS 2,037 B, CSS 6,607 B, fonts 35,232 B. Largest mobile/desktop plates 221,538/543,966 B. Maximum route estimate 891,148 B for Architecture, below 1,000,000 B. |

The suite exercises Thresholds, delayed or interrupted images, filters and history, six studies, room and plan links, slider alternatives, practice pages, native fallbacks, keyboard navigation, emulated touch and reduced motion. Real devices, Safari and VoiceOver are separate owner checks. No claim of WCAG conformance.

## Lighthouse

Local production-mode fixture using the reserved example domain only in metadata. Three simulated mobile navigations per template and one desktop with storage reset, default mobile and desktop presets. Studio represents the practice template and House of Light represents studies. All 24 results were 100 for Accessibility, Best Practices and SEO. Some runs overlapped functional and geometry tests. LCP and TBT in milliseconds.

| Page | Mobile performance | Median | Median LCP | Median CLS | Median TBT | Desktop performance | Desktop LCP |
|---|---|---:|---:|---:|---:|---:|---:|
| Home | 99, 99, 99 | 99 | 1966 | 0.00000 | 11 | 100 | 712 |
| Architecture | 99, 99, 99 | 99 | 2191 | 0.00024 | 0 | 100 | 815 |
| Interiors | 100, 100, 100 | 100 | 1664 | 0.00000 | 5 | 100 | 599 |
| House of Light | 100, 100, 100 | 100 | 1738 | 0.00000 | 21 | 100 | 628 |
| Studio | 100, 100, 100 | 100 | 1508 | 0.00000 | 0 | 100 | 609 |
| Inquiry | 100, 100, 100 | 100 | 758 | 0.00000 | 0 | 100 | 205 |

Images, request chains and render-blocking CSS remain diagnostic opportunities. A local score cannot predict live HTTPS, cold CDN, social platform fetches, field p75 or INP. The hosted checklist calls for a separate run.

## Mobile Inquiry investigation

On the unchanged 375×812 benchmark, three trial p95 frame intervals were 6.3, 6.2 and 6.4 ms, median 6.3 versus 16.6 ms in Phase 12. LCP 304/64/56 ms, median 64 ms, CLS zero and transfer 47,924 B. Desktop at 1440×900 returned p95 6.3/6.2/6.2 ms, median LCP 68 ms, zero CLS and the same transfer. No measured interval above 25 ms.

The new 375×812 profile alternated four normal and four reduced-motion trials. Normal scrolling p95 was 6.2–6.3 ms versus idle 6.2–6.5. Reduced scrolling was 6.3–6.4 ms versus idle 6.3–6.4. Ten-second down-and-back traces reported p95 6.4 and 6.3 ms with zero of 1,650 and 1,651 intervals above 16.7 ms. Maximum renderer tasks were 3.21/2.52 ms and GPU main maxima 20.72/2.84 ms. One normal GPU task exceeded 16.7 ms. Neither mode recorded a task above 50 ms on those threads.

The current trace reports Intel UHD Graphics. Phase 12 desktop profiling used an RTX 4060 Laptop GPU. The earlier mobile outlier did not recur. Similar idle and scrolling intervals and short renderer work provide no evidence for a redesign or animation removal. Hardware selection and scheduling prevent attribution of the difference to code. Check a real phone with its virtual keyboard open before release.

## Gate

The [owner checklist](acceptance.md) controls local acceptance. Waiting for approval of hosting and rights, rollback rehearsal, Git publication, live deployment, hosted checks, annotated tag and official GitHub release. Record actual deployment IDs and links only after verification. The project remains a release candidate until all publication evidence is recorded.

## Gate 1 follow-up · doorway verification

Owner approved local Gate 1. The subsequent publication check failed 57/58 in Chromium. The error context at tests/motion.spec.ts:88 showed House of Light loaded but the incoming pagereveal event had no ViewTransition. The test sets that diagnostic on a null object, before it can observe ready or animationstart. A longer assertion window cannot reconstruct that snapshot.

With the stock test the sixth run reproduced the failure (5/6). A pointer click after the collection entrance also started color, transform and translate transitions. Settling focus and activating by keyboard still failed runs 16 and 28 (28/30). Adding a source screenshot failed run 7 (29/30). Original actions with software rendering failed run 10 (29/30). All reported the same missing incoming transition. Separate diagnostic runs passed 24/24, 10/10 and 30/30. A narrower pageswap probe failed run 7 (29/30) and recorded an outgoing transition present but incoming absent. These are separate experiments, without retries. The recorded failure lies in the native handoff. The exact Chromium scheduling or cancellation reason remains unobserved.

Previously the only navigation opt-in arrived in the external stylesheet. The build now declares the same motion-gated @view-transition in the head, making eligibility available as the document is parsed. The animation, duration, fallback links and keyboard behavior remain unchanged. This removes one timing dependency. The measurements cannot prove a late stylesheet caused each skip. All temporary probes, browser flags and test edits were removed.

The unchanged test passed 30/30 with one local Chrome worker and zero retries. Reproduce after building with `npm run smoke -- tests/motion.spec.ts -g "keyboard route" --workers=1 --repeat-each=30 --retries=0`. Keep the five-second /doorway/ check. Local logs in .artifacts/door-investigation include pre, repeat, trace, final (screenshot experiment), software, swap and inline (corrected build).

### Local validation after correction

npm run check passed lint, strict types, 8 Node tests, static budgets and 58/58 Chromium tests. Firefox and WebKit passed 58/58 each, including keyboard, filtered history, interruption, reduced motion and native fallbacks. The accessibility script used a separate screenshot destination. 68 axe scans found zero violations, 468 responsive checks passed and 52 screenshots were saved. Incomplete contrast and name checks still require human review. Safari and VoiceOver remain deferred.

Chrome 159.0.8154.108, scripts/measure.mjs, three cold trials per viewport after the audit. Times in ms, all CLS zero.

| Page and width | LCP trials | Median | Frame p95 trials | Median | Transferred bytes |
|---|---|---:|---|---:|---:|
| Architecture 375 | 2624 / 116 / 72 | 116 | 14.6 / 6.3 / 6.2 | 6.3 | 348329 |
| Architecture 1440 | 228 / 208 / 172 | 208 | 6.3 / 14.4 / 6.4 | 6.4 | 888701 |
| House of Light 375 | 1064 / 256 / 132 | 256 | 6.2 / 6.3 / 19.2 | 6.3 | 201233 |
| House of Light 1440 | 196 / 180 / 240 | 196 | 14.5 / 14.6 / 11.7 | 14.5 | 406543 |

Medians met 2500 ms LCP, 0.1 CLS and 16.7 ms p95. Architecture mobile trial 1 exceeded LCP and House of Light mobile trial 3 exceeded frame p95. Three individual intervals exceeded 25 ms on that study at 375 px. The heaviest route estimate was 890437/1000000 bytes, gzip JS 2037 and CSS 6595 bytes. These local measurements do not establish field performance. Lighthouse above predates this change.

The standalone 404 now shares the inline rule. A second npm run check passed 58/58 Chromium and all earlier stages. All 14 HTML documents include the opt-in. SHA-256 comparison against the measured preview build showed only 404.html changed among 38 files. The 13 audited routes are byte-identical. The 404 follow-up was verified in Chromium only. Gate 1 approval does not authorize publication.
