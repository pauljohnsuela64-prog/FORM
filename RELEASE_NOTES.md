# FORM v1.0.0 · Architecture and interiors

**Draft for the GitHub release editor.** FORM is a release candidate. Remove this status paragraph only after hosted validation and owner authorization. Insert the verified live link and exact commit in the publication record.

FORM is a fictional studio portfolio exploring how architecture changes with light, material and movement. Thirteen static pages bring together six project studies, illustrated floor plans and a private consultation exercise.

## Highlights

- Switch between facade, interior and detail in Thresholds. Browse work by building type and return to the same filter.
- Follow room notes, explore conceptual plans and compare drawings with a slider, keyboard or presets.
- Explore the fictional practice, services and team, then prepare a sample brief locally. No message is sent and no booking is made.
- Use native navigation, reduced motion and script-free alternatives. Build-time rendering keeps the essential content in the HTML.
- Review the [photography and font credits](docs/assets.md), [release evidence](docs/phase-13.md) and [operating instructions](docs/hosting.md) in the tagged repository.

## Compatibility and limitations

Locally tested in Chromium, Firefox and Playwright WebKit. Safari and VoiceOver remain deferred. Native cross-document transitions may be skipped by browsers. Automation does not establish full WCAG conformance. Photographs are independent visual references, not commissions by FORM. Use invented data only.

## Local use

With Node 24 and npm, use `npm ci` and `npm run dev` in a clean checkout. The default build protects previews from indexing. Use `npm run check` with Chrome installed for the main verification suite.
