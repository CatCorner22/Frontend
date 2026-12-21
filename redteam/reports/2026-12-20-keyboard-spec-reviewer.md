# Reviewer subagent: review of the Step "Keyboard outline" (F047), 2026-12-20

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows KO-* in `redteam/FINDINGS.md`.

Review of F047 (SPEC.md section 2.38, decision D119). Branch claude/focus-style-step-1797772968, uncommitted diff against 61f4843, plus packages/core/test/keyboard-outline.test.ts.

Result: no High-severity gap. I found 1 Medium and 6 Low gaps. Reading the code, the production code implements every requirement of section 2.38 that I checked. Most gaps are tests that do not prove what they claim. Two are small behavior gaps.

GAPS

1. Medium: apps/studio/e2e/studio.e2e.ts, lines 4167 to 4203 (the test "after “Yellow and black” is picked, the Tab key in the large preview shows ...").
- Requirement: section 2.38, "What every Option keeps" (the outline shows for the keyboard, `:focus-visible`), and F047 step 2.
- Scenario: delete the `FOCUS_BAND_CSS` part of the style sheet (packages/core/src/templates/smallBusiness.ts line 627). Every real control on the page then loses its second band when the keyboard reaches it, and this test still passes. It measures `.keyboard-demo .btn`, and that element's class `in-use` draws the same outline and inner band whether or not the keyboard is on it (smallBusiness.ts line 518, and the call `bandRules('.keyboard-demo .in-use', ...)` on line 627).
- The test also checks a light page only. F047 step 2 also names "a yellow band against a dark one", and no browser test checks a dark page. The unit test at keyboard-outline.test.ts line 99 checks only the token colors.

2. Low: apps/studio/e2e/studio.e2e.ts, line 4214, `expect(await rawStored(page, BACKUP_KEY)).toBeNull()`.
- Requirement: section 2.38, "opening keeps no backup copy".
- Scenario: `keepBackup` writes each kept copy under `refraction.project.backup.<time>.<id>`, never under the bare key (apps/studio/src/platform.ts lines 45, 246, 296). So this line passes even when opening keeps a backup copy. The notice-text check on the line before it still catches that case, so the requirement keeps one working check.

3. Low: packages/core/src/tokens.ts, line 180.
- Requirement: section 2.38, Option 2, "the same outline in the gray of the page's small labels".
- Scenario: take the plain start at a low contrast setting with the setting "Include, and fix colors". The muted-text pairs darken `textMuted` to reach 4.5 to 1, but the outline keeps the lighter gray it took before the repair, so the outline and the labels differ. The outline still holds 3 to 1. I judged this from hand arithmetic (about 4.28 to 1 for the muted text at contrast 0 before the repair); I did not run it.

4. Low: smallBusiness.ts, line 513 (the new region "keyboard") against line 460.
- Requirement: section 2.38, "The pictures" (the outline on the main button, one link and one form field).
- Scenario: switch on the Overlay "Main button that stays in view on a phone" and view the Step at phone width. The pictures also show a second main button, with no outline, at the bottom of the picture. The regions "overlays", "buttons" and "box" exclude `.sticky-call`; the region "keyboard" does not. I judged this from the CSS and did not render it.

5. Low: packages/core/src/engine.ts, line 642 (the generator skips the Step). No test covers this.
- Requirement: section 2.38, "The Direction generator keeps it too, and draws no random number for this Step".
- Scenario: delete the `continue`. Generated Directions then get random outline styles, and every generated Direction for a given seed changes, yet no test fails. engine.test.ts checks repeatability and conflicts only.

6. Low: packages/core/test/keyboard-outline.test.ts, lines 99 to 107.
- Requirement: section 2.38, "How to test it" ("every band at 3 to 1 on every Direction and Skin in every profile").
- Scenario: the check that the two bands stand 3 to 1 apart runs only under "advise". The rule "the band that touches the surface is the farther one" is checked for the page band only, not for the band on a painted first screen. Today all three profiles give the same outline colors, so this is a gap in test coverage, not a defect.

7. Low: apps/studio/src/store.ts, line 1168 (`requestImport`). No test covers this path.
- Requirement: F047 step 3 ("Load a project file saved before this change") and section 2.38 ("says nothing").
- Scenario: the only browser test (studio.e2e.ts line 4205) opens a copy from browser storage. Opening a file that lacks `focusStyle` through "Open a project file" has no test. By reading, the code says nothing, because `changedOnOpening` fills the missing value before it compares; no test confirms this.

WHAT I CHECKED (by reading code; I ran nothing)
- The Catalog record. "Keyboard outline" stands last, after "Motion", in the stage "feel". It owns `focusStyle` only. It has three Options with patches `{ focusStyle: id }` and the default `main-color`. It has plain-language text, sources, an evidence grade and a review date. I opened the three cited records and found the cited statements:
  - record 04, lines 19, 119 and 257 to 260;
  - "0.708 0 0" in exemplar-tokens.json;
  - "forced-colors mode deletes box-shadow" in kb-reference-review.json.
- Every Direction gets `focusStyle: 'main-color'` through `d()` and `DEFAULT_PARAMS`. The wireframe values reset to `main-color`.
- The tokens:
  - The default path uses the same formula as before.
  - `--focus-inner` and `--focus-hero-inner` are written to `css` only for "Yellow and black".
  - The fixed yellow and near-black, the choice of the farther band for the page surfaces, and a separate choice for a painted first screen are as specified.
  - The pairs `focus-bands` and `focus-bands-on-hero` apply in the right cases.
  - Under "Include, and fix colors" the first-screen background never moves, because `readableOn` already gives 4.56 to 1, so the bands do not oscillate. This is judged by reading.
- Nothing else changes for the default:
  - The fingerprint, tokens.css and tokens.json derive from `css` only.
  - DESIGN.md, theme.css and FONTS.md read `css` only. DESIGN.md's loop over the Steps writes rejected Options only.
  - mockup.html gains no CSS and no markup outside the region "keyboard".
  - Both stored mockup snapshots are unchanged in the diff. vision.test.ts.snap changes only the count line and subsection 2.24 of VISION.md.
- The CSS order and specificity, judged by reading:
  - The `!important` band shadow wins over a button's own shadow and over the field's halo.
  - The field's 2-pixel offset comes later than the base field rule, with equal specificity.
  - `.hero :focus-visible` wins over `:focus-visible` for the band on the first screen.
- The craft rule:
  - Its instruction is unchanged for the first two Options.
  - Its check looks for the band line only when `--focus-inner` exists.
  - The Mockup's band line equals `FOCUS_BAND_DETAIL` exactly.
  - The new import adds no import cycle.
- Files saved before the Step:
  - `withAddedParams` fills `base` and `params` before the schema check, for version 1 and version 2 files.
  - `changedOnOpening` fills the stored text before it compares, on both opening paths.
  - `makeOwnDirection` fills own Directions, and both `readOwnDirections` and the browser load go through it.
  - The second-copy and late-copy comparisons compare parsed projects. `settleLeavingCopies` compares raw texts.
  - SCHEMA_VERSION stays 2. An unknown `focusStyle` value is still refused.
- The trial test's slicing: by reading, today's VISION.md becomes the stored one, line for line, outside the removed subsection and the count line.
- The three browser tests and the two visual-test entries that section 2.38 names exist under those names. The helpers they call exist.

WHAT I DID NOT CHECK
- I ran no npm script, vitest, Playwright or build, as instructed. So I did not confirm that the type check, lint, unit tests, browser tests or visual screenshots pass.
- I rendered no page; I judged the CSS cascade by reading it.
- I did not review the doc-only changes (PLAN.md, the DECISIONS.md row D119, docs/owner-instructions.md, ui-ux-reference-v2.md, saving-table.md) beyond reading the diff. In docs/reference/directions.md I read only the first entries, which look regenerated by the Directions book.
- I did not check the Fitter's handling of a build that uses "Yellow and black". The Fit check measures no focus outline, and section 2.38 does not ask for it.
- One note outside the requirement: no contrast pair covers the yellow inner band against the control that it touches. A yellow main button can therefore merge with the inner band; the near-black outer band still holds 3 to 1 against the page. Section 2.38 does not require this pair.

RECOMMENDED NEXT STEPS
- Gap 1: Tab to a control without the class `in-use` (for example, in the region "top" or "contact") and measure the bands there. Add a dark-page case.
- Gap 2: check for keys that start with `refraction.project.backup.`, as the other tests in studio.e2e.ts do.
- Gap 3: if the owner wants the outline to equal the label gray under "Include, and fix colors", derive the gray outline after the repair.
- Gap 4: add `:not([data-focus="keyboard"])` to the `.sticky-call` rule.
- Gaps 5 to 7: add a unit test that generated Directions keep `main-color`, run the bands-apart test in all three profiles, and add one file-import test with a file that lacks `focusStyle`.
