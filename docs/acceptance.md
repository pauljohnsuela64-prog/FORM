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

## Phase 10 · Owner review pending
Run `npm run dev` from C:/FORM and open the printed local address. Use only invented examples such as River and river@example.com.

- [ ] Open Inquiry from the homepage, all three services and a project. Verify the fictional demo notice and absence of delivery promises.
- [ ] Review layout at 320, 375, 768 and 1440 px and 200% zoom. Check keyboard order and visible focus.
- [ ] Review blank answers. Confirm the error count, first invalid focus and associated text. Check spaces, malformed addresses and non-example.com domains.
- [ ] Complete the seven controls. Review the selectable draft, edit scope and confirm the remaining choices persist. Try leaving preferences empty and parameters undecided.
- [ ] On a phone, test touch selection, editing and scrolling with the keyboard open. Repeat with reduced motion and screen reader feedback.
- [ ] Choose Discard draft, then Keep editing. Confirm the answers survive. Discard again and clear them.
- [ ] Finish the demo. Verify no booking or delivery claim, cleared answers and a blank restart. Leave and return with browser Back.
- [ ] Disable JavaScript. Verify worksheet instructions, editable controls and native navigation without a submit action.
- [ ] Inspect Network and Storage during review, editing and completion. Confirm no answer requests, saved draft or URL values.
- [ ] Review local budgets and regression evidence before approval. Phase 11 requires separate publication.
