# Drift and truth auditor: review of the four book features (F041 to F044), 2026-12-18

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows BK-* in `redteam/FINDINGS.md`.

I audited `git diff 3870668..HEAD` as the drift and truth auditor. I edited, committed and pushed nothing. `npm run check` passed: 19 test files, 390 tests. I ran no browser tests.

**Findings**

1. **Medium: the longest line at 65ch is given as two different numbers.**
   - `PROGRESS.md:116` says "at 65ch the longest line held 90 characters".
   - The same measurement is given as 86 in DECISIONS.md D113 (line 169), in the notChecked text of the "line-length" rule in `packages/core/src/catalog/researchRules.ts:94`, and in the research record ("up to 86 characters at 768 pixels").
   - D113 also says 90 was never measured: real letter styles at 56ch drew 83, and stand-in letters at 65ch drew 86.
   - Repair: either re-run the visual test at 65ch and record the actual figure everywhere, or correct PROGRESS to 86 and name the setup (stand-in letters).

2. **Medium: the guarantees reference says nothing about F041 to F044.** `docs/reference/guarantees.md` v1.40 adds only S12 (F040). It does not mention the 50ch limit, the line counter, the cognitive-load advice, the "Persuasion" measure, or the fact that Persuasion never changes the status. SPEC.md section 5 lists this reference among the records that must "say what is true". Repair: add sections that name the tests listed in SPEC 2.35, before any of F041 to F044 is set to `"passes": true`.

3. **Low: SPEC.md 2.35 and the code word the area rule differently.**
   - `SPEC.md:600` says "many times the area".
   - The code uses `AREA_RATIO = 3` (`plugin/fit/src/darkpatterns.ts:9`), and both the Fit check note and PROGRESS say "at least 3 times".
   - Repair: write "at least 3 times" in SPEC.

4. **Low: SPEC 2.35 leaves out two limits the code has.**
   - The Fit check note says the scan "reads words in English only". SPEC's edge cases omit this.
   - SPEC does not mention `LINE_CHARACTERS_READ = 60000` (`plugin/fit/src/lines.ts:7`) or the "(not every line was counted)" note in LOOK.md.
   - Repair: add both edge cases.

5. **Low: D113's "53 designs" reads as 53 letter styles.** D113 says "real letter styles (53 designs at 3 widths, 159 counts)". The test (`apps/studio/e2e/visual.e2e.ts:102-105`) uses 38 Directions plus 15 letter styles; 53 × 3 = 159, so the arithmetic is right. Repair: write "38 Directions and 15 letter styles". The record is an owner-approved row, so ask the owner before editing it.

6. **Low: the research record cannot be checked against itself.** `docs/research/book-frontend-everything-ix.md` honestly says it was rewritten from the session record without re-reading the book, and that two of the six dark patterns are not kept. The six budget numbers (12/1/120/4/4/2) are not in the record, though; they appear only in `loadRules.ts`, so no reader can trace them to a chapter. Repair: list the six budgets with the chapter for each, and mark them "from the session record, not re-read".

7. **Low (process): the reviews are still outstanding.** `redteam/FINDINGS.md` has no rows for the book features yet. PROGRESS says this openly and keeps the features at `"passes": false`. That is consistent with hard rule 12, but this unit is not finished until the reviews are logged.

**Checked and holds**
- **38 Directions and 15 letter styles:** 38 `name:` entries in `directions.ts`, 15 entries in `FONTS`.
- **Limits in code:** `--measure` is `'50ch'` (`tokens.ts:587`). `LINE_CHARACTERS_MAX` is 80, `LINE_CHARACTERS_READ` is 60000, `AREA_RATIO` is 3.
- **Budgets:** 12/1/120/4/4/2 match SPEC, the Studio and `LOAD_RULES`.
- **Hard rule 5:** every load rule has plain text, a source (`owner-file`, pointing to the record), the grade `expert-opinion`, and the review date 2026-12-12.
- **Hard rules 8 and 9:** no added line calls the output "accessible" or "compliant". The only hit is SPEC's "accessible name", which is an HTML term, not a claim. No `apca` anywhere. LOOK.md says level AAA is not required by the Floors.
- **Sandbox:** the hidden frame uses `allow-same-origin` only (`preview.tsx:204`), matching PROGRESS.
- **"Skip to content":** the decline pattern is anchored (`skip( for now)?$`), so this link is not taken as a decline, as SPEC says.
- **LOOK.md headings:** "Line length" and "Look at these" both exist (`look.ts:1152`, `look.ts:1216`).
- **Numbering:** `feature_list.json` holds F040 (2.34) and F041 to F044 (2.35). No stale F040-F043 or section 2.33 reference for the book features remains in code or records; the "2.33" hits are the project-file section.
