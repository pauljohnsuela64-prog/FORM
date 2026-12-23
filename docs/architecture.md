# FORM architecture · v1.0.0 release candidate

React renders typed templates to static HTML in scripts/build.tsx. Vite bundles CSS and the small TypeScript entry in src/client.ts. Enhancements attach to existing HTML and clean up on pagehide. Restored pages remount on pageshow. The build checks content relationships and byte budgets before acceptance. Node 24 is required only for builds and tooling.

## Boundaries
Local typed content -> build check -> shared layouts -> static HTML per URL. Use a small Vite build step with React static rendering for project paths. Test direct loads on a static server. No client router, CMS, database or paid integration. Keep content separate from presentation and motion. Use real anchors and query parameters for filter history.

- /, /architecture/, /interiors/, /projects/{slug}/, /studio/, /services/, /team/, /inquiry/. A shared project template reads title, year, approved location, disciplines, sector, design brief, response, plates, optional spaces, plans and pairs. Never show empty controls.
- Responsive WebP sources use local size variants, CSS crops, alt text and credit. Prioritize only the first meaningful image. Defer below-fold images. No autoplay video.
- Plan uses SVG plus an ordered room list linking to the same headings. Comparison uses a labeled native range and Before/After buttons. Without scripts show both captioned plates.
- Phase 10 uses a local consultation demonstration. A single static questionnaire keeps sample answers in native controls. TypeScript validates, prepares a selectable plain-text draft, switches panels and clears answers. No recipient, email app, submission, appointment, URL encoding, logs or persistent storage. The owner has not authorized delivery. See [Phase 10](phase-10.md).

## Motion contract

Native anchors own navigation and history. A 560 ms CSS doorway and optional cross-document View Transitions preserve visible content when interrupted. Supported view timelines drive transforms inside cropped frames. Reduced motion removes decorative movement. No hydration, scroll hijacking, GSAP runtime or animation loop. A pageswap handler handles the outgoing InvalidStateError seen when Firefox hides a page. Other errors propagate.

## Hosting boundary

The build produces 13 route index documents plus a noindex 404 page. The verified Vercel production mode emits canonical, social, sitemap and JSON-LD fields. The default mode protects previews. A reserved, local-only fixture exercises the production markup. See [deployment configuration](hosting.md) and [SEO](seo-audit.md). The front end contains no delivery endpoint, analytics SDK or secret.

## Budgets per initial route
Cold mobile transfer through first viewport <= 1 MB including hero <= 350 KB (desktop hero <= 600 KB), compressed JS <= 120 KB including active enhancements, CSS <= 35 KB, fonts <= 100 KB. Prefer system faces if necessary. Measure production network bytes with cache off. Target 60 fps at 60 Hz, inspect a 10 s scroll trace for repeated frames over 16.7 ms and animation tasks over 50 ms. Cut effects first.
Target [Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds) at p75 separately for mobile and desktop, LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1. Report lab proxies separately until field data exists. See acceptance for tests.
