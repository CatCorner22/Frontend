# Reviewer subagent (comparison with SPEC.md): review of the four book features (F041 to F044), 2026-12-18

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows BK-* in `redteam/FINDINGS.md`.

I had no shell, so I could not run `git diff 3870668..HEAD`. I found the changed code by searching for the text in SPEC.md section 2.35 and read it. I ran no tests; everything below comes from reading the code. Each feature broadly does what the section and its steps require. These are the gaps, most important first.

**F041, evidence bar: no gaps found.** Code: `/home/user/Frontend/apps/studio/src/App.tsx:1700-1712`. The list has the required accessible name and one "N of M: <basis>" item for each part of `evidenceMix`. The test at `/home/user/Frontend/apps/studio/e2e/studio.e2e.ts:369` checks the counts on "Menu (navigation)". The FTU-17 test at `studio.e2e.ts:2699` checks that the preview keeps at least 30% of a 1280 by 720 window, on the Step `#accent`.

**F042, line length.** `readLines` (`/home/user/Frontend/plugin/fit/src/lines.ts`), the look wiring (`/home/user/Frontend/plugin/fit/src/look.ts:670, 1105, 1216-1225`) and the tests (`/home/user/Frontend/apps/studio/e2e/visual.e2e.ts:101`, `/home/user/Frontend/plugin/fit/e2e/look.e2e.ts:374`) cover all three steps, including "never blocks status 0". Gaps:
- `visual.e2e.ts:113`: the test draws only the `'services'` page of the Mockup. A long line in another page or Template passes unseen, so "every Direction" is checked on one page only.
- `look.ts:672`: when the counter throws, the result is 0 lines with `cut: true`. A failed count then looks like a cut count with zero long lines, and nothing under "Look at these" says the count failed. That weakens the honest receipt.

**F043, cognitive-load counts.** The rules are at `/home/user/Frontend/packages/core/src/catalog/loadRules.ts:52-68`: six budgets, graded expert opinion, with the required "Holds/Does not hold: name. Measured: N (budget B)." text. The test (`studio.e2e.ts:2300`) checks the six rows, the heading and `sandbox="allow-same-origin"`. Gaps:
- `/home/user/Frontend/apps/studio/src/load.ts:67`: "filled buttons" counts only `A` and `BUTTON`. A filled `<input type="submit">` or a filled `[role=button]` is counted as a control but never as a filled button, so two filled submit inputs still show "Holds" for the budget of 1.
- No test checks a "Does not hold" result for any count. The test regex accepts either word, so every count could be wrong and the test would still pass.

**F044, Persuasion.** Code: `/home/user/Frontend/plugin/fit/src/darkpatterns.ts`. Tests: `/home/user/Frontend/plugin/fit/e2e/fit.e2e.ts:136-166`, covering an empty list on the reference build, a note containing "cannot", the four planted patterns, and deviations staying 0. Gaps:
- `darkpatterns.ts:30-34`: urgency wording is matched one text node at a time. `<p>Only <strong>2</strong> left</p>` is split across nodes and is never listed.
- `darkpatterns.ts:23`: a checkbox's label is read only from a `<label>` element. A pre-checked box named by `aria-label` or `aria-labelledby` ("Share with partners") is not listed.
- `darkpatterns.ts:45-46`: both patterns are anchored at the start of the control's name. A shaming decline that does not begin with the expected words, such as "Sorry, I don't want to save", is not listed.
- Edge case "A 'Skip to content' link is not a decline control": the code handles it, because `skip( for now)?$` must match the whole name. No test exercises it directly (no match for "Skip to content" in `fit.e2e.ts`). It is covered only if the reference build happens to contain such a link.

The gaps I would fix before setting `"passes": true` are the `load.ts:67` undercount and the missing "Does not hold" test (F043), and the split-text urgency miss (F044). The rest are narrower coverage or test gaps.
