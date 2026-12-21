# Phase 10 · Consultation experience

Local implementation on feat/form-phase-10 from 4459963. Phase 09 was published with 50 passing automated tests and 9/9 owner checks. Review the [owner checklist](acceptance.md) before publication.

## Interaction and design

A single questionnaire keeps seven answers together. Splitting the questions into separate steps would hide related choices and complicate editing and the script-free path. Three numbered fieldsets organize space, parameters and fictional contact details. Review, discard confirmation and completion use separate panels on the same document. The native Back action leaves the page. Use Edit brief to revise answers. No wizard history or focus trap.

Studio typography, warm paper, bronze rules and an original doorway drawing frame the brief. Existing Phase 08 page transitions and button feedback handle motion. No additional animation loop or package. /inquiry/ is reachable from the header, homepage, all service rows and all six project footers. The service list comes from the Phase 09 catalog. Links open a blank brief without passing context through URL parameters. USD bands and broad start windows are illustrative choices, with an undecided option. No estimates or availability are implied.

## Accessible validation and state

Consultation.tsx produces native fieldsets, labels, hints and buttons without a submit endpoint or form serialization. The client mounts consultation.ts with the existing AbortSignal. It keeps values in the controls, including when the panel is hidden. Review checks required service, nonblank scope, invented name and a browser-valid sample email restricted to example.com. The browser caps scope at 500 characters, preferences at 300, name at 60 and email at 80. The alert summarizes invalid fields. Inline messages use aria-describedby and aria-invalid. Focus moves to the first invalid control, then to panel headings on successful changes. Input rechecks flagged fields.

Review uses the value of a read-only textarea, so typed markup stays literal. Manual selection works without clipboard access or an email app. Keep editing retains answers. Clear answers and Finish demo erase the controls and review text. Completion explicitly confirms no transmission or booking. Without JavaScript, native fields and links remain usable as a worksheet, with no review, validation workflow or automatic clearing. Copy manually before leaving.

## Privacy boundary

The authorized model is a local fictional demo. There is no recipient, mail link, submission handler, storage, analytics or booking API. No answer is written to a URL or application log. Input autocomplete and spellchecking are disabled. Mount, discard, completion and pagehide cleanup clear the values in enhanced mode. Browser extensions, operating system keyboards, manual copies, screenshots and browser-managed restoration are outside application control. Only use invented data. Generated test evidence uses synthetic samples.

## Verification

npm run check passed Oxlint, strict TypeScript, 6 unit tests, production generation with budgets and 51 browser tests. Seven new tests exercise invalid and valid answers, keyboard focus, escaping, edits, touch cancellation, Back navigation, script-free controls and reduced-motion layouts. Existing assertions remain intact. Initial tests caught a navigation race and a no-script text locator issue. The tests now wait for the destination URL and inspect the visible noscript paragraph directly.

The Chrome request listener observed zero new requests during the tested post-load draft flow. URL, cookies and local/session storage remained unchanged or empty. A separate production scan verified ten content links and found no external destinations or form on the inquiry page and no common delivery or storage API calls in the built client. Remote CI, physical phones, screen readers and non-Chrome browsers remain unverified.

Ignored local evidence includes .artifacts/check10.txt and .artifacts/inquiry-{edit,review,complete}-{320,375,768,1440}.png. The 320 px review stresses an unbroken 500-character scope.

## Production budgets

Gzip JS 1220 → 1940 B of 120000. Gzip CSS 5831 → 6476 B of 35000. Fonts 35232 B of 100000. Mobile and desktop image maxima stay at 221538 and 543966 B of 350000 and 600000. The inquiry estimate went from 43975 B for the placeholder to 49313 B. Architecture remains largest at 888820 B of 1000000. Timber Fold totals 819557 B including inline SVG. No new image requests.

## Local performance

Fresh Phase 09 build → Phase 10 on Windows, unthrottled local Vite preview, headless Chrome 159.0.8154.108, DPR 1. Three fresh page contexts per route at 375×812 and 1440×900. Run node scripts/measure.mjs with /, /projects/house-of-light/ and /inquiry/ separately after building. Only the route allowlist changed. Early transfer, LCP and CLS sampled after 1.8 seconds. Then 120 frame-driven scroll steps. Medians shown, with ranges for the per-run p95. Inquiry previously had no comparable questionnaire.

| Page and width | Early transfer B | LCP ms | CLS | Frame p95 ms |
|---|---:|---:|---:|---:|
| Home 375 | 197549 → 198912 | 204 → 148 | 0.00064 → 0.00051 | 6.2 (6.2–6.3) → 12.2 (10.3–12.6) |
| Home 1440 | 666571 → 667934 | 260 → 220 | 0.00308 → 0.00310 | 6.3 (6.3–14.5) → 13.1 (12.8–13.7) |
| House of Light 375 | 199089 → 200468 | 156 → 180 | 0.00139 → 0.00139 | 6.2 (6.2–6.3) → 14.5 (14.4–14.5) |
| House of Light 1440 | 404399 → 405778 | 200 → 248 | 0.00265 → 0.00265 | 6.4 (6.3–12.3) → 14.1 (13.2–14.1) |
| Consultation 375 | 47044 | 144 | 0.02315 | 12.3 (12.1–12.5) |
| Consultation 1440 | 47044 | 212 | 0.02948 | 6.2 (6.2–14.2) |

Each median p95 passed 16.7 ms. All median LCP and CLS readings were below 2500 ms and 0.1. Two Phase 10 intervals exceeded 25 ms across the existing routes. The first mobile homepage LCP was 1172 ms. The comparison shows slower scrolling intervals on existing pages. Cadence varied substantially, including 6.2–14.2 ms on the same consultation viewport. No new continuous work was added.

A separate node scripts/profile.mjs --trace desktop home down-and-back pass over ten seconds found normal p95 14.3 ms (4 of 1044 intervals above 16.7) and reduced p95 14.1 ms (2 of 1026). Renderer main maxima were 2.77 and 3.39 ms. Frame callback p95 was 0.42 ms in both. One GPU main task reached 51.39 ms in normal mode. The trace cannot attribute it to a particular page effect. Physical validation remains important. See .artifacts/trace10.log and {before,beforeLight,home,light,inquiry}10.log.
