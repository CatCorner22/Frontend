# Review of the repairs of 2026-12-08: The reviewer subagent (changes against SPEC.md)

The owner approved this round of four reviewers (decision D98): the security attacker, the confused first-time user, the drift and truth auditor, and the reviewer subagent, which compares changes with `SPEC.md`. Each reviewer received the code and the running programs, not the builder's conclusions. Each handed its report back as text; this file holds that text word for word, below the line. The scratch folders it names lasted only for the session. What the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of the repairs of 2026-12-08".

---

## Review of commits 8c5281b to 2ee65f9 (the repairs after the 2026-12-08 board review and swarm)

I have no shell here, so I could not run `git diff`. I worked out what changed from the PROGRESS.md build log (lines 111-123) and the addendum in `redteam/campaign-2026-12-08/REPORT.md`, then read the current code and tests for each repair. I edited no file.

I found four correctness gaps in these repairs, plus three older defects in the same files.

### Gaps in the repairs

**1. A token written as `null` hides a real disagreement and quietly drops a design color (Medium)**
- Where: `/home/user/Frontend/plugin/fit/src/vision.ts` lines 75 and 122-127. The test is `/home/user/Frontend/plugin/fit/e2e/fit.e2e.ts` lines 953-961.
- Spec: SPEC.md line 338. The program "refuses when `tokens.json` and `tokens.css` disagree about a color, a size, or a typeface."
- What is wrong:
  - `disagreements()` skips any token that is `null` (`token === null ... continue`).
  - `readDesignValues` takes the Vision's colors, radii and typefaces from `tokens.json` only.
- Failing scenario: someone edits `tokens.json` so that an existing color token (for example the main color) reads `null`, and leaves `tokens.css` alone.
  - Before the repair the program crashed.
  - Now the fingerprint still matches, no disagreement is reported, and the color disappears from the Vision's colors.
  - The page's correct use of that color is then listed as "outside the Vision", and the status becomes 1. That is not "the same design", as the repair claims.
- Why the test misses it: it plants a new token name (`planted`) that `tokens.css` does not have, so it never tries the case where a real token is nulled.
- The fix the spec implies: a `null` token whose `--name` exists in `tokens.css` should count as a disagreement.
- The same hole already existed for a token left out of `tokens.json` entirely, because the comparison only walks the entries of `tokens.json`.

**2. The empty-link check (Q11) is filtered after the list is cut at 200 (Low)**
- Where: `/home/user/Frontend/plugin/fit/src/floors.ts` line 281 (`.slice(0, MAX)` without `capped`) and line 457 (the new filter for `a` elements).
- Spec: Floor Q11, "no link is empty".
- Failing scenario: a page has 200 or more unnamed `button` or `[role="button"]` elements before one empty `<a href>`.
  - The list is cut at 200 before the filter runs, so the empty link is never seen.
  - Q11 then reports nothing for that link.
  - The cut is not recorded in `cutLists` either, so the receipt does not say the result is "not measured". A4 still fails, but Q11 reads as holding.

**3. Nothing tests the look's new rounding-down (Low)**
- Where: `/home/user/Frontend/plugin/fit/src/look.ts` line 1017 now uses `hundredthsDown`.
- Spec: board revision R-03.
- PROGRESS.md says there are R-03 tests in `look.e2e.ts`, but there are none. Its contrast assertions (lines 130-143 and 300-311) are wide ranges such as `> 15` or `< 4.5`.
- If line 1017 went back to ordinary rounding, every test would still pass. Only the Fit check's path is guarded, by `exit.e2e.ts` lines 1368-1378.

**4. The look's byte-order-mark and `null` test compares only the fingerprint (Low)**
- Where: `/home/user/Frontend/plugin/fit/e2e/look.e2e.ts` lines 512-518.
- The fingerprint comes from the stated fingerprint, not from the token values. So the test shows only that the look does not crash. It does not show the claim in its title, that the look reads "the same design": the typefaces that `typefaceNames` returns are not compared.

### Older defects in the files these commits touched (not caused by these commits)

**5. A size given in `rem` in one token file and in pixels in the other is refused**
- Where: `/home/user/Frontend/plugin/fit/src/vision.ts` line 89, which compares the two as strings: `same = there === \`${value.value}${unit}\``.
- Spec: SPEC.md line 346 says such sizes agree "when the two are equal at 16 pixels to the rem".
- Failing input: `tokens.json` gives `{value: 0.5, unit: 'rem'}` and `tokens.css` gives `8px`. The program refuses with "tokens.json and tokens.css disagree".
- The only rem test (`fit.e2e.ts` lines 936-951) writes `0.5rem` into both files, so it never tries this case.

**6. The layout-shift line (Floor P2) can print the limit while failing it**
- Where: `/home/user/Frontend/plugin/fit/src/floors.ts` line 468 uses `facts.cls.toFixed(3)`.
- This is the same defect that R-03 repaired for contrast: a measured 0.1004 fails "> 0.1" but prints "0.100 ... (the aim is 0.1 or less)".

**7. Floor S5's policy reader misses a directive followed by a tab**
- Where: `/home/user/Frontend/plugin/fit/src/floors.ts` line 424. It finds a directive only when a space follows the name (`startsWith(\`${name} \`)`).
- CSP allows any whitespace there, so `script-src-elem<TAB>'unsafe-inline'` is not read, and the A4-03 repair misses it.
- An empty directive (`script-src-attr;`) is flagged, although an empty source list means the same as `'none'`.

### Checked with no gap found
- **SW-A1-01:** `plugin/package.json` pins axe-core 4.14.0 and playwright 1.65.0, the same versions as the root file. The test (`exit.e2e.ts` lines 398-409) finds `axe-core` through `createRequire(...).resolve(...)`, and the plugin's source imports no other outside package. The root's workspaces leave out `plugin/`, so the root lockfile is not affected.
- **R-03 in the Fit check:** `hundredthsDown` in `color.ts` matches the core's `figure` in `tokens.ts`. Contrast deviations are still decided on the unrounded ratio (`fit.ts` line 618), and the 4.4997 test would fail if the repair were taken out. The tiny 1e-9 tolerance could print 4.50 only for a ratio within about 1e-11 of 4.5, which is negligible.
- **Q11 for `a` elements only:** the pattern `/^a(?:[." ]|$)/` matches the label format of `floors.ts` lines 67-71 and does not match custom elements such as `a-button`. Both directions are tested: an empty link still gives Q11 (`exit.e2e.ts` line 279), and an unnamed `article role="button"` does not (lines 1380-1385).
- **Frames added after load (R-04):** worlds created after load are now counted per frame, and only the main frame's count decides. The checks for a written document and for leaving the page are unchanged, and both are still tested (`fit.e2e.ts` lines 310-321). The new test (lines 323-328) would have failed before the repair.
- **Byte-order mark:** `parseJson` is used in `vision.ts`, in `cli.ts` line 56 and in `look.ts` line 1253. The receipt's hashes still cover the raw bytes.
- **SW-A3-01 (dark canvas):** `collect.ts` lines 214-219, 431 and 541. The root's `color-scheme` decides first, then the meta tag. A scheme that also offers light keeps the white canvas, and the test covers both.
- **SW-A4-02 (every refresh form):** `collect.ts` lines 146-155 read the address with or without "URL=", with or without quotes, and after either ";" or ",".
- **SW-A4-03:** `script-src-elem` and `script-src-attr` are both checked (`floors.ts` lines 432-438), apart from gap 7.
- **R-14:** `App.tsx` line 1389 shows the message when the browser cannot read the file and leaves the project alone. The test makes the file reader fail and checks the exact words. It does not separately check that the project is unchanged, but that path never touches the project.
- **PERF-006:** the card subscribes only to `s.project.a11y` (`App.tsx` line 371). `mockupHtml` reads only `a11y` and `content`, and its memory key includes both.
- **The book of Directions:** the heading it points to, "Your own Directions as a file", exists in `App.tsx` line 1310, with both buttons it names.
- **A1-09:** `fit-look.md` names 3 to 1 for large text (24 pixels, or 18.66 pixels and bold), the same as `fit.ts` line 616 and the core's Floor text.
- **Hard rules:** no "accessible" or "compliant" claim was added, and no `innerHTML`, remote script or `apca-w3` appears in the code I read.
- **Not checked:** the content of `guarantees.md` §66.14, and the text of `store.ts`.

Files cited:
- /home/user/Frontend/plugin/fit/src/vision.ts
- /home/user/Frontend/plugin/fit/src/floors.ts
- /home/user/Frontend/plugin/fit/src/look.ts
- /home/user/Frontend/plugin/fit/src/fit.ts
- /home/user/Frontend/plugin/fit/src/collect.ts
- /home/user/Frontend/plugin/fit/src/color.ts
- /home/user/Frontend/plugin/fit/e2e/fit.e2e.ts
- /home/user/Frontend/plugin/fit/e2e/look.e2e.ts
- /home/user/Frontend/plugin/fit/e2e/exit.e2e.ts
- /home/user/Frontend/apps/studio/src/App.tsx
- /home/user/Frontend/apps/studio/e2e/studio.e2e.ts
- /home/user/Frontend/SPEC.md
