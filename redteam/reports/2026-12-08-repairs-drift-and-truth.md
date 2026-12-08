# Review of the repairs of 2026-12-08: Drift and truth auditor

The owner approved this round of four reviewers (decision D98): the security attacker, the confused first-time user, the drift and truth auditor, and the reviewer subagent, which compares changes with `SPEC.md`. Each reviewer received the code and the running programs, not the builder's conclusions. Each handed its report back as text; this file holds that text word for word, below the line. The scratch folders it names lasted only for the session. What the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of the repairs of 2026-12-08".

---

Drift and truth audit of commits 8c5281b to d8910a3 (2026-12-08). I modified no files and ran no state-changing git commands. Scratch files are in /tmp/claude-0/-home-user-Frontend/05f1e85c-2c2a-5e1e-823f-634a3377d480/scratchpad/review-truth/. I ran no browser tests. The only things I ran were `vitest list` (it collects test names without running them), two `npm view` registry queries and a small script that counts tests in the source.

## Findings

**TRU-R1 (major): D94 gives a false reason for keeping axe-core 4.14.0.**
- DECISIONS.md, row D94, says: "the newest release is 4.14.1 (registry modified 2026-12-05), which shows maintenance and is inside the waiting period of D27, so the pin stays 4.14.0."
- Evidence: `npm view axe-core time --json` shows that 4.14.1 was published on **2026-11-16T11:56Z**, 22 days before 2026-12-08. The date 2026-12-05 is the registry's `time.modified`, and it comes from the canary `4.14.1-canary.f0d05bb`, not from 4.14.1. D27 allows a pin 7 days after release, so 4.14.1 is past the waiting period, not inside it.
- Corrected sentence: "the newest release is 4.14.1, published 2026-11-16 and past the waiting period of D27; the pin stays 4.14.0 so that the plugin matches the repository's root pin, and moving to 4.14.1 is a separate package check."

**TRU-R2 (minor): the new status comment in fit.ts calls an unread text a deviation.**
- plugin/fit/src/fit.ts:887–888 says: "a ratio below its least is then a deviation, and so is a text whose contrast could not be read unless the Mockup holds the same text unread too".
- Evidence: line 893 adds an unexcused unread text to the status through `contrast.texts.unexcused`; it does not add to `deviations`. The receipt's own note (line 690) says such a page "counts as not measured (status 1)". The test for A3-01 in exit.e2e.ts expects `contrast.deviations` to be 0 and `status` to be 1. PROGRESS.md line 120 states this correctly ("changes the status").
- Corrected sentence: "a ratio below its least is then a deviation; a text whose contrast could not be read, and which the Mockup does not leave unread too, counts as not measured and also gives status 1 ("unexcused" below)."

**TRU-R3 (minor): FINDINGS.md and the REPORT.md addendum went stale with d8910a3.**
- redteam/campaign-2026-12-08/REPORT.md, the last line of the Addendum, says: "Still open at High: SW-A4-01, SW-ARB-01, SW-A5-03, SW-A5-10, SW-A5-02, SW-A5-01; all but SW-A4-01 wait for the owner's decision."
- redteam/FINDINGS.md still marks SW-ARB-01 "Needs the owner (status semantics)" and SW-A5-10, SW-A2-02 and SW-A2-03 "Needs the owner".
- Evidence: d8910a3 records the owner's choices for these rows: D95 (SW-ARB-01), D96 (SW-A5-10) and D97 (SW-A2-02, SW-A2-03, A2-14 and others). That commit changed only DECISIONS.md and docs/owner-instructions.md.
- Corrected sentence: "Still open at High: SW-A4-01, SW-ARB-01 (decided in D95, not built), SW-A5-10 (decided in D96, not built), SW-A5-03, SW-A5-02, SW-A5-01; SW-A5-03, SW-A5-02 and SW-A5-01 wait for the owner's decision." The rows' statuses should become "Decided (D9x); not yet built".

**TRU-R4 (minor): PROGRESS says no code changed after the full test run, but a test file did.**
- PROGRESS.md line 123 says: "…The test now expects the corrected sentence, the whole phrase… That test and the five file-opening tests then passed (6 passed). No code changed after the full run."
- Evidence: apps/studio/e2e/studio.e2e.ts (the expected sentence) was edited after the full run, and that edit is in d4cb882. So the final code never passed one complete `npm run e2e`; only 6 tests ran again.
- Corrected sentence: "No product code changed after the full run; only that test's expected sentence changed, and 6 tests ran again, not the full suite."

**TRU-R5 (minor): PROGRESS lists R-14 as repaired and also as still open.**
- PROGRESS.md line 111 (the heading) says: "(… board revisions R-03, R-04, R-14, PERF-006)". Line 124 says: "The board's revisions R-02 and R-05 to R-17 … stay open". R-14 falls inside "R-05 to R-17".
- Evidence: in board/chair.md, R-14 covers ROB-009, ACC-007 (word-boundary matching) and ROB-008 (list limits). Only ROB-009 was repaired. PERF-006 is one part of revision R-10.
- Corrected heading: "(… board revisions R-03, R-04, part of R-14 (ROB-009), part of R-10 (PERF-006))".

**TRU-R6 (minor): two sections changed in version 1.31 keep their old "Last verified" dates.**
- docs/reference/guarantees.md §66.09 says "Last verified: 2026-11-17" and §66.10 says "Last verified: 2026-11-22".
- Evidence: abcae9a rewrote both sections on 2026-12-08: "38 not 33", the axe-core and speed text, and the read-only statement. The changelog for v1.31 says so. The new §66.13 and §66.14 carry 2026-12-08.
- Correction: "Last verified: 2026-12-08" in §66.09 and §66.10.

**TRU-R7 (minor, an omission): PROGRESS leaves one FINDINGS row out of its list.**
- PROGRESS.md line 122 says: "rows SW-A1-01, SW-A3-01, SW-A4-02, SW-A4-03, SW-A1-02 marked fixed, SW-A2-14 annotated".
- Evidence: f2e8c96 also changed SW-A1-06 to "Partly fixed …".
- Corrected sentence: add ", SW-A1-06 marked partly fixed".

## Claims I confirmed
- **8c5281b:**
  - plugin/package.json pins axe-core 4.14.0 and playwright 1.65.0, the same as the root package.json.
  - The new exit.e2e.ts test requires exactly `['axe-core','playwright']` at the root's versions.
  - The README's install step names both libraries.
  - The D94 facts MPL-2.0, "exists" and "not deprecated" hold, and the dependency table has an axe-core 4.14.0 row.
- **3a4e88a:**
  - The dark canvas is handled as claimed: the root `color-scheme`, or else the meta tag, and "dark" without "light". Both walks set `grounded`.
  - The two tests in exit.e2e.ts cover the meta tag, the root style, the light twin and "light dark". Playwright's default context is light.
  - The refresh parser follows the stated forms, and its fit.e2e.ts test checks three forms.
  - S5 loops over script-src, script-src-elem and script-src-attr, and the two DEFECTS rows exist.
- **abcae9a:**
  - CHECKED_PART has 38 keys, and 10 of them are speed requirements (P1, P2, P4–P9, P12, P13).
  - §66.10 says fit-check and fit-look only read, which matches their `allowed-tools: Read`.
  - §66.13 is marked as superseded.
- **d4cb882:** `reader.onerror` gives the stated message, and the new test exists. All five wording fixes in A1-07 and A1-08 are in place; no "backup" remains in screen strings. The DirectionCard subscribes to `a11y`, and `mockupHtml` takes `Pick<Project,'a11y'|'content'>`. "35 to 41 cards" quotes board/chair.md.
- **d8a8ec9:**
  - The "Download my own Directions" button sits under the heading "Your own Directions as a file" inside OwnDirectionForm, which SummaryView renders.
  - The header of vision.ts lists the seven names of VISION_FILES, and themeCss writes colors and `--radius`.
  - The swarm's A1-06 and A3-12 locations match these changes.
- **2ee65f9:**
  - `hundredthsDown` is used in fit.ts and look.ts. Its comment says the Studio's core also rounds down; tokens.ts:52 `figure()` does.
  - The Q11 pattern is correct for the label format (tag, optional .class, optional quoted text).
  - `parseJson` is the only `JSON.parse` in plugin/fit/src. The three token loops pass over null tokens. The receipt's hashes are taken over the raw strings.
  - New worlds are counted per frame, and only the main frame's count decides.
  - Trial 002: only the three lines changed from 1.24 to 1.23, in RECEIPT.md and in receipt.json.
  - fit-look.md now names 3 to 1 for large text, with the 24 px and 18.66 px bold thresholds, matching Floor A1's catalog text.
  - Tests: two R-03 tests (exit.e2e.ts), two R-04 reader tests (fit.e2e.ts and look.e2e.ts), and the late-frame test (fit.e2e.ts).
- **guarantees.md 1.32:**
  - There is one version line. §66.14 exists, S23 is added, and the changelog entry is correct.
  - Every test title that §66.14 names exists word for word.
  - "111 sections, 22 sources" recomputes: S6 is absent, so S1–S23 is 22 sources.
  - The exceptions paragraph is true today: no loop command runs the look, and the code still uses 18.66.
- **FINDINGS and the addendum:** the "Fixed in" commit IDs, and the test files they name, are correct for SW-A1-01, SW-A3-01, SW-A4-02, SW-A4-03, SW-A1-02 and the partial SW-A1-06.
- **D95 to D98:**
  - D96 matches the code as it stands: the default is still `'advise'` and the label still reads "Contrast checks". Both are decided, not built.
  - The 14 pt = 18.667 px figure in D97 is correct.
  - "Seven repair commits" in D98 counts correctly.
  - docs/owner-instructions.md records the four choices.
- **Hard rule 8:** no added line in the range says "accessible", "compliant" or "compliance".

## Claims I could not check
- **Test counts:** "375 unit tests", "4 files, 272 tests", and "7 files, 607 tests, 606 passed, 1 failed".
  - No unit test file changed in the range, so 375 holds if it held before. The suite has 7 e2e files.
  - I could not confirm the test totals without running the suites. `vitest list` does not expand `it.each`, and my count from the source does not match earlier build-log entries either.
- **Other claims:** "each test seen failing before its repair"; "a fresh copy from the registry (3 packages) ran trial 001 at status 0"; "0 broken links of 108".
