# Phase 01 | Direction review · 2026-12-17
Open [the local review](../review/index.html) in a browser. No server or installation. The review bar is disposable. Choose A, B or C, or append ?variant=b. Use 375 px on desktop to constrain the frame. On a phone the current viewport is used. House of Light, its schematic and the studio are fictional. The three images come from unrelated sources.

## Three approaches
| Study | Palette (paper / ink / accent / rule) | Layout and motion | Tradeoff |
|---|---|---|---|
| A · Folio | #F6F4EF / #20211F / #775139 / #BDBAB2 | 4:8 asymmetric spread. Serif title and diagram face the photograph. A slit opens near the entrance at 54% of the frame. | Recommended for a first visit. Context stays beside the image. Portrait crops can lose the garden. |
| B · Cinema | #161613 / #F6F4EF / #EDCBA0 / #615E56 | Full-width horizontal photograph, then two equal columns for credits and controls. Vertical reveal follows the roof edge. | Strongest sense of scale. Extreme landscape crops lose foreground. No visible plan. |
| C · Atlas | #E3E8DE / #192820 / #374F3A / #A3AE9F | Near-square plate left, sans title and numbered serif index right. Dissolve between selections. | Easiest direct comparison. Less emphasis on arrival. |

[John Pawson's index](https://www.johnpawson.com/johnpawson-index) uses consistent metadata across very different work. Atlas translates this into aligned rows with stable numbers. [Norm Architects' Polène story](https://normcph.com/project/polene-flagship-store/) describes light and tactile materials through a sequence of spaces. Folio pairs each plate with one observed detail. Cinema tests how much the image can carry alone. These interpretations build on [Phase 00 references](research.md). No source design or artwork copied.

## Component contract
- Spacing scale in px 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80. Vertical spread padding 4vh in A and C, 2vh in B. Desktop 12-column proportions with 4/2/6vw outer margins respectively for A/B/C. A uses a 4vw gap, C uses 3vw. At 721–960 simplify header and stack control numerals. At <=720 stack on a four-column full-span grid, 5vw edges, 16px gaps and 20px block padding. Cinema leads with image. Hide decorative schematic and retain numbered state.
- Instrument Serif regular gives A a narrow, high-contrast title at 8.8vw (76–180px) and B a smaller 5vw title. DM Sans regular supplies readable 16px/1.45 text and C's broad 7.6vw headline. Mobile headlines 15vw or 13vw in C, body 15px. Georgia and Arial fallbacks. Reserve 10–11px tracked capitals for short metadata only. Recheck at zoom before adopting. Working wordmark uses tightly spaced bold Arial.
- Use hairlines for grouping only. View selectors have 44px minimum height, heavier rule plus pressed state, and an additional arrow in Atlas. Round 44px previous/next controls wrap. Focus uses a 3px accent outline with 3px clearance. Preserve text and controls on solid surfaces. Supply descriptive alt, announce caption politely and keep keyboard focus in place.
- Crop to fill, preserve the entry axis and avoid placing copy on photography. Cinema shifts the exterior crop down. Get matched original plates before final alignment. The schematic is an original decorative locator, not a navigable floor plan.

## Motion and limits
One requested index controls the image, text, count, marker and selection. Decode the requested plate first. Only the latest request can update the view. Keep at most two mounted photos. No timer, scroll polling, animation completion dependency, canvas or render loop. CSS runs a 660ms reveal with cubic-bezier(.22,.65,.22,1) and up to 1.035 scale, or a dissolve in Atlas. Button feedback takes 180ms. The OS preference or review override disables both. This applies the COSMOS synchronization lesson without reproducing its scroll behavior.

Retain [performance budgets](architecture.md) and [WCAG 2.2 AA requirements](acceptance.md). Mobile hero <=350 KB, desktop <=600 KB, initial mobile <=1 MB, fonts <=100 KB. No autoplay or scroll interception. 720 and 1600px WebP candidates. Only the requested image loads. Local file sizes are evidence of asset weight only. Validate frame cost of clipping and all Web Vitals on production hardware later.

## Owner checks
1. At 1440 and 375 compare all three with the same plate. Check heading hierarchy, legibility, whitespace and crops for every view.
2. Choose Interior, Detail, then Facade. Try rapid reversals, arrow buttons, Tab, Enter and Space. Confirm count, caption and marker agree. Change direction while on Interior. The view should persist.
3. Toggle Reduce motion and repeat. Check instant changes, visible focus, 200% zoom and a real touch device. Confirm the provisional labels and [asset ledger](assets.md).
4. Record chosen direction, any borrowed elements, required changes and explicit Phase 01 acceptance. Phase 02 needs separate authorization.

Chrome local checks at 1440, 768, 375 and 320 CSS px found no horizontal overflow in any direction. Checked device-width toggle, keyboard Enter, rapid changes, two-image bound and reduced motion. Visual inspection led to wider Atlas rows and higher contrast Cinema controls. Physical devices, screen readers, zoom, cross-browser checks and field performance remain unverified.

## Owner decision
D — Hybrid accepted and published on main at 4254e2e. Use Folio warmth, Cinema image scale and Atlas navigation. Original review files preserved.
