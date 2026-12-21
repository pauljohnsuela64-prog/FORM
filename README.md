# FORM · Phase 08
Fictional architecture and interiors studies in the approved Hybrid D direction. Phase 07 published at c622ca8. Review [motion evidence](docs/phase-08.md) and [owner checks](docs/acceptance.md) before publication.

## Local review
Use Node 24, npm and Chrome. From C:/FORM run `npm ci`, then `npm run check`. The check chains Oxlint, strict TypeScript, Node unit tests, a static production build with size limits and Playwright smoke tests. Local tests use installed Chrome. CI installs Chromium. The tests use port 4317 and write ignored screenshots under .artifacts/.

Run `npm run dev` and open the printed local URL. This command builds once and serves dist via Vite preview. Restart after edits. Visit /projects/house-of-light/ directly with JavaScript disabled. Do not open the generated HTML through file URLs.

See [foundation](docs/phase-02.md), [acceptance](docs/acceptance.md), [progress](docs/progress.md), [roadmap](docs/roadmap.md), [architecture](docs/architecture.md), [assets](docs/assets.md), [glossary](GLOSSARY.md) and [handoff](docs/handoff.md).
The [Phase 01 review](review/index.html) still opens independently from disk. See [cinematic homepage and measurements](docs/phase-03.md).
