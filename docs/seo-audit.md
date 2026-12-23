# SEO and crawl audit · release candidate

## Current build contract

Use the [Phase 13 runbook](hosting.md) for live settings. A local production flag alone cannot enable real canonicals. Only verified Vercel production builds use the approved domain. The reserved local fixture is for generated markup tests only. Provider previews ignore the fixture flag. No real origin is recorded.

From C:/FORM in PowerShell run the following for local verification.

```powershell
$env:FORM_BUILD='fixture'
npm run build
npm run smoke -- tests/seo.spec.ts
$env:FORM_BUILD=$null
npm run build
```

## Output and verification

- The render loop is the single source for the sitemap, route paths and head elements. Thirteen static pages comprise Home, Architecture, Interiors, three practice pages, Inquiry and six studies. Only clean trailing-slash paths are canonical. Category queries and fragment targets use the parent document. Unlisted 404.html is always noindex.
- Production generates absolute canonicals, Open Graph URLs, title, description, image and alt, large-image Twitter cards and matching WebSite or WebPage JSON-LD. Existing licensed WebP photography supplies the share images. Project images follow the cover, practice images follow the page, and the remaining pages use illustrative studio imagery. Browser tests match the social text and JSON-LD to the document and request the local image by pathname. These are local payload checks. External crawler rendering, crop behavior, caches and WebP compatibility remain unverified.
- The text explicitly identifies fictional studies and profiles. No LocalBusiness, professional claims, address, ratings, offers, contact endpoint or consultation delivery claim. No answer data is interpolated into static metadata.
- Default output emits noindex and nofollow, a disallow-all robots file, no sitemap, no absolute social images, no canonical and no JSON-LD. Robots directives are not access control. An already-discovered URL may be listed if a crawler cannot fetch its noindex tag. Use private previews where available.
- The production robots file allows crawlers and references the generated sitemap. The route audit checks native destinations, fragment IDs, image decoding, page exceptions and console errors. The preview server uses Vite multi-page routing with a custom 404 document. Unknown studies, directories, HTML files and assets must return 404. A real host must honor this status independently.
