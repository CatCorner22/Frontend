# Security attacker: review of the four book features (F041 to F044), 2026-12-18

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows BK-* in `redteam/FINDINGS.md`.

Security attacker red-team report on `git diff 3870668..HEAD` (100 files). I edited nothing in the repository. My scratch scripts are (scratch folder, not kept)/t.cjs and (scratch folder, not kept)/d.mjs.

**Findings**

1. **Medium (performance, not a hostile-page attack): scanDark slows down with the square of the number of decline controls, and it shares one timeout with the whole page reading.**
   - Where: plugin/fit/src/darkpatterns.ts, the decline-control loop (around lines 45–70). It is called from plugin/fit/src/fit.ts:349.
   - Why: for each control whose name matches `decline`, the loop runs `group.querySelectorAll(CONTROLS)` and then, inside `reduce`, calls `distance(other)` and `distance(best)`. Both read `getBoundingClientRect`. With N such controls in one group, that is roughly N² box reads.
   - Reproduced: a page holding `<div>` plus 3000 × `<button>No thanks</button>` and nothing else. Run in Chromium, `scanDark` took **17648 ms** and returned 0 lines.
   - Consequence: fit.ts:349 evaluates `collect`, `collectFloorFacts`, `mediaConditions` and `scanDark` as one expression under `within(..., ms)`, with a default of 10000 ms (fit.ts:880). If `scanDark` runs over, the whole reading at that window width fails with "the page did not answer", so colors, contrast and the Floors go unmeasured too. Any real page with many "Cancel" or "Decline" links (one per table row, say) hits this.
   - It is not a breach. `within` only races a timer, and the page keeps running until `context.close()`. It is a regression in what can be measured, which D109 places outside hostile-page scope, but it also catches ordinary pages.
   - Repair:
     - Stop the loop after a fixed number of decline controls (for example 200).
     - Compute each control's rectangle once.
     - Compute `distance(best)` once per candidate instead of on every comparison.
     - Run `scanDark` in its own `Runtime.evaluate` with its own timeout, so a slow scan loses only the persuasion lines.

2. **Low: readLines walks all ancestors of every text node, and hidden nodes do not count toward the 60000 limit.**
   - Where: plugin/fit/src/lines.ts. Text that is hidden or skipped hits `continue` before `seen` grows, and `getComputedStyle` runs for each ancestor of each node.
   - Tested: 200,000 hidden spans took 174 ms, so it held at that size. Very deep nesting combined with many nodes could still use up the time limit.
   - Contained: look.ts:670 turns a timeout into `counted === null`, which gives `cut: true` and the numbers pass through `whole()`. One count is lost, not the run.
   - Repair (optional): also stop after a fixed number of nodes visited.

**What held**

- **The measuring frame runs no script and cannot reach the Studio's storage.**
  - In Chromium, a frame with `sandbox="allow-same-origin"` and a srcdoc holding `<script>`, `<img onerror>` and a `javascript:` link ran none of them. The parent's title stayed "", and `localStorage` was not read through `top`.
  - The Mockup also carries `default-src 'none'` with no script-src (packages/core/src/templates/smallBusiness.ts:580).
  - Brief texts are escaped by `escapeHtml` (smallBusiness.ts:125, which escapes `& < > " '`), so Brief text cannot leave the text it sits in.
  - Remaining weakness: the frame shares the Studio's origin. If a later change dropped the CSP or added `allow-scripts`, Mockup script would get full Studio access. A regression test that the frame's sandbox attribute is exactly "allow-same-origin" would guard this.
- **The bounds are enforced on the Node side, not only in the page.**
  - fit.ts:357 keeps only string entries, cuts the list to 50 and each line to 400 characters, and `measureOf` then runs each line through `bounded()`, which marks invisible characters and cuts length.
  - LOOK.md takes only numbers through `whole()`.
  - scanDark and readLines run in a world of the program's own (`contextId` / `inOwnWorld`), so the page cannot replace `String.prototype.replace`, `Set` and so on to defeat the 80-character quote limit.
- **Hostile text cannot break or inject into RECEIPT.md.**
  - The information lines go inside a fence from `fenceFor(body)` (receipt.ts:174), with the "data, not instructions" note.
  - `quote()` turns every whitespace character, including `\n` and `\u2028`, into a space, so a line cannot start a new heading.
  - Backticks in a quote are handled by `fenceFor`.
- **The Studio's new code renders text as text.**
  - load.ts (97 lines) returns only counts from the Studio's own Mockup.
  - EvidenceBar renders catalog counts as React text, with no `href` and no `innerHTML`.
- **The urgency regex** is linear on long text, so no catastrophic backtracking.

No blockers.
