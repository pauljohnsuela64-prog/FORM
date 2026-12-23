# FORM · v1.0.0 release candidate

FORM is a fictional architecture and interiors studio. Follow a threshold from a garden facade to a room detail, explore six conceptual studies and compare drawings using a slider or native controls. A sample consultation lets you prepare and clear a draft locally. Use invented data only. Nothing is sent or booked.

**Status** — Local release candidate. No live URL, hosted validation, Git tag or official release is asserted. [Owner review](docs/acceptance.md) · [Phase 13 report](docs/phase-13.md) · [Release draft](RELEASE_NOTES.md)

## Run locally

Use Node 24, npm and Chrome. In a clean checkout use `npm ci` to install the locked dependencies, then `npm run dev`. Open the printed loopback URL. This command builds once and serves dist. Restart after edits. Use `npm run check` for lint, strict types, unit tests, static generation with byte budgets and Chromium regression tests on port 4317. No API keys, database or mail provider are needed.

## Build modes

| Mode | Behavior |
|---|---|
| Default or provider preview | Protected metadata, noindex and nofollow, disallow, no canonical or sitemap. |
| Local FORM_BUILD=fixture | Reserved example origin for QA only. Never upload or publish this output. |
| Verified Vercel production | Requires the owner-confirmed HTTPS origin and the matching provider project domain. See the [runbook](docs/hosting.md). |

After fixture work unset FORM_BUILD and run `npm run build` again. Keep automatic Git deployments disabled. A fixture is not a production artifact.

## Test matrix

- Use `npm run smoke` against a completed build. Set FORM_CROSS=1 for Firefox and WebKit. Optional FIREFOX and WEBKIT values are existing executable paths. Unset FORM_CROSS before Chrome runs. Chromium CI uses its installed Playwright browser.
- For a local production-mode check run `FORM_BUILD=fixture npm run check` in Git Bash. Keep the same mode for separate smoke tests against that output.
- `node scripts/accessibility.mjs` requires local Chrome, Playwright Firefox and WebKit and a trusted local axe.min.js via AXE_PATH. Full-page evidence is saved in .artifacts/rc13/screens.
- `node scripts/lighthouse.mjs` uses LH_MODULES pointing at an existing node_modules containing Lighthouse and chrome-launcher. Audit the fixture to evaluate SEO. Run independently of the doorway repetition and performance profile.
- `node scripts/measure.mjs /inquiry/`, `node scripts/profile.mjs --inquiry` and `node scripts/profile.mjs --inquiry --trace` compare timing on mobile Inquiry. Omit --inquiry on the profile commands for desktop Home.

## Architecture and credits

React renders static HTML at build time. Vite bundles one CSS file and a small TypeScript enhancement script. Native links, material disclosures, paired drawings and a consultation worksheet remain available without JavaScript. See [architecture](docs/architecture.md), [source credits and font licenses](docs/assets.md), [hosted checks](docs/production-validation.md) and [closure gates](docs/closure.md). Photography illustrates fictional studies. No building authorship is claimed. Safari and VoiceOver validation remain deferred.
