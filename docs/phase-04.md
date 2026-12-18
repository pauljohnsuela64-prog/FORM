# Phase 04 · Architecture collection
[PR #3 merge CI](https://github.com/pauljohnsuela64-prog/FORM/actions/runs/50262788347) passed at 67fc703. Started feat/form-phase-04 from clean synchronized main. Phase 05 requires both owner acceptance and publication.

## Design and research
[John Pawson's index](https://www.johnpawson.com/johnpawson-index) keeps identifiers consistent across work. [Studio X](https://www.thisisstudiox.com/projects) pairs photographs with sectors. FORM uses stable studio-wide numbers and captions with material choices. Alternating seven- and five-column images form a staggered spread. On small screens the same reading order becomes one column. Hybrid D type, palette and focus rings carry over. Hover zoom and a short six-pixel entrance are opt-in through the motion preference. No animation package or rendering loop.

## Content and behavior
The first three catalog entries remain the explicit homepage selection by number. Architecture filters by discipline before deriving categories. House of Light (01) and Grove House (05) are Houses. Shadow Court (04) and Arc Pavilion (06) are Pavilions. Morning Room (02) and Timber Fold (03) remain interiors. The gaps preserve catalog identity. Every study links to its existing static template with a short concept and materials. All are fictional.

Native buttons use stable labels and pressed states following [WAI button guidance](https://www.w3.org/WAI/ARIA/apg/patterns/button/). The count follows [status message guidance](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). One category at a time keeps links short. The URL is the selection source, so back, forward and reload work. All studies removes only the category parameter. Unknown values show zero results and a focus-restoring reset. Without scripts the server-generated index shows everything and hides controls. Browser page restoration uses the Phase 03 listener lifecycle.

## Evidence
npm run check passed Oxlint, TypeScript, six unit tests, build budgets and fourteen Chrome tests. No CI configuration or dependency changes. The local suite saves .artifacts/architecture-{320,375,768,1440}.png after decoding all previews. This screenshot step is separate from transfer measurements.

Chrome 159.0.8154.107 headless local Vite preview, DPR 1, no throttling, motion on. Three fresh contexts per viewport. Run node scripts/measure.mjs and node scripts/measure.mjs /architecture/ sequentially. Same workload on the original homepage before edits. Early LCP, CLS and transfer at 1.8 s, then 120 requestAnimationFrame scroll steps. Medians below, p95 range in parentheses.

| Route | Width | Transfer B | LCP ms | CLS | p95 ms |
|---|---:|---:|---:|---:|---:|
| Original home | 375 | 193652 | 140 | .00058 | 10.4 (10–13.3) |
| Current home | 375 | 194450 | 160 | .00064 | 6.3 (6.2–13.6) |
| Collection | 375 | 343164 | 132 | .00105 | 13.1 (6.3–14.1) |
| Original home | 1440 | 662674 | 184 | .00310 | 11.1 (10–11.2) |
| Current home | 1440 | 663472 | 220 | .00308 | 14.2 (13–21.2) |
| Collection | 1440 | 883536 | 160 | .01061 | 11.2 (10.7–12.4) |

Shared gzip JS 713 → 976 B, CSS 2457 → 2992 B, fonts 35232 B unchanged. Homepage transfer rose by 798 B. Worst estimated collection 884372 B includes every gallery image at its largest listed preview width. All medians met 16.7 ms. One desktop homepage run exceeded it. Individual first-run mobile LCP reached 1240 ms. These small local samples cannot certify field vitals, physical devices or assistive technology. Phase 04 remote CI pending publication.
