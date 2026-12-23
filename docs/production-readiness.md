# Phase 13 readiness checklist · planning only

No hosting target, live origin or release is approved by Phase 12.

- [ ] Obtain Phase 12 owner acceptance and separate Git authorization. Confirm branch, clean tree, accepted revision and rollback point.
- [ ] Confirm zero-cost hosting terms, approved HTTPS origin, redirect policy, asset rights, fictional disclosures and the continued local-only consultation. No live client submissions.
- [ ] Ensure previews keep FORM_BUILD unset. Confirm the production environment supplies FORM_BUILD=production and the approved bare HTTPS FORM_SITE_URL. Never publish the example fixture. Confirm non-production deployments also send a noindex response header when supported.
- [ ] Confirm build runtime and lockfile, clean dependency audit, strict types, all engine tests, deterministic output and asset budgets. Publish only the reviewed dist output after authorization.
- [ ] Configure directory index handling and custom 404.html with HTTP status 404. Check unknown assets and paths, direct loads, trailing slashes, canonical host redirects, MIME types and compression. Avoid SPA fallback. Revalidate unversioned CSS, JS and HTML on each release.
- [ ] Test HTTPS, cache behavior, deep links, native navigation, disabled JavaScript, privacy, reduced motion and mobile layouts on the approved host. Complete deferred Safari and VoiceOver checks or obtain explicit continued deferral.
- [ ] Verify real canonical URLs, social image rendering with approved crawlers, sitemap, robots and structured data. Recheck Lighthouse on hosted output. Lab measurements cannot establish field p75 or INP.
- [ ] Rehearse rollback and obtain explicit deployment and release approval. Only then record the release, verification and recovery instructions.

## Phase 13 status

The preceding Phase 12 planning list is historical. The active [owner checklist](acceptance.md), [deployment runbook](hosting.md), [hosted checks](production-validation.md) and [closure gates](closure.md) supersede it. Live hosting, rollback rehearsal and publication are unverified.
