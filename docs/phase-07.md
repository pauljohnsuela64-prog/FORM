# Phase 07 · Spatial studies
Phase 06 merged in PR #6 at a51f62d. The existing feat/form-phase-07 branch matched local main and the fetched remote. Owner confirmed all 14 Phase 06 checks. Phase 07 awaits review.

## Experience
Follow Floor plan from any of the six project pages or three interiors entries. The #plan fragment opens a conceptual, unscaled diagram. The plan and ordered list use the same typed zone data and native fragment links. The selected heading receives focus and its corresponding 44px marker is highlighted. The diagram uses a 500 by 320 coordinate system. CSS scales the marker positions, while the touch targets stay fixed.

Compare concepts links to #transformation. Each pair uses the same drawing coordinates and a common baseline. The labels explicitly identify a fictional change. Existing project photography stays separate.

| Study | Illustrated change |
|---|---|
| House of Light | Add a projecting canopy and planting |
| Morning Room | Diffuse window light with linen and add seating |
| Timber Fold | Wrap the soffit in timber and reveal a light seam |
| Shadow Court | Recess the wall to cast a shadow |
| Grove House | Glaze the gable and raise the entry |
| Arc Pavilion | Repeat ribs through the arch |

The range value means the percentage of the earlier drawing shown at left. Before, Split and After set 100, 50 and 0. The range drives clipping, the divider, pressed buttons and spoken values together. Dragging uses the browser's range behavior with vertical panning enabled. All controls have a non-drag option. No animation loop, timing dependency or new library. Handlers share the shell abort signal. With scripts off, every zone remains reachable and both captioned drawings appear together. The interaction itself has no automatic motion.

## Reproduction
Run npm run check. Local screenshots are .artifacts/plan-{320,375,768,1440}.png and .artifacts/compare-{320,375,768,1440}.png. Run node scripts/measure.mjs /projects/house-of-light/ and node scripts/measure.mjs /projects/morning-room/ separately. See [owner checklist](acceptance.md).

Local npm run check passed lint, strict TypeScript, six Node tests, static build and 33 browser tests. The six new cases verify 18 destinations and both static states, mouse drag and keyboard range behavior at four widths with reduced motion, and an emulated Chrome touchscreen drag and tap. Physical-device checks, assistive technology and other engines remain open.

Chrome 159.0.8154.108 headless on local production preview, DPR 1, unthrottled, default motion. Medians across three fresh contexts per size. Early transfer, LCP and CLS sampled at 1.8 s. The 120-step scroll benchmark measures frame scheduling, not drag latency or physical display output.

| Project | Viewport | Bytes | LCP ms | CLS | Median p95 ms (range) |
|---|---|---:|---:|---:|---:|
| House of Light | 375×812 | 198418 | 124 | .00139 | 6.7 (6.5–6.7) |
| House of Light | 1440×900 | 403728 | 156 | .00265 | 6.5 (6.5–6.6) |
| Morning Room | 375×812 | 110578 | 128 | .00145 | 6.7 (6.6–6.8) |
| Morning Room | 1440×900 | 312974 | 160 | .00276 | 6.6 (6.5–6.7) |

Each mobile series included one interval over 25 ms. All median p95 results met 16.7 ms. JS gzip 1183 B and CSS gzip 5197 B, up 202 and 721 B from Phase 06. Fonts unchanged at 35232 B. No new image downloads. All build limits passed.
