# Confused first-time user: review of the Step "Keyboard outline" (F047), 2026-12-20

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows KO-* in `redteam/FINDINGS.md`.

Red-team review: the confused first-time user. Step 24, "Keyboard outline" (feature F047, SPEC.md section 2.38, decision D119). Review date: 2026-12-20. I reviewed the uncommitted working tree on branch claude/focus-style-step-1797772968, through the built page /home/user/frontend/apps/studio/dist/artifact/local-test.html.

**The Step works if you know where to look. On its default screen, though, a first-time user cannot see what the Step is about. Pressing Tab in the large preview changes nothing. At a desktop window, the three card pictures are too small to tell apart.** I found no blocker. Nothing crashed. Normal use produced no page error. The export carries the picked Option. A project file without the new value opened with the default and said nothing.

Every screenshot is in (scratch folder, not kept)/review-first-time-user/ and was taken at deviceScaleFactor 1. Files that start with "z-" are crops of those screenshots, enlarged with ImageMagick so that thin lines can be seen. They are not new captures.

## Findings, most severe first

**1. High: pressing Tab in the large preview shows nothing new, and the picture contradicts the Step's own text.**
- Where: Step 24, the large preview, with "Show this part of the page" set to "Where this Step's change shows" (the default). I saw this at 1280 by 800 and at 375 by 800. The cause is in packages/core/src/templates/smallBusiness.ts: the region `keyboard` gives all three controls the class `in-use`, so their outline is painted all the time.
- Verified: The teaching text says that each press of Tab moves to the next control, and that "a mouse click leaves none behind." In the default view, the button, the link and the field all wear the outline before I press anything. I started from the "Show this part of the page" menu and pressed Tab:
  - Press 1 reached "Jump past the preview to the cards".
  - Press 2 showed the sample's "Skip to content".
  - Presses 3, 4 and 5 landed on the button, the link and the field. The picture did not change at any of those three presses.
  - Press 6 left the preview.
- Verified: A mouse click on the button in the default view also leaves all three outlines on screen.
- Verified: The outline behaves correctly only after I switched the region to "Top of the page" or "Contact form". There, one outline at a time follows the Tab key, and a mouse click leaves no outline.
- Verified: Nothing on the Step tells the user to try Tab, or to switch the region.
- Judged: A first-time user who tries the keyboard here will conclude that the Option does nothing, or that the website outlines every control at once.
- Screenshots:
  - (scratch folder, not kept)/review-first-time-user/z-tab-demo-yb-all.png
  - (scratch folder, not kept)/review-first-time-user/z-kbd-entry.png
  - (scratch folder, not kept)/review-first-time-user/z-mouse-demo.png
  - For comparison, where it works: (scratch folder, not kept)/review-first-time-user/z-top-yb-0123.png, (scratch folder, not kept)/review-first-time-user/d18-mouse-click-top-yb.png and (scratch folder, not kept)/review-first-time-user/z-p06.png (phone).
- Repair:
  - In the large preview, draw the three controls without the painted outline, so that the outline appears only where the keyboard is.
  - Keep the painted outline in the small card pictures, with a caption: "Drawn as if the keyboard had reached each control; a real page shows one outline at a time."
  - Add one line near the large preview, as the Motion Step has its "Play the entrance again" button: "To try it, click the large preview, then press Tab."

**2. High: at a 1280-pixel window, the three card pictures are too small to compare.**
- Where: Step 24, the three cards, at 1280 by 800.
- Verified by measurement:
  - Each card draws the whole 1280-pixel-wide sample page at 12.3 percent (`transform: scale(0.123438)`). At that size the 3-pixel outline becomes 0.37 pixel, and the 2-pixel yellow band of "Yellow and black" becomes 0.25 pixel.
  - Step 20, "Button style", draws a 280-pixel crop at 56.4 percent, which is 4.6 times larger.
  - The large preview draws the page at 45.6 percent, so the outline becomes 1.4 pixels and the yellow band 0.9 pixel.
- Judged by eye:
  - On "Clinical Calm", the cards for "Outline in the main color" and "Outline in gray" look the same: one faint line each, teal and green-gray.
  - "Yellow and black" reads as a khaki line, neither yellow nor black.
  - The controls fill a thin strip at the top of each picture, and most of the picture is empty page.
- At 375 pixels wide the cards draw the phone layout, and the outlines show clearly ((scratch folder, not kept)/review-first-time-user/z-p-0-2.png). So the problem is the desktop window.
- The browser test for F047 checks that the computed colors differ. It does not check that a person can see the difference. Question 4 of docs/trial-guide.md ("On which Step could you not tell the cards apart by their small pictures?") would get the answer "Step 24".
- Screenshots:
  - (scratch folder, not kept)/review-first-time-user/d08-card-1.png
  - (scratch folder, not kept)/review-first-time-user/d08-card-2.png
  - (scratch folder, not kept)/review-first-time-user/d08-card-3.png
  - (scratch folder, not kept)/review-first-time-user/z-cards-1280-zoom.png (enlarged 4 times)
  - (scratch folder, not kept)/review-first-time-user/d20-step20-compare.png
  - (scratch folder, not kept)/review-first-time-user/z-large-yb.png
- Repair: Give the region `keyboard` a close crop, as Step 20 has for the button, so that the three controls fill each card at half size or more. Then check by eye at 1280 by 800 that cards 1 and 2 look different.

**3. Medium: "in use" means two different things on one screen.**
- Where: Step 24.
  - The teaching text says "the control in use" (packages/core/src/catalog/steps.ts line 709).
  - "What changes on this Step" says "the outline around the control in use" (line 710).
  - The first source line says the same (line 715).
  - The badge "In use ✓" and the label "(in use)" mark the Option that the design uses now (apps/studio/src/App.tsx lines 745 and 828).
- What confused me: I first read "the control in use" as "the control of the Option in use." CLAUDE.md asks for one term per concept.
- Screenshot: (scratch folder, not kept)/review-first-time-user/d10-picked-main.png
- Repair: Write "the control that the keyboard is on" in those three places. Feature F047 and SPEC.md section 2.38 already use those words.

**4. Medium: two screens disagree about where the figure "3 to 1" comes from.**
- What each screen says:
  - The teaching text of Step 24 (steps.ts line 709): "The accessibility research reads that figure from WCAG 2.2, criterion 1.4.11."
  - The Summary's fine detail "A person who uses the keyboard always sees where the focus is." (packages/core/src/catalog/craftRules.ts line 166): "the figure of 3 to 1 are this Studio's own; the research record does not hold them."
- Verified: docs/research/12a-accessibility.md, lines 38, 73 and 109, does hold the 3-to-1 figure for the keyboard outline, under criterion 1.4.11. Record 04, which the fine detail cites, does not.
- So the Step is right. The fine detail's line was written earlier, and next to the new Step it now reads as false.
- Screenshots: (scratch folder, not kept)/review-first-time-user/d03-step24-top.png and (scratch folder, not kept)/review-first-time-user/export-yb/fine-detail.png
- Repair: Rewrite the fine detail's source line to say that record 04 does not hold the figure, and that the accessibility record (12a) takes it from criterion 1.4.11.

**5. Medium: the warning about "Yellow and black" is hidden at 1280 by 800.**
- Where: the description box above the cards. In apps/studio/src/app.css line 198, `.about` has a fixed height of 10.5rem and its own scroll.
- Verified:
  - The box is 168 pixels tall and holds 275 pixels of text for "Yellow and black".
  - "Pick it when" is cut in the middle of a line.
  - "Watch for: Loud: the yellow and the black ignore the design's colors and read as official..." does not show at all.
  - No scroll bar or fade says that the box scrolls.
  - "Outline in the main color" loses most of its "Watch for" line the same way.
  - At 375 pixels wide, the box grows to fit its text (app.css line 300).
- Judged: The box is not new, but this Step's texts are the longest I saw in it, and the hidden part is the risk.
- Screenshots: (scratch folder, not kept)/review-first-time-user/d10-picked-yb.png and (scratch folder, not kept)/review-first-time-user/d10-picked-main.png
- Repair: Let the box grow to fit its text at desktop widths as well, or show a visible scroll cue.

**6. Medium: words that a non-designer cannot read.**
- Where: the teaching text, the Option texts, and "What changes on this Step, and where this guidance comes from". I verified each quotation below on screen.
- The words:
  - "stands at least 3 to 1 from each color it touches" is a contrast ratio, and this Step shows no measured figure. Step 15 does show one: "17.86 to 1. The guideline asks for at least 4.5 to 1."
  - "WCAG 2.2, criterion 1.4.11" is not explained.
  - "reads that figure from" is an odd way to say "takes that figure from".
  - "oklch(0.708 0 0)" is a raw color code.
  - "The record reads the W3C specification."
  - "forced colors".
  - "the same record" and "Research record 04" name no document. The box itself promises "The lines below name the documents behind this guidance" (App.tsx line 721); no line on any Step fulfils that promise.
  - "stands farther from it" means "contrasts more with it".
  - "the gray of the page's small labels" does not say which labels.
  - "(in the second color under “Two colors”)": no Option has that exact name. Step 13 offers "Two colors: opposites", "Two colors: a third of the wheel apart" and "Two colors: neighbors".
- Screenshot: (scratch folder, not kept)/review-first-time-user/d05-details-open.png
- Repair:
  - Explain "3 to 1" in one clause where it first appears, and show the measured figure as Step 15 does.
  - Write "the web's accessibility standard (WCAG 2.2, rule 1.4.11)."
  - Write "a light gray" in place of the color code.
  - Name the research records by their titles.
  - Write "under any of the three 'Two colors' Options."

**7. Medium: under "Yellow and black", VISION.md gives the builder two opposite instructions for text fields.**
- Where: section 4.4 of the exported VISION.md ((scratch folder, not kept)/review-first-time-user/export-yb/VISION.md line 214). The text comes from craftRules.ts lines 153 to 155.
- Verified: The paragraph first says "On a text field the offset is 0: the ring sits on the field's edge, with a soft halo of the same color around it." An appended sentence then says "On a text field the offset is then 2 px too." The design's mockup.html uses 2 pixels and draws no halo.
- Judged: Neither an AI builder nor the owner can tell which sentence wins.
- Repair: For "Yellow and black", write the text-field sentence once: "the outline stands 2 px off the field, the yellow band fills the gap, and there is no halo."

**8. Low: six names for one thing.**
- The six names: "outline" and "focus ring" (Step 24); "focus" and "ring" (the Summary's fine detail); "the focused element" (VISION.md section 4.4); "focus indicator" (Floor A7).
- Verified: After I picked "Yellow and black", the fine detail still reads "The ring is 3 pixels thick". The outline and its yellow band now mark 5 pixels. The Summary promises that the list says so when a Step changes a detail, and here it does not.
- Screenshot: (scratch folder, not kept)/review-first-time-user/export-yb/fine-detail.png
- Repair: Use "keyboard outline" in every text the owner reads, and mention "focus ring" once. Let the fine detail name the picked Option.

**9. Low: DESIGN.md never says what was picked.**
- Where: the exported DESIGN.md, lines 21 and 160 ((scratch folder, not kept)/review-first-time-user/export-yb/DESIGN.md).
- Verified: It holds `focus: "#121212"` and a line that says not to drift toward the two rejected Options. It never names "Yellow and black" and never mentions the yellow band, #fede23, which is in tokens.css and tokens.json. The Summary calls DESIGN.md "The same design in a second form."
- Repair: Add one line that names the picked Option and points to `--focus-inner` in tokens.css.

**10. Low: the default region shows a strip that is not part of the website.**
- Verified: The strip holds one button, one link and one field on an empty page, under the label "Sample website". The exported mockup.html holds none of it: `keyboard-demo` appears 0 times.
- Judged: A user could think that the website will contain this strip.
- Screenshot: (scratch folder, not kept)/review-first-time-user/d10-picked-yb.png
- Repair: Add a caption: "Three controls from the sample website, shown side by side for this Step."

**11. Low: a sentence written for developers.**
- "Every design drew this outline before this Step." appears in the Option 1 text (steps.ts line 723). It also goes into section 2.24 of VISION.md whenever the default Option stands.
- A first-time user has no "before", and neither does an AI builder.
- Repair: Delete the sentence, or write "Every Direction starts with this outline."

**12. Low: on a dark page, "Yellow and black" looks like a yellow outline only.**
- Judged by eye, on "Midnight Aurora": the yellow band touches the page, and the near-black band reads as a gap. The Option text does explain this.
- Screenshots: (scratch folder, not kept)/review-first-time-user/z-dark-large.png and (scratch folder, not kept)/review-first-time-user/z-dark-cards.png
- Repair: Add to "Watch for": "On a dark page it reads as yellow."

**13. Low: the GOV.UK source does not match the look.**
- Verified: Line 19 of research record 04 describes GOV.UK's style as "yellow fill plus a thick black bottom border." The Option draws two bands around the control instead. The fourth source line admits that the bands are this Studio's own.
- I did not open GOV.UK's own pages.
- Repair: Say that this Option borrows GOV.UK's two colors, not its shape.

**14. Low: a stale count in the owner's trial guide.**
- Verified: docs/trial-guide.md line 27 still says "nine of the 23 Steps have sliders."
- Step 24 has no sliders, so the correct text is "nine of the 24 Steps."

**15. Low: this Step makes an older problem visible.**
- Verified from the focus log at 375 pixels wide: Tab goes from the sample's name to Services, First visit, Fees, About and Contact, and only then jumps back up to the menu's "Book a visit". Floor A17 in the Vision asks the builder to keep the page's order equal to what the reader sees, and the Mockup itself does not.
- Screenshot: (scratch folder, not kept)/review-first-time-user/z-p06.png
- Repair: Fix this as a separate task.

## Seen, but not blamed on this change

- At 375 pixels wide, the large preview stayed white for about one second after a card click. The test suite was running and the machine's load average was 4. I did not compare with another Step. Screenshots: (scratch folder, not kept)/review-first-time-user/p08-after-click-300.png and (scratch folder, not kept)/review-first-time-user/p08-after-click-1000.png
- On Step 1 at 1280, the sources chip overlaps the side panel's heading ((scratch folder, not kept)/review-first-time-user/d02-after-start.png).
- "Blocked script execution" console errors appeared only when my own script ran code inside the sandboxed preview.

## What worked (verified)

- The new Step appears where it should:
  - the list of Steps shows "24. Keyboard outline";
  - the first screen says "24 short Steps";
  - the Summary counts 24 Steps.
- Picking "Yellow and black" recorded "Picked: Yellow and black" and moved on to Overlays.
- On the real page regions, Tab draws one outline at a time:
  - on a light page, near-black outside and yellow inside;
  - on a dark page, yellow outside;
  - a mouse click leaves no outline.
- The export has every expected change:
  - VISION.md has a new section 2.24 that lists the rejected Options, and section 4.4 has the two-band text.
  - tokens.css and tokens.json have the new `--focus-inner` and `--focus-hero-inner` values.
  - mockup.html has the two-band style rules.
- A project file with `focusStyle` removed opened with "Outline in the main color", and its only notice was "Opened the project".

## What I looked at

- Directions "Clinical Calm" (light) and "Midnight Aurora" (dark).
- Every text on Step 24 and its source details.
- All three cards, and each Option in the large preview at 1280 and at 375.
- Tab and mouse clicks in the regions "Where this Step's change shows", "Top of the page" and "Contact form".
- The Summary and its fine detail.
- All seven exported files, for the default and for "Yellow and black".
- Opening a project file saved without the new value.
- I skimmed the diff, steps.ts, craftRules.ts, tokens.ts, and research records 04 and 12a.

## What I did not look at

- The Tablet preview, and the Phone preview at 1280.
- Skins, and the other settings of "Use by people with disabilities".
- Own Directions and generated Directions.
- Designs that use two colors, and a dark first screen on a light page.
- Undo.
- Windows high-contrast colors, screen readers, and a real device.
- GOV.UK's own website.
- Any contrast figures of my own: I relied on the Vision's "19 pairs, none below".
- A letter-by-letter comparison of the default export with an export made before this change.
- The unit tests and the Fitter.

## Open gaps and recommended next steps

1. Fix findings 1 and 2 before the owner's trial. They decide whether this Step can be judged by eye at all.
2. Fix findings 3, 4, 7 and 14. Each is a text-only change.
3. After the repairs, look again at 1280 by 800: cards 1 and 2 must look different, and the Tab key must move a single outline.

Memory: none of the facts in this report came from the user's memory. Only stored style preferences shaped the wording, and I have no new items to save.
