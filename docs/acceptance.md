# Acceptance
## Manual Phase 00 gate
1. In Git Bash run the following from the central workspace. Expect form's brief, /c/FORM, main with no commits, planning files and a Phase 00 handoff.
   
       cd /c/PolPol-AI-Workspace
       bash scripts/agent.sh plan project form
       cat projects/form/brief.md
       bash scripts/project.sh locate form
       bash scripts/project.sh inspect form
       bash scripts/memory.sh resume project form
       git -C /c/FORM status --short --branch

2. Read research, architecture and all fourteen roadmap entries. Confirm the guided sequence plus direct browsing, provisional studio content, asset rights policy, zero-cost delivery and email draft assumption. Record changes or acceptance before Phase 01.
3. Confirm planning files only, no packages, publication or commits. No browser demo exists at this gate.

## Future verification
Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Test 320, 375, 768, 1024 and 1440 CSS px, landscape, 200% text size and 400% zoom reflow. No clipped text or sideways page scroll. Check current Chromium, Firefox and Safari including touch devices. Record unavailable coverage.
- Tab through skip link, navigation, filters, room links, comparison, inquiry and back. Verify logical order, visible unobscured focus, Escape and focus return for overlays. No hover-only or drag-only action. Aim for 44 px targets, minimum 24 px.
- Check headings, landmarks, image descriptions, decorative empty alt, accessible names, filter announcements and errors with NVDA and VoiceOver. Verify 4.5:1 text, 3:1 large text and UI contrast. Never rely on color alone.
- Repeat with reduced motion, disabled JS and slow images. Check native links and static alternatives. Run automated accessibility scans alongside manual testing.
- Test content validation, filter state and draft formatting with fixtures. Smoke test production deep links and a complete browse-to-inquiry path. Run three cold Lighthouse mobile trials per template, report median LCP and CLS, inspect interaction traces and compare bytes against architecture. Record device, throttle settings, failures and retests.

## Phase 02 manual gate
- [ ] Run npm ci and npm run check with Node 24 and Chrome. Verify all nine tests and size checks.
- [ ] Run npm run dev. Review / and /projects/house-of-light/ at 320, 375, 768 and 1440px. Check Hybrid D crops, fonts, disclosures and footer.
- [ ] Use keyboard skip link, Menu, Escape and all six links. Check focus return, active page and unfinished labels.
- [ ] Check browser zoom, OS reduced motion and direct sample route with JavaScript disabled.
- [ ] Confirm original review/index.html still works and no cinematic sequence is included.
- [ ] Record owner acceptance. Verify separate authorized publication before Phase 03.

## Phase 03 manual review · Accepted
Owner confirmed all 12 checks, including physical-device performance.

- [x] Hybrid D homepage composition
- [x] Doorway entrance
- [x] Facade, Interior and Detail selection
- [x] Rapid switching and reversal
- [x] Photograph, caption and locator synchronization
- [x] Scroll transitions and photographic parallax
- [x] Three selected work links
- [x] Mobile menu and keyboard access
- [x] Reduced motion and JavaScript-disabled navigation
- [x] Physical-device performance
- [x] Fictional-project disclosures
- [x] Approved for publication

Publication remains a separate action. Phase 04 stays blocked until publication is verified.

## Phase 04 · Owner review
- [ ] Check the 320, 375, 768 and 1440px spreads, type, crops and visible fictional labels.
- [ ] Filter Houses and Pavilions by keyboard and touch. Confirm counts 2 / 2 and All studies 4.
- [ ] Reload or share /architecture/?category=houses. Verify back and forward, then test ?category=removed and Reset filter.
- [ ] Follow all four cards. Confirm correct sample title, credit and return navigation.
- [ ] Test reduced motion, focus visibility, zoom, screen reader count and unfiltered no-script access.
- [ ] Recheck homepage Thresholds, physical scrolling and the measurements in docs/phase-04.md.
- [ ] Record owner acceptance. Verify publication separately before Phase 05.

## Phase 05 · Owner confirmed 13/13, published at f67f69f
- [x] Open /projects/house-of-light/ and /projects/grove-house/ at 320, 375, 768 and 1440px. Check entry, image focus, text contrast, spacing and captions.
- [x] Read all six studies. Verify fictional disclosures, proposed materials and photo credits. Check that Morning Room and Arc Pavilion omit the extra image cleanly.
- [x] Activate Read the study, Previous and Next by keyboard and touch. Check the 06 ↔ 01 wrap and focus visibility at 200% zoom.
- [x] Start from /architecture/?category=pavilions, open Shadow Court and use browser Back. Confirm the filter and count. Check Forward, direct links and the homepage Thresholds controls.
- [x] Try reduced motion, JavaScript off, a slow connection and real-device scrolling. Review screen-reader order and labels.
- [x] Review npm run check and docs/phase-05.md. Record approval before publication. Verify publication before Phase 06.

## Phase 06 · Owner confirmed 14/14, published at a51f62d
- [x] Review /interiors/ at 320, 375, 768 and 1440 CSS pixels. Check the aperture, typography, image crops and credits.
- [x] Use all three room links by touch and keyboard. Confirm focus, bookmarkable room fragments and Back/Forward behavior.
- [x] Open and close both material notes in every room. Check proposed finishes, visible labels and reading order.
- [x] Follow Material study and Interior study back to the same room. Follow each Related link.
- [x] Verify House of Light opens the same project from Architecture and Interiors. Recheck collection filters and homepage Thresholds.
- [x] Test reduced motion, JavaScript off, slow image loading, 200% zoom and screen-reader navigation.
- [x] Check scrolling and tap targets on physical devices. Confirm fictional status and independent references.
- [x] Review local measurements, record approval and verify separate publication before Phase 07.

## Phase 07 · Owner confirmed 15/15 · published at c622ca8
- [x] Open Floor plan on all six projects. Confirm the drawings are conceptual, fictional and clearly labeled.
- [x] Follow each marker and its matching list link. Verify the highlighted heading, notes and browser history.
- [x] Compare the drawings by dragging left and right. Check Before, Split and After at both ends.
- [x] Try tap, touch drag and vertical scrolling on a physical phone. Review 320, 375, 768 and 1440px.
- [x] Tab through links and controls. Check focus, Home, End, arrows, spoken percentages and captions at zoom.
- [x] With JavaScript off verify both drawings, captions, plan links and room explanations. Repeat with reduced motion.
- [x] Verify the interiors return link, architecture filters, previous/next navigation and homepage Thresholds.
- [x] Review local performance and approve Phase 07 before publication. Verify publication before starting Phase 08.

## Phase 08 · Owner confirmed 11/11 · published at 6633842
Run `npm run dev` and use the local URL printed by Vite.

- [x] At 320, 375, 768 and 1440 px inspect text, image edges and focus rings throughout the site. Repeat at 200% zoom.
- [x] Open the homepage directly. Rapidly switch Facade → Interior → Detail → Facade, including during the opening. Check the caption, locator, credit and photo agree.
- [x] Block an uncached plate request. Verify the previous view remains intact and retry succeeds once unblocked.
- [x] Scroll down and reverse through the hero, works, interiors and project photographs. Resize mid-scroll. Check for clipping, jumps or sticky scrolling.
- [x] Open a filtered architecture card, then immediately use Back and Forward. Verify the URL, selection and native navigation survive interruption.
- [x] Check the single doorway reveal between pages in supporting browsers. Verify direct links, hash targets and normal navigation elsewhere.
- [x] Tab and press Enter through cards, room links and adjacent studies. Confirm visible focus and readable labels with a screen reader.
- [x] On a phone, tap a plan hotspot and drag the comparison. Check vertical scrolling. On desktop use arrows, Home and End.
- [x] Toggle reduced motion mid-scene and reload. Verify no decorative movement, with full content and working controls.
- [x] Disable JavaScript. Check links, the unfiltered collection, room notes and both comparison drawings.
- [x] Review Phase 08 evidence and physical device smoothness before approval. Publication requires separate authorization.

## Phase 09 · Owner confirmed 9/9 · published at 4459963
From C:/FORM run `npm run dev`. Open the printed URL and select Studio.

- [x] Review Studio, Services and Team at 320, 375, 768 and 1440 px. Check the opening image, readable line lengths and spacing at 200% zoom.
- [x] Approve the fictional studio voice and the three steps from site observation to joint detailing.
- [x] Check each service description and its corresponding study. Verify all inquiry links say that the destination is in preparation.
- [x] Approve the three fictional names, roles and window seat profiles. Confirm there is no implication of real employment, credentials or commissions.
- [x] Check each photo credit against docs/assets.md. Confirm the photographs read as references.
- [x] Use Tab, Shift+Tab and Enter to move through the practice links and main menu. Check visible focus and screen reader heading order.
- [x] Test touch navigation, Back and Forward on a phone. Inspect the doorway reveal and scroll in both directions.
- [x] Disable JavaScript and repeat navigation. Enable reduced motion and check that photographs remain visible without movement.
- [x] Revisit Thresholds, filtered work, a project plan and its comparison controls. Review performance evidence before authorizing publication.

## Phase 10 · Accepted 10/10 · Published at 87816d2
Run `npm run dev` from C:/FORM and open the printed local address. Use only invented examples such as River and river@example.com.

- [x] Open Inquiry from the homepage, all three services and a project. Verify the fictional demo notice and absence of delivery promises.
- [x] Review layout at 320, 375, 768 and 1440 px and 200% zoom. Check keyboard order and visible focus.
- [x] Review blank answers. Confirm the error count, first invalid focus and associated text. Check spaces, malformed addresses and non-example.com domains.
- [x] Complete the seven controls. Review the selectable draft, edit scope and confirm the remaining choices persist. Try leaving preferences empty and parameters undecided.
- [x] On a phone, test touch selection, editing and scrolling with the keyboard open. Repeat with reduced motion and screen reader feedback.
- [x] Choose Discard draft, then Keep editing. Confirm the answers survive. Discard again and clear them.
- [x] Finish the demo. Verify no booking or delivery claim, cleared answers and a blank restart. Leave and return with browser Back.
- [x] Disable JavaScript. Verify worksheet instructions, editable controls and native navigation without a submit action.
- [x] Inspect Network and Storage during review, editing and completion. Confirm no answer requests, saved draft or URL values.
- [x] Review local budgets and regression evidence before approval. USD ranges approved.

## Phase 11 · Mobile and accessibility · Accepted 10/10 · Merged at d6fbfc3

Use only fictional answers. Run `npm run dev` in C:/FORM. For a phone on the same trusted private Wi-Fi, run `npm run build` then `npm exec -- vite preview --host <PC-private-IPv4>` with the PC's LAN address. Open the printed URL and stop the server with Ctrl+C afterwards. No public tunnel. Record device, OS, browser, reader version, route, result and reproduction steps for each issue.

- [x] On Windows with NVDA and Chrome or Firefox, use H for headings, D for landmarks and Tab for controls. Check one main, one primary navigation and one page heading per route. Tab from a fresh load, activate Skip to content, then check reverse Tab, visible focus, Menu, Escape and focus return.
- [x] Repeat the following interactions with NVDA. Listen for meaningful image descriptions, logical reading order and no duplicate readings from hidden content.
  - Deferred, not tested — iPhone Safari with VoiceOver rotor, swiping and double-tap activation.
- [x] On Home choose Interior then Detail rapidly. Check the selected state, updated caption and credit. Enable Reduce Motion and repeat. Interrupt navigation with Back and Forward. Content and controls must remain usable.
- [x] In Architecture choose Houses, Pavilions and All studies. Hear the selected filter and result count. Visit /architecture/?category=missing, reset, open a card by name, and return with Back. Expand a material on Interiors and follow related work.
- [x] On a project, compare each numbered plan link with its room name and linked note. Verify focus lands on the note. Try slider arrows, Home and End or VoiceOver adjust gestures. Record exactly what is announced for 51% before and 49% after. Verify Before, Split and After work without dragging.
- [x] Submit a blank review. Listen for the four field names and check first invalid focus, hints and field errors. Correct errors one at a time with invented data and a sample @example.com address. Review, bypass the draft, edit and verify values persist. Check Keep editing, clear, finish, restart and Back. Expect no saved answers, request or URL data.
- [x] Safari portion deferred. On Android Chrome test portrait and landscape, larger system text, pinch zoom, keyboard open, touch scrolling across the slider, tapping markers, selecting budget options and selecting draft text. Check for clipped labels, obstructed focus and unintended activation.
- [x] Inspect all templates at 320, 375, 768, 1024 and 1440 px, 200% text and 400% browser zoom. Check hero contrast during transitions, visible focus over images and wrap of long selections. Desktop Safari remains deferred.
- [x] Disable JavaScript and check menu, collection links, material disclosures, zone list, both drawings and editable worksheet. Expect no review or delivery control. Restore JavaScript and throttle images to check fallbacks.
- [x] Review [technical evidence](phase-11.md), [audit](accessibility-audit.md) and .artifacts/phase11 screenshots. Report failures before acceptance. Publication requires separate authorization.

## Phase 12 · Merged in PR #12 at ff94f13 · historical checklist

Start in C:/FORM. Run `npm run dev` for the default local preview. Do not use real client details. Record browser, OS, viewport and any failing step. No Git publication is included.

- [ ] Compare Home, Architecture, Interiors, Studio, Services, Team, Inquiry and all six studies with the Phase 11 screenshots. Check the photography, type, menu and focus at 320, 375, 768 and 1440 px.
- [ ] Use the keyboard to change Thresholds quickly, filter Houses, open a study, reverse scroll, resize, return via Back and go Forward. Check the doorway on an eligible same-origin navigation. If a snapshot is interrupted the destination still needs to load.
- [ ] Open room materials, follow a marker to its note, and use the slider by drag, arrows, Home, End and presets. Repeat with reduced motion and JavaScript disabled. Check native links and the paired static drawings.
- [ ] Try blank and invalid consultation answers. Check the approved USD choices, review, edit, discard, finish, restart and Back. With invented data confirm no answer request, URL value or stored draft. Check the offline worksheet.
- [ ] Inspect page source for distinct titles and descriptions. In the default build confirm noindex, disallow, no sitemap and no canonical. Open an unknown address and verify HTTP 404 and the home link.
- [ ] Review the [SEO audit](seo-audit.md) and local production fixture with the reserved example host. Inspect the clean URL for a filtered category, all 13 sitemap locations, social images, descriptions and fictional language. Do not publish the fixture.
- [ ] Review [performance evidence](performance.md), including individual Lighthouse scores and outliers. Check scrolling on a physical phone and on battery power. Note visible stutters and the device refresh rate.
- [ ] Repeat accessibility checks with keyboard, zoom, large text and assistive technology where available. Desktop Safari and VoiceOver remain explicitly deferred. Track them separately from automated WebKit.
- [ ] Review automated test evidence, asset licensing, outstanding limitations and the [Phase 13 readiness checklist](production-readiness.md). Record acceptance or defects. Publication and deployment need separate authorization.

## Phase 13 · v1.0.0 release candidate · Gate 1 approved by owner

See the [subsequent doorway verification](phase-13.md#gate-1-follow-up--doorway-verification). Approval is recorded at gate level only. These local checks do not authorize publication. Record device, browser, outcome and defects. Use invented details only.

- [ ] Review the [technical report](phase-13.md), local evidence and [deployment plan](hosting.md). Confirm zero-cost eligibility and the intended personal demonstration use.
- [ ] Run npm run dev in C:/FORM. Check the Hybrid D typography, crops, controls and footer at 320, 375, 768 and 1440 px. Inspect the screenshot archive and compare a real phone in portrait and landscape.
- [ ] Use keyboard, touch, Back and Forward through Thresholds, Architecture filters, all studies, room materials, plan markers and comparisons. Check interrupted transitions and reduced motion.
- [ ] Try skip navigation, visible focus, menu Escape, text enlargement and zoom. Check JS-disabled links, paired drawings and worksheet. Safari and VoiceOver remain deferred, never counted as passes.
- [ ] Follow every service to the local consultation. Check invalid focus and feedback, approved USD options, review, edit, discard, completion and clearing. Confirm no answer requests or stored answers.
- [ ] Inspect local noindex and missing routes. Review fixture metadata and the actual production URL verification process. Do not publish the fixture.
- [ ] Review the mobile Inquiry measurements, Lighthouse variability and remaining evidence gaps. Check scrolling on a phone, including with the software keyboard open.
- [ ] Check seven photo sources, third-party permissions, visible property details, retained font licenses and all fictional disclosures before authorizing public screenshots.
- [ ] Review the [release draft](../RELEASE_NOTES.md), [closure record](closure.md) and [hosted checklist](production-validation.md). Record RC acceptance or required changes. Future Git, hosting, tag and release actions require separate explicit approvals.
