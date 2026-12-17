# Proposed architecture | Phase 00
## Decisions
| Tool | Decision and cost |
|---|---|
| Vite | Select for local development and static multi-page builds. Check runtime compatibility at setup. |
| TypeScript | Select strict checking for content records and relationships. Run a separate type check and validate unique slugs and references at build time. |
| React | Use for shared templates and stateful controls. Render HTML at build time and hydrate only interactive regions, meaning only controls needing behavior load React in the browser. Compare against plain DOM controls in Phase 02 if hydration exceeds budget. |
| GSAP + ScrollTrigger | Conditional choice for one coordinated scroll scene. Load together on eligible pages after demonstrating a CSS limitation and checking current license. No global animation engine required for static pages. |
| Lenis | Omit. Native scrolling keeps anchor, keyboard and history handling simple. |
| Motion | Omit. CSS covers control feedback and a second timeline system would duplicate work. |
| Three.js | Omit. SVG and aligned images meet the plan and comparison needs without a 3D asset pipeline or GPU scene. |

## Boundaries
Local typed content -> build check -> shared layouts -> static HTML per URL. Use a small Vite build step with React static rendering for project paths. Test direct loads on a static server. No client router, CMS, database or paid integration. Keep content separate from presentation and motion. Use real anchors and query parameters for filter history.

- /, /architecture/, /interiors/, /projects/{slug}/, /studio/, /services/, /team/, /inquiry/. A shared project template reads title, year, approved location, disciplines, sector, design brief, response, plates, optional spaces, plans and pairs. Never show empty controls.
- Media component outputs responsive AVIF/WebP and fallback, intrinsic dimensions, focal crops and credit. Prioritize only the first meaningful image. Defer below-fold images. No autoplay video.
- Plan uses SVG plus an ordered room list linking to the same headings. Comparison uses a labeled native range and Before/After buttons. Without scripts show both captioned plates.
- Inquiry v1 prepares a local email draft from name, reply address, scope and message. Explain the handoff before opening email. Offer copyable text and address if no mail app. Validate inline, keep values in memory only, avoid page URL parameters and logs. No automatic sending, availability promise or false success. Confirm recipient and whether actual delivery is required before Phase 10.

## Motion contract
CSS first. 160–220 ms focus-adjacent feedback with immediate visible focus, 450–700 ms reveals over 12–24 px. Keep first paint visible. Prototype a matched doorway transition using two bounded layers, transform and opacity. Map scroll distance to progress with [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) only on wide screens with motion allowed. Limit pinning to one viewport, never trap scroll. Use [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) to revert on breakpoint changes. Refresh after layout settles. Dispose listeners and timelines on teardown. Test fast reverse scrolling and restored history. Optional cross-document view transitions must fall back to normal navigation. Reduced motion removes pins, scrub, parallax and route animation. No loader or required choreography.

## Budgets per initial route
Cold mobile transfer through first viewport <= 1 MB including hero <= 350 KB (desktop hero <= 600 KB), compressed JS <= 120 KB including active enhancements, CSS <= 35 KB, fonts <= 100 KB. Prefer system faces if necessary. Measure production network bytes with cache off. Target 60 fps at 60 Hz, inspect a 10 s scroll trace for repeated frames over 16.7 ms and animation tasks over 50 ms. Cut effects first.
Target [Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds) at p75 separately for mobile and desktop, LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1. Report lab proxies separately until field data exists. See acceptance for tests.
