# FORM hosted validation · pending

Complete only on the owner-approved deployments. No row is pre-approved. Record actual preview and production URLs, deployment IDs, UTC time, Git SHA, operator, devices, browser versions, environmental settings, evidence and defects. Never store credentials or answers.

- [ ] Verify account, project, free-plan eligibility, allowed quotas, approved ownership and domain. Match the reviewed commit, Node 24.x, lockfile, build output and asset rights. Confirm the rollback rehearsal record and first-launch failure plan.
- [ ] Preview responses have noindex and nofollow in HTML, noindex in the generated preview URL header, robots disallow and no sitemap or canonical. Preview aliases do not expose indexable copies.
- [ ] On production verify valid HTTPS and HTTP redirect, one preferred hostname, trailing slashes, query preservation, no loops and no mixed content. Check alternate domains and direct hard refresh.
- [ ] Open /, /architecture/, /interiors/, /studio/, /services/, /team/, /inquiry/ and the six study paths under /projects/ for house-of-light, morning-room, timber-fold, shadow-court, grove-house and arc-pavilion. Verify 200 responses with correct page headings. Unknown study, missing directory, HTML and image must finish with status 404. The custom error page has noindex and a working home link.
- [ ] Compare canonical, Open Graph, Twitter and JSON-LD fields with the exact approved origin. No example, local or preview origins. Confirm 13 distinct absolute sitemap entries, production robots allowance, no accidental noindex on canonical pages and clean filtered canonicals. Check real share image fetches, attribution and crop with owner-approved tools only.
- [ ] Verify CSS, script, WebP, WOFF2, SVG data icon and license texts. Check MIME, security headers, compression on text responses, revalidation and no stale files after a reload. No console errors, missing assets, answer endpoints, tracking or cross-origin media.
- [ ] Exercise Thresholds including interruption, filter and Back, room details, every plan marker, range arrows, presets, touch, no-script drawings and native navigation. Confirm keyboard skip, menu Escape, focus outlines, 320 px, landscape, 200% text, 400% zoom and reduced motion.
- [ ] Use only invented data to validate errors, review, edit, discard, finish and return. Verify USD options and cleared values after navigation. Confirm no answer in network requests, cookies, URL or storage. Disable scripts and check the editable worksheet without delivery controls.
- [ ] Repeat hosted Lighthouse mobile and desktop, crawl, accessibility and performance checks. Prioritize mobile Inquiry and real-device scrolling. Record outliers and test conditions. Real-user p75 LCP, INP and CLS remain unknown without field evidence. Safari and VoiceOver are deferred. Perform them or explicitly record continued owner deferral before release.
- [ ] Obtain owner acceptance of hosted evidence. Verify the approved annotated tag, GitHub release, asset attribution, links and rollback target before closing the project.

## Read-only HTTP probes after approval

In Git Bash, set SITE to the verified origin without a trailing slash. Run these against preview and production separately. Inspect all response headers and the final status. The slashless path should redirect and the missing path must never become a successful homepage.

```bash
: "${SITE:?Set SITE to the approved origin}"
for path in / /architecture /architecture/ /projects/house-of-light/ /projects/unknown/ /assets/missing.webp /style.css /client.js /robots.txt /sitemap.xml
do
  curl --compressed -sS -L -D - -o /dev/null "$SITE$path"
done
curl -fsS "$SITE/robots.txt"
```

Compare page source and network traffic in a fresh browser profile. A successful response alone does not prove content, cache behavior or accessibility.
