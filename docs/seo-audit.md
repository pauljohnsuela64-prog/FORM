# Phase 12 SEO and crawl audit

## Build contract

Only the combination of `FORM_BUILD=production` and `FORM_SITE_URL` enables indexable output. The URL must be a bare HTTPS domain with optional trailing slash. The validator rejects credentials, paths, ports, query strings, fragments, IP literals, single-label hosts and common local suffixes. It checks syntax and does not verify DNS or domain ownership. Set neither value on preview deployments. A missing URL yields the protected preview even when production mode is requested. A malformed supplied production URL fails the build. Clear stale deployment artifacts before serving a different environment.

No live URL was supplied. Local verification used the reserved origin https://form.example.org, with requests served only by loopback. Never deploy or submit that fixture. Reproduce locally in a separate PowerShell session from C:/FORM with the following commands.

```powershell
$env:FORM_BUILD='production'
$env:FORM_SITE_URL='https://form.example.org'
npm run build
npm run smoke -- tests/seo.spec.ts
$env:FORM_BUILD=$null
$env:FORM_SITE_URL=$null
npm run build
```

## Output and verification

- The render loop is the single source for the sitemap, route paths and head elements. Thirteen static pages comprise Home, Architecture, Interiors, three practice pages, Inquiry and six studies. Only clean trailing-slash paths are canonical. Category queries and fragment targets use the parent document. Unlisted 404.html is always noindex.
- Production generates absolute canonicals, Open Graph URLs, title, description, image and alt, large-image Twitter cards and matching WebSite or WebPage JSON-LD. Existing licensed WebP photography supplies the share images. Project images follow the cover, practice images follow the page, and the remaining pages use illustrative studio imagery. Browser tests match the social text and JSON-LD to the document and request the local image by pathname. These are local payload checks. External crawler rendering, crop behavior, caches and WebP compatibility remain unverified.
- The text explicitly identifies fictional studies and profiles. No LocalBusiness, professional claims, address, ratings, offers, contact endpoint or consultation delivery claim. No answer data is interpolated into static metadata.
- Default output emits noindex and nofollow, a disallow-all robots file, no sitemap, no absolute social images, no canonical and no JSON-LD. Robots directives are not access control. An already-discovered URL may be listed if a crawler cannot fetch its noindex tag. Use private previews where available.
- The production robots file allows crawlers and references the generated sitemap. The route audit checks native destinations, fragment IDs, image decoding, page exceptions and console errors. The preview server uses Vite multi-page routing with a custom 404 document. Unknown studies, directories, HTML files and assets must return 404. A real host must honor this status independently.
