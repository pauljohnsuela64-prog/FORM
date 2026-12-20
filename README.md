# FORM · Phase 07
An architecture and interiors studio foundation. Studio and sample project are fictional. Phase 01 Hybrid D was selected and published at 4254e2e. Phase 06 published. Review /projects/house-of-light/#plan and [Phase 07 evidence](docs/phase-07.md) before publication.

## Local review
Use Node 24, npm and Chrome. From C:/FORM run `npm ci`, then `npm run check`. The check chains Oxlint, strict TypeScript, Node unit tests, a static production build with size limits and Playwright smoke tests. Local tests use installed Chrome. CI installs Chromium. The tests use port 4317 and write ignored screenshots under .artifacts/.

Run `npm run dev` and open the printed local URL. This command builds once and serves dist via Vite preview. Restart after edits. Visit /projects/house-of-light/ directly with JavaScript disabled. Do not open the generated HTML through file URLs.

See [foundation](docs/phase-02.md), [acceptance](docs/acceptance.md), [progress](docs/progress.md), [roadmap](docs/roadmap.md), [architecture](docs/architecture.md), [assets](docs/assets.md), [glossary](GLOSSARY.md) and [handoff](docs/handoff.md).
The [Phase 01 review](review/index.html) still opens independently from disk. See [cinematic homepage and measurements](docs/phase-03.md).
