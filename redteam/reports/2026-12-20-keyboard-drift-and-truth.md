# Drift and truth auditor: review of the Step "Keyboard outline" (F047), 2026-12-20

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows KO-* in `redteam/FINDINGS.md`.

# Drift and truth audit: Step 24 "Keyboard outline" (F047, SPEC 2.38, D119), 2026-12-20

I compared the uncommitted change on `claude/focus-style-step-1797772968` with `61f4843`, including the new `packages/core/test/keyboard-outline.test.ts`. Each finding gives its evidence and says which parts I verified (by running code or reading the source) and which parts I judged.

**Bottom line: one Blocker. The full browser check (`npm run e2e`) will fail on a stored Vision that this change made stale. One Major: the browser test for feature step 2 cannot fail if the real keyboard outline breaks.**

## Findings, most severe first

### 1. Blocker: a stored Vision is stale, so the full browser check fails
- **Where:** `plugin/fit/trials/reference-floors/VISION.md` line 30 reads "## 2. The Decisions (0 of 23 Steps decided)", and the file has no "### 2.24". The test that reads it is in `plugin/fit/e2e/exit.e2e.ts` at line 846: "keeps the stored Vision of the plain start with every Floor ... equal to what the Catalog writes today".
- **Rule:** verification rules 2 and 3 (no commit until every check passes). SPEC 2.38 lists the stored files that change and does not name this folder.
- **What is true (verified):**
  - The test compares each of the folder's 7 files with `writeVision({ ...createProject('Reference with every Floor'), a11y: 'enforce' })`.
  - I ran that call on the working tree. Six files match letter for letter. `VISION.md` differs: today's file counts 24 Steps and holds 2.24.
  - `git status` shows no change under `plugin/fit/trials`.
- **Repair:**
  - After the running suite ends, run the command that the folder's `README.md` gives: `UPDATE_REFERENCE=1 npx vitest run --config vitest.e2e.config.ts plugin/fit/e2e/exit.e2e.ts -t "keeps the stored Vision"`.
  - Confirm with `git diff` that only the count line and subsection 2.24 changed.
  - Name the folder in SPEC 2.38.

### 2. Major: the browser test for feature step 2 cannot fail when the real outline breaks
- **Where:** `apps/studio/e2e/studio.e2e.ts` line 4167; F047 step 2; the "How to test it" bullet of SPEC 2.38.
- **Statement:** the test is named "after “Yellow and black” is picked, the Tab key in the large preview shows the near-black band against the light page and the yellow band inside it". F047 step 2 says: "press Tab in the large preview: the control in use shows a near-black band against a light page and a yellow band against a dark one".
- **What is true (verified):**
  - The test presses Tab in the region "keyboard" until `.keyboard-demo .btn` has focus.
  - That button carries the class `in-use`. The rule `.keyboard-demo .in-use` draws the outline, and for "Yellow and black" also the inner band, whether or not the button has focus (`smallBusiness.ts` lines 518 and 627).
  - I took the region-"keyboard" page of the plain start with "Yellow and black" and removed the real `:focus-visible` band rules (`FOCUS_BAND_CSS`). In Chromium the demo button, link and field still computed `outline: solid 3px rgb(18, 18, 18)` and `box-shadow: rgb(254, 222, 35) 0 0 0 2px`. The test therefore passes with or without those rules.
  - In that region the only Tab stops are the skip link and the three demo controls. All three already show the outline, so pressing Tab changes nothing the owner can see.
  - No browser test covers the dark-page half of the step.
- **Repair:**
  - Measure a control that the page does not draw "in use". For example, choose "Top of the page" and press Tab to the main button of the first screen, or measure the skip link.
  - Wait for the button's transition to finish. Right after Tab I read `rgba(254, 222, 35, 0.337) 0 0 0 0.675px`; real controls do draw the full band once it settles (verified).
  - Add a case on a dark Direction.

### 3. Minor: "Outline in gray" is not gray on 23 of 187 built-in designs
- **Where:** the gray Option in `packages/core/src/catalog/steps.ts`; the test at `keyboard-outline.test.ts` line 119, "the outline carries hardly any color".
- **What is true (verified):**
  - The gray outline equals `--text-muted` exactly.
  - The test calls a color gray when its red, green and blue values differ by less than 40, but it checks only the plain start.
  - By that same measure the outline is not gray on 23 of 187 designs (Directions and Skins). Examples: `#1c5c69` on desert-fever with the Skin lagoon, `#23616f` (teal) on frontier-gazette with lagoon, `#6c532b` (brown) on frontier-gazette.
  - The Option's own text ("with the page’s own tint") is literally accurate.
- **Judged:** the label "Outline in gray" and "Pick it when: Quiet designs in black, white and gray" overstate what the owner gets.
- **Repair:** rename the Option after its source (for example "Outline in the color of the small labels"), or lower the outline's color strength. Run the test over every design.

### 4. Minor: the Step's source lines say more or less than their records
- **(a) `steps.ts` line 718 says** "Research record 04 holds only that GOV.UK uses yellow and black".
  - Record 04 line 19 also holds "3px focus width" and GOV.UK's form: "yellow fill plus a thick black bottom border".
  - The Step's two bands around the control are a different form, and no text says so.
- **(b) `steps.ts` line 716 says** "The gray color set of shadcn/ui".
  - The record (`docs/research/data/exemplar-tokens.json` line 279) names the theme "neutral". shadcn also has a theme called "gray", with a different outline color.
  - The figure 2.59 holds: the core's `contrast()` gives 2.593.
- **(c) The teaching text at line 709 says** "The accessibility research reads that figure from WCAG 2.2, criterion 1.4.11."
  - This is true per `docs/research/12a-accessibility.md` lines 73 and 109, but no source line names that record.
  - Judged: the Step puts the WCAG reference on the main screen without explaining it. Other Steps keep such references in their source lines. The plain-words test passes because "WCAG" is not on its list.
- **Repair:** correct (a) and (b), add a `read(…, 'docs/research/12a-accessibility.md')` source, and move or explain the WCAG reference.

### 5. Minor: the craft rule "focus-ring" changed, but its source, basis and review date did not
- **Where:** `craftRules.ts` lines 149 to 167.
- **What is true (verified):**
  - Its only source (line 166) says "the figure of 3 to 1 [is] this Studio’s own; the research record does not hold them". That now contradicts the Step's teaching text.
  - The new "Yellow and black" sentence claims that a forced-colors setting deletes shadows. That claim rests on `kb-reference-review.json`, which the rule does not cite.
  - `VISION.md` 4.4 still says "Basis: published rule sets of practitioners", and `reviewed` stays at 2026-11-15.
  - The instruction first says "On a text field the offset is 0: … with a soft halo", then "On a text field the offset is then 2 px too". It never says that the inner band replaces the halo, which the Mockup does with `!important`.
- **Repair:** cite the knowledge-base record and 12a, correct the 3-to-1 sentence, update the review date, and say that the band takes the halo's place.

### 6. Minor: texts elsewhere are now stale
- **`PLAN.md`:**
  - Line 19 says "23 decisions".
  - Line 325 (section 13.6, step 17) still lists "focus style" as remaining work at 8 to 14 hours.
  - Line 90 (the "3. Feel" row) lists 17 Steps, while line 68 counts 18 for look and feel and line 92 files the Step under "4. Behavior". The built page shows "LOOK AND FEEL · STEP 24 OF 24".
- **`docs/trial-guide.md` line 27** says "nine of the 23 Steps have sliders". The count is now 24 Steps; still nine have sliders (I counted).
- **`docs/reference/ui-ux-reference-v2.md` line 52** says "The numbers below were read from the code on 2026-12-07", but the Step row now holds a count from 2026-12-20.
- **`docs/reference/guarantees.md` section 20.03 (lines 340 to 346)** names only version-1 files. It does not name the new case, a version-2 file without `focusStyle`, which only the saving table covers.
- **`PROGRESS.md`** lines 11 and 62 ("23 Steps (6 Layout, 17 Look and feel)") and the M5 row need updating; you expected this.

### 7. Minor: some tests claim more than they check
- `keyboard-outline.test.ts` line 236, "keeps the value that a picked Option set", sits under "the Vision" but never writes a Vision; it compares tokens only. I checked by hand that picking "Yellow and black" writes the correct 2.24 lines.
- `studio.e2e.ts` line 4148 names a button, a link and a form field, but checks the outline only on the button. For the link and the field it only counts the `.in-use` elements.
- `visual.e2e.ts` lines 100 and 191: for this Step, "changes paint only" measures the regions top, services and contact. No control is drawn in use there, so the three Options draw identical pages and the test sees no change at all.
- `keyboard-outline.test.ts` line 79, "covers every Direction and every Skin", asserts only that there are more than 38 + 6 designs.
- SPEC 2.38 line 634 claims "every band at 3 to 1 … in every profile". The test that compares the two bands runs in "advise" only, and the test that the colors are the same in every design runs in "off" only. I ran both over all 187 designs in all three profiles: the least contrast between the bands is 13.99, and there are exactly two colors.

### 8. Note: record keeping
- **D119's position:** `DECISIONS.md` line 173 places D119 between D116 and D118.
- **"The two lines":** D119 and the owner-instructions row use this phrase. In fact the trial test removes a subsection of five or six lines and rewrites one count line.
- **"The three focus styles":** D119 says research record 04 lists "the three focus styles". These are not the Step's three Options: the record has "offset outline" where the Step has "gray".
- **What the owner's answers cover:** the three quoted answers cover the Options, the trial-test exclusion and the reviewers. Keeping format version 2, reading old files as the default, and the generator skipping the Step appear only in D119's own text. The question box itself is not in the repository, so I could not check what the owner saw.
- **SPEC 2.38 line 633** says the trial tests "compare section 2". They actually compare sections 1 to 6 for trials 001 and 002, and every section but 7 for trial 003.
- **SPEC 2.38 line 623** says "the same outline … in the main color, 2 pixels away" for every design. That omits the second color under "Two colors", the first screen's text color, and the 0 offset on text fields.

### 9. Note: one concept with two names, and what a builder sees
- **Two names:** the Step says "outline", but the craft rule's texts say "ring" (for example "The ring is 3 pixels thick"). CLAUDE.md asks for one term per concept.
- **What the files carry for "Yellow and black":** `DESIGN.md` carries only `focus: "#121212"` and `theme.css` only `--ring`. A builder who follows shadcn's ring gets one band.
- **An odd line in `VISION.md`:** section 2.24 says the bands are "the same in every design", which reads oddly inside one design's Vision.
- **One visible band on some dark designs:** the inner near-black band matches the page (contrast 1.01, for example evening-formal with the Skin lagoon), so the owner sees one yellow band.
- **For the first-time-user reviewer:** at desktop width the three cards show only thin strips, and the Step has no note on its cards.

## Existing tests and protected files (verified)
**No existing test was weakened to hide a defect.** Each change to an existing test follows the approved change:
- the Step counts move from 23 to 24 and the value count from 31 to 32, with the format still at version 2 and the reason stated;
- two expected values in the version-1 file tests gain `focusStyle: 'main-color'`;
- two pairs join the pinned contrast list;
- the trial test still compares every other line (I re-ran its comparison logic: all three trials pass);
- the snapshot file changes only its `VISION.md` entries.

The hooks, `.claude/verify.json` and the settings are unchanged. `feature_list.json` adds F047 with `"passes": false` and changes no other feature.

## Other checks that confirmed the change's claims (verified)
- **Counts:** 24 Steps (6 layout, 18 look and feel), 32 design values, 120 Options, 31 contrast pairs, 10 Mockup regions.
- **Default designs are unchanged:** I compared the files from `61f4843` with today's for the plain start, 38 Directions and every Skin in 3 profiles (561 cases). Every file matches letter for letter, except the count line and subsection 2.24 of `VISION.md`.
- **The Direction generator is unchanged:** seeds 1 to 60, and one run with the avoid list, produce the same Directions as before.
- **The two band colors:** `#fede23` and `#121212`, 13.99 to 1 apart. The worst surface stands 3.747 to 1 from the nearer band, which matches the comments "about 14" and "at least 3.7". On a light page the outer band is near-black, in all 187 designs.
- **Outline contrast in the browser:** in Chromium I measured 1,443 Tab stops on the plain start and 38 Directions times the 3 Options. Every outline was solid and at least 3 to 1 from the nearest opaque background.
- **Forced colors:** with forced colors emulated, the shadow disappears and the outline stays.
- **Old and new files:** the new core reads a file without `focusStyle` as the default, with no notes. The old core reads a new file and drops the value.
- **Stored outputs:** the snapshots, `directions.md`, the six non-`VISION.md` trial files and every source record I cited all match.
- **Hard rules:** no claim of "accessible" or "compliant"; the page's words are escaped; no script; no import cycle.

## What I did not check
- **Checks I was told not to run:** `npm run check`, `npm run e2e`, vitest, eslint, the type check, the boundary rule. The e2e failure in finding 1 is inferred from the test's code plus my own run of its comparison.
- **Pages and widths:** phone and tablet widths; Skins in the browser; the profiles "off" and "enforce" in the browser.
- **The owner's answers:** the question box is not in the repository.

## Recommended next steps
1. Repair finding 1 once the running suite ends, then run `npm run e2e` again.
2. Repair the test in finding 2.
3. Correct the texts in findings 3 to 6 and the test names in finding 7.
4. Update `PROGRESS.md` and log these findings in `redteam/FINDINGS.md`.

My scratch scripts are in (scratch folder, not kept)/review-drift/scripts/ and their outputs in (scratch folder, not kept)/review-drift/out/.
