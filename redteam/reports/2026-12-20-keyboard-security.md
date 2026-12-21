# Security attacker: review of the Step "Keyboard outline" (F047), 2026-12-20

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows KO-* in `redteam/FINDINGS.md`.

Security attacker report: the Step "Keyboard outline" (F047, SPEC.md section 2.38, decision D119), uncommitted diff against 61f4843 on branch claude/focus-style-step-1797772968.

**Verdict: I found no Blocker and no Major.** No input that I tried gets markup, CSS or script into the Mockup or the exports. No input gets a bad focus style past the checks, and no input breaks a contrast claim on the tokens or on the drawn page. I found three Minor findings: two browser tests that cannot fail the way their names say, and one silent loss of an own Direction's setting in an older Studio. I also have four Notes on wording and claims.

## Findings, most severe first

### 1. Minor: the browser test for an old project cannot detect a kept copy

- **Where:** `/home/user/frontend/apps/studio/e2e/studio.e2e.ts`, line 4214, in the test "opens a project saved before the Step with “Outline in the main color” in use, and says nothing about it".
- **What is wrong:** The test asserts `expect(await rawStored(page, BACKUP_KEY)).toBeNull()`, where `BACKUP_KEY` is `refraction.project.backup`. But `keepBackup` (`/home/user/frontend/apps/studio/src/platform.ts`, lines 272 to 305) writes each kept copy under its own key, `refraction.project.backup.<time>.<id>`. It reads the bare `BACKUP_KEY` only for copies in the earlier list form. So this assertion passes whether or not the Studio keeps a copy.
- **Reproduced:**
  - I stored a project with a Decision for a Step that no version has. The Studio kept one copy and showed "Opening changed some details", but `localStorage.getItem('refraction.project.backup')` stayed `null`.
  - With the old project (no `focusStyle`), the Studio's behavior is correct: zero kept copies, no notice, and the stored copy is unchanged.
  - The test's other assertion (no "Opening changed some details" text) does carry the claim.
  - Script: (scratch folder, not kept)/review-security/probe5.mts.
- **Repair:** Use the suite's own helper, `expect(await keptCopies(page)).toEqual([])`, as line 665 already does.

### 2. Minor: the browser test for the Tab key measures a sample that always draws both bands

- **Where:** `/home/user/frontend/apps/studio/e2e/studio.e2e.ts`, lines 4167 to 4200, the test "after “Yellow and black” is picked, the Tab key in the large preview shows the near-black band against the light page and the yellow band inside it".
- **What is wrong:** The test tabs to `.keyboard-demo .btn`. That button carries the class `in-use`. The rules `.keyboard-demo .in-use { outline: … }` and `.keyboard-demo .in-use { box-shadow: 0 0 0 2px var(--focus-inner) !important; }` draw both bands at all times, focus or no focus. So the test passes even when the real `:focus-visible` band rule is missing. It does not prove what a visitor's Tab key shows.
- **Reproduced:**
  - I rendered the "Paper and Ink" Mockup with "Yellow and black" in the region "keyboard". I took out every line that sets `box-shadow` on `:focus-visible`. Then I ran the test's own measurements: all of them still passed.
  - On a real button of the first screen, the same removal made the shadow `none`.
  - Script: (scratch folder, not kept)/review-security/probe4.mts.
- **Repair:** Measure a control without `in-use`. For example, pick "Top of the page" in "Show this part of the page" and Tab to the first-screen button. Or assert that the measured element lacks `in-use`.
- **Caution for the repair:** The inner band fades in over 0.2 seconds, because `.btn`, the fields and `.more` have a `box-shadow` transition. A reading taken right after Tab can catch the halfway value. I saw `rgb(18, 9, 0) 3px 3px …` on "Desert Fever" at that moment, and the yellow band after 1.5 seconds. Emulate reduced motion, or wait before reading.

### 3. Minor: an older Studio silently drops "Yellow and black" from an own Direction

- **Where:** `/home/user/frontend/packages/core/src/ownDirections.ts`. Line 38 keeps `OWN_FILE_VERSION = 1`. Line 60 is the new fill.
- **What is wrong:**
  - The change adds `focusStyle` without raising the version of the own-Directions file (or of the project file).
  - A Studio from before the change keeps only the values that it knows (finding S6-02). It reads an own Direction with "Yellow and black", drops `focusStyle`, and says only "Added 1 Direction of your own." It keeps no copy, because its storage check counts entries, not values.
  - When that older Studio next writes the list, the value is gone. This Studio then reads the Direction as "Outline in the main color" and says nothing (by design, D119).
  - A project is better protected: the older Studio says "One Decision in the file belongs to a Step that this version of the Studio does not have. It was left out." and keeps the original copy.
- **Reproduced:**
  - I ran the core of commit 61f4843 (taken with `git archive` into the scratchpad) on data that the new core wrote. The older Studio read the own Direction with `focusStyle` absent. After its rewrite, the new core read it back as `main-color` with only the usual note.
  - I did this in Node with the old core, not in an old Studio page.
  - Script: (scratch folder, not kept)/review-security/oldcompat.mts.
- **Why Minor, not Major:** It needs an older Studio that shares this browser's storage, for example an earlier version of the published page.
- **Repair (the owner's decision):**
  - Option A: write own-Directions lists as version 2. An older Studio then refuses a file ("A newer version of the Studio made this file"). For the stored list it reports "cannot read", and it keeps the raw list before any change. The cost: an older Studio then shows none of the own Directions.
  - Option B: record this trade-off in D119 and in `docs/reference/saving-table.md`.

### 4. Note: VISION.md section 4.4 contradicts itself on text fields for "Yellow and black"

- **Where:** `/home/user/frontend/packages/core/src/catalog/craftRules.ts`, lines 151 to 155.
- **What is wrong:** The base text says "On a text field the offset is 0: the ring sits on the field’s edge, with a soft halo of the same color around it". The added text then says "On a text field the offset is then 2 px too". The Mockup draws the 2-pixel offset, and its `!important` inner band replaces the halo.
- **Reproduced:** in the exported `VISION.md` of "Poster Block" with "Yellow and black", in (scratch folder, not kept)/review-security/vision-poster-block-yellow-black/.
- **Repair:** For two bands, write one sentence about fields that replaces the halo sentence.

### 5. Note: DESIGN.md and theme.css carry one band only

- **Where:** `/home/user/frontend/packages/core/src/vision.ts`, lines 441 and 547.
- **What is wrong:** For "Yellow and black", `DESIGN.md` lists `focus: "#121212"`, and `theme.css` sets `--ring` and `--sidebar-ring` to `#121212`. Neither file names the yellow inner band. A tool that reads only those files draws one near-black ring. `VISION.md` says that it decides where the files differ, so the Vision does not hide this.
- **Repair:** One line in `DESIGN.md` that names `--focus-inner` when it exists.

### 6. Note: "a mouse click leaves none behind" is untrue for text fields

- **Where:** `/home/user/frontend/packages/core/src/catalog/steps.ts`, line 709 (the Step's teaching text). The craft rule's existing `what` text says the same thing.
- **What is wrong:** Chromium matches `:focus-visible` when a mouse clicks a text field or a text area.
- **Reproduced:** A mouse click on the contact form's "Your name" field and on its "What do you need?" area drew the full outline: 3 px solid `#121212`, with the yellow band. A click on the button drew nothing. Script: (scratch folder, not kept)/review-security/click.mts.
- **Repair:** Say that a click on a button or a link leaves no outline, and that a text field shows the outline whenever it takes typing.

### 7. Note: on a painted first screen, "main color" and "gray" draw the same outline

- **Where:** `/home/user/frontend/packages/core/src/tokens.ts`, lines 180 to 181, and `/home/user/frontend/packages/core/src/templates/smallBusiness.ts`, line 640.
- **What is wrong:**
  - On "Poster Block", both Options draw the first-screen outline in `#120706` on `#de3f25`.
  - The Step's three pictures draw the sample outside the first screen, so they show only the page outline.
  - SPEC section 2.38 states this rule, but the Step screen does not. An owner who picks "Outline in gray" for such a design sees no gray on the first screen.
- **Effect:** This breaks no contrast claim.

## What I checked

Verified by running it:

- **Injection.**
  - I stored hostile texts as the main button's words (`<img onerror…><script>`) and the link's words (`"><svg onload…>`). The keyboard sample shows them as text, cut to length. The page has no `img`, `svg` or `script` element, and its title is unchanged. The preview frame has `sandbox=""`.
  - The diff adds no `innerHTML`, `dangerouslySetInnerHTML`, script, `eval` or `srcdoc`.
  - `focusStyle` is only compared, never written into markup. `assertKnownParams` checks it. The two new tokens are hex values from fixed colors.
- **Bad and old input.**
  - A stored project with `focusStyle: "</style><script>alert(1)</script>"` is refused. The Studio stops saving and keeps the copy unread.
  - A project without `focusStyle` (in a file, in storage, from version 1) opens as "Outline in the main color". It shows no note, keeps no copy, and stays as stored until the next save.
  - An own Direction without the value is shown. One with a bad value is not shown.
  - `withAddedParams` copies own properties only. A `__proto__` key stays an ordinary property, and parts that are not objects stay as they were.
- **Contrast on the tokens.**
  - 4,000 random designs with in-range values, times 3 Options, times 3 profiles: no outline under 3 to 1 against the page, the boxes, the left column or the first screen, and no band pair under 3 to 1.
  - 5,000 random designs times 3 profiles: the two bands were always exactly `#121212` and `#fede23`. The lowest contrast of the outline against `--surface` was 11.47 to 1.
- **Contrast on the drawn page.** I pressed Tab through every stop of the region "top", with the overlay "Main button that stays in view on a phone", on all 186 built-in designs (38 Directions and their Skins), for "Yellow and black" and for "Outline in gray", with reduced motion. No stop had an outline under 3 to 1 against its nearest opaque background, and no band pair was under 3 to 1.
- **Forced colors.** With the forced-colors setting on, the outline stays solid and 3 px, and the shadow is `none`.
- **"Letter for letter".** For the 38 Directions times 3 profiles, the seven files equal those of 61f4843 (798 files), apart from subsection 2.24 and the count line of section 2.
- **Fitter.**
  - `readDesignValues` accepts the "Yellow and black" Visions: the fingerprints and the two token files agree.
  - The Fitter does not read section 2.
  - `VISION.md` reports that the craft-rule search found every mark.
- **Sources.** The three records that the Step cites exist and say what the Step says.

Judged by reading only:

- The saving logic for the page database copy and for two tabs: these follow the same `readCopy` and `changedOnOpening` path.
- Generated Directions stay unchanged for a given number.

## What I did not check

- I ran no npm script, no Vitest, no browser test suite and no build, as instructed. So I have not confirmed that the new tests pass.
- I did not run the full Fit check on a "Yellow and black" build.
- I did not test the page database or storage events between tabs in a browser.
- I measured drawn outlines at 1,280 pixels only, not at phone widths.
- My "nearest opaque background" measure ignores color fades and see-through glass surfaces, so it might miss a weak outline over a fade.
- I did not review the 114-line change to `docs/reference/directions.md`, or the Studio's own focus outline.

## Recommended next steps

1. Fix the two browser tests (findings 1 and 2) before marking F047 passed: as they stand, they cannot fail in the way their names say.
2. Ask the owner about findings 3 and 6.
3. Fold findings 4, 5 and 7 into one wording pass.

All scratch scripts are in (scratch folder, not kept)/review-security/. That folder includes `hooks.mjs` and `register.mjs`, which let Node run the core's TypeScript directly, and `old/`, which holds the core of commit 61f4843.
