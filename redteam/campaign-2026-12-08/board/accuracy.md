## Accuracy and correctness report (ACC), read-only review

**What the code has to get right.** The Studio works out every contrast pair from the colors as they are written to the page (8-bit hex) and calls a pair passing only when its ratio, unrounded, is at or above 4.5 or 3. The Fit check may return status 0 only when nothing that counts deviates or went unmeasured. Receipt figures must never suggest a pass that did not happen. Saving must never lose work.

**Overall.** The core color math (`packages/core/src/color.ts`) holds up. `writtenContrast` and `contrastOverEmitted` measure the quantized colors, the worst-case rounding of a blend is handled, the bisection in `ensureContrast` only ever returns a candidate that it tested as passing, and `figure()` rounds down. The problems sit mainly in the Fit check: where it looks for a text's background, how it handles translucent colors and missing speed samples, and how it rounds the figures in its receipt.

### Finding
- **ID**: ACC-001
- **Location**: `/home/user/Frontend/plugin/fit/src/collect.ts:L513-L525`, `/home/user/Frontend/plugin/fit/src/fit.ts:L503-L513`
- **Severity**: High
- **Category**: accuracy
- **Issue**: The Fit check looks for a text's background only in the text's parent boxes (`parentElement`) and in its own `::before`/`::after` boxes. A text that sits over a positioned box that is not one of its parents gets measured against the wrong background. Examples: a hero panel that is a sibling, an absolutely placed `<img>`, a card that overlaps. The wrong background is often the page color or the white fallback.
- **Evidence**:
  ```ts
  for (let up: Element | null = el; up && unmeasured === ''; up = up.parentElement) { ... const behind = rgbOf(style.backgroundColor); if (a > 0) layers.unshift(behind); if (a === 1) break; }
  ```
  `contrastOf` then starts from `WHITE`. Take dark text over a dark sibling panel, on a light page. The program measures dark on light and reports a pass. With Floor A1 binding, that can give status 0 for text nobody can read. The opposite case (light text over a sibling panel) gives a false deviation. `covered()` (collect.ts L668) already does an `elementFromPoint` test, but only for the content measure, never for contrast.
- **Proposed Revision**: In the per-text loop, sample `document.elementsFromPoint` at the middle of the text's range. Stop at the first parent with an opaque background. If any element in between is not a parent of the text and paints something (alpha of `backgroundColor` > 0, a `backgroundImage`, or `img`/`video`/`canvas`/`svg`/`picture`), set `unmeasured = 'another box lies behind the text'`. With layers set to null, the existing "not measured" path takes over (status 1 unless the Mockup excuses it).
- **Impact on Goals**: Preserves the goals and makes the contrast measure (and status 0) mean what the receipt says it means.
- **Expected Gain**: Stops false passes and false deviations for text over boxes that are not its parents.
- **Confidence**: Medium (lines 380–440 for SVG text were not read in full).
- **Trade-offs**: More texts will read "not measured" on layered designs. Sampling only the middle point can still miss a partial overlap.

### Finding
- **ID**: ACC-002
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L76, L506`
- **Severity**: Medium
- **Category**: accuracy
- **Issue**: When no parent box is opaque, the ground is assumed to be white. A page that sets `color-scheme: dark` (CSS or `<meta name="color-scheme" content="dark">`) gets a dark canvas from Chromium even under a light preference.
- **Evidence**: `let behind = WHITE;` with no check of the root's `color-scheme`. Light text on a dark canvas is measured as light on white, which gives a false deviation. Dark text on that canvas gives a false pass.
- **Proposed Revision**: Have `collect` return `getComputedStyle(document.documentElement).colorScheme`. When it does not offer `light` and no opaque layer was found, mark the text unmeasured ("the ground is the browser's own canvas color"). An alternative is to start from Chromium's dark canvas color, but that is less robust.
- **Impact on Goals**: Preserves the goals: it removes a silent assumption behind the ratios.
- **Expected Gain**: Correct ratios, or an honest "not measured", on dark-scheme pages that set no background.
- **Confidence**: Medium
- **Trade-offs**: A few more unmeasured texts on dark builds that leave the background to the browser.

### Finding
- **ID**: ACC-003
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L567-L573, L697`
- **Severity**: Medium
- **Category**: accuracy
- **Issue**: A translucent drawn color is only listed as information. It is neither compared nor counted as not measured, so it can never change the status. A colour outside the Vision drawn at alpha 0.99 passes the colors measure with status 0.
- **Evidence**: `if (rgba.a < 1) { translucent.add(...); continue; }`, while `notMeasured` = `failed + unreadColors + filtered + frames + foreignShapes`, which leaves translucent colors out. This conflicts with the status rule in the comment at L884: "Not measured is never no deviation".
- **Proposed Revision**: Also collect the Vision's translucent colors (the hex of `rgb(r g b / a)` tokens). A translucent drawn color whose RGB hex is in neither set should count as a deviation, or at least add 1 to `notMeasured`. One whose hex matches stays as information.
- **Impact on Goals**: Restores the status-0 rule ("status 0 only when nothing that counts deviates or is unmeasured").
- **Expected Gain**: Closes an easy way for an off-Vision color to slip past the check.
- **Confidence**: Medium (the current behaviour is documented in the note, so this may be a policy decision for the owner).
- **Trade-offs**: The status changes on builds that use translucent off-palette colors. This needs the owner's decision (hard rule 2).

### Finding
- **ID**: ACC-004
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L617`, `/home/user/Frontend/plugin/fit/src/look.ts:L979, L1136`
- **Severity**: Medium
- **Category**: accuracy
- **Issue**: Contrast figures in the receipt are rounded to the nearest hundredth, half up. The Studio rounds down on purpose for this reason (T3-02, `figure()` in tokens.ts L52).
- **Evidence**: A ratio of 4.497 is counted as a deviation (`ratio < 4.5`) but printed as `"4.50 to 1, where 4.5 to 1 is the usual least"`, so the line contradicts itself. In look.ts, `twoDecimals` and `toFixed(2)` print "4.50 to 1" next to the sentence "the usual least is 4.5 to 1".
- **Proposed Revision**: `const down = (v: number) => (Math.floor(v * 100 + 1e-9) / 100).toFixed(2);` Use it in fit.ts L617 and in place of `twoDecimals` in look.ts.
- **Impact on Goals**: Improves the goals. The receipt stays honest, and the Studio and the Fit check round the same way.
- **Expected Gain**: No more receipt lines that show a failing ratio as reaching the threshold.
- **Confidence**: High
- **Trade-offs**: None.

### Finding
- **ID**: ACC-005
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L676-L682, L703`
- **Severity**: Medium
- **Category**: accuracy
- **Issue**: When the Vision writes P1 or P2 but the browser recorded no speed sample for it, the receipt says "was not measured". The floors measure's `notMeasured` does not count this, so the status can still be 0.
- **Evidence**: `notMeasured` for floors is `failed + (otherEdition ? 1 : written.length > 0 ? floorsCut : 0)`, and `unsampled.length` is never added. The status logic at L890 looks only at `notMeasured`.
- **Proposed Revision**: Change the floors `notMeasured` argument to `failed + (otherEdition ? 1 : written.length > 0 ? floorsCut + unsampled.length : 0)`.
- **Impact on Goals**: Restores "a missing sample is not a pass" (PR31-01) at the status level, not only in the wording.
- **Expected Gain**: Status 1 whenever a written Floor that the program can check went unmeasured on this load.
- **Confidence**: Medium (the current behaviour may be intended; check against SPEC 2.22).
- **Trade-offs**: On a machine where `PerformanceTimeline.enable` fails, every run returns status 1.

### Finding
- **ID**: ACC-006
- **Location**: `/home/user/Frontend/apps/studio/src/platform.ts:L545-L548`
- **Severity**: Medium
- **Category**: accuracy
- **Issue**: When a write to the page database times out, the next write starts at once, but the timed-out write is still running. If the older write lands after the newer one, the database holds stale work.
- **Evidence**: `const next = writing.then(() => withTimeout(db.doc(DOC_PATH).set(...), WRITE_TIMEOUT_MS)); writing = next.then(...)`. The queue moves on when the timeout fires, not when `set` actually finishes. If the browser copy also failed (for example storage full), loading picks the database copy, and the newest edits are lost. That breaks "saving never loses work".
- **Proposed Revision**: Keep the real promise: `const real = writing.then(() => db.doc(DOC_PATH).set(...))`. Pass `withTimeout(real, ...)` to the status line. When a timed-out `real` finally settles and a newer text has been queued since, write the newest text once more. This keeps the "no endless Saving…" fix and restores last-write-wins.
- **Impact on Goals**: Preserves the fix from finding "saving 3" and restores the order of writes.
- **Expected Gain**: No stale overwrite after a slow write.
- **Confidence**: Low-Medium (depends on how the page database orders concurrent `set` calls).
- **Trade-offs**: One extra write after a timeout.

### Finding
- **ID**: ACC-007
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L636`
- **Severity**: Low
- **Category**: accuracy
- **Issue**: The content measure counts a required text as present when it appears as a plain substring anywhere in a shown line.
- **Evidence**: `collapse(line).includes(collapse(wanted))`. A primary action "Book" counts as found inside "Bookkeeping". A business name "Ace" counts as found inside "Place". The result is a false "present".
- **Proposed Revision**: Match on word boundaries: `(' ' + collapse(line) + ' ').includes(' ' + collapse(wanted) + ' ')`, or a Unicode-aware `\b` regex built from the escaped wanted text.
- **Impact on Goals**: Preserves the goals and makes "found" stricter.
- **Expected Gain**: Fixes false passes on short required texts.
- **Confidence**: High
- **Trade-offs**: Punctuation next to a word needs handling; strip it in `collapse` for this test.

### Finding
- **ID**: ACC-008
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L614`
- **Severity**: Low
- **Category**: accuracy
- **Issue**: The bold-large-text threshold is `18.66` px, but WCAG's 14 pt is 18.6667 px.
- **Evidence**: `text.sizePx >= 18.66 && text.weight >= 700`. A bold text at 18.66–18.666 px is held to 3:1 when it should need 4.5:1. That is a lenient pass, the wrong direction for a check.
- **Proposed Revision**: `text.sizePx * 0.75 >= 14 - 1e-6`, or `>= 18.6666`.
- **Impact on Goals**: Preserves the goals.
- **Expected Gain**: The exact WCAG boundary.
- **Confidence**: High
- **Trade-offs**: None.

### Finding
- **ID**: ACC-009
- **Location**: `/home/user/Frontend/plugin/fit/src/floors.ts:L452`
- **Severity**: Low
- **Category**: accuracy
- **Issue**: The Q11 line "link is empty" picks unnamed controls whose label starts with the letter `a`. Labels start with the tag name, and the list includes any `[role="button"]` element.
- **Evidence**: `facts.controlsWithoutName.filter((c) => c.startsWith('a'))`. An unnamed `article`, `aside`, `abbr`, `audio` or `address` with `role="button"` is reported under Q11 as an empty link.
- **Proposed Revision**: `filter((c) => /^a(?:[." ]|$)/.test(c))`
- **Impact on Goals**: Preserves the goals.
- **Expected Gain**: No Q11 deviations that are not links.
- **Confidence**: High
- **Trade-offs**: None.

### Finding
- **ID**: ACC-010
- **Location**: `/home/user/Frontend/packages/core/src/tokens.ts:L270, L293-L296, L307-L311`
- **Severity**: Low
- **Category**: accuracy
- **Issue**: Under Enforce, the highlighter pair (`marked-phrase`) is thinned and reported only if it failed before the repairs. Repairs can move the colors it uses. `fact-labels-in-hero` moves `heroText` and `text-on-hero` moves `heroBg`, so a pair that passed before can fail afterwards.
- **Evidence**: `markerBefore` is computed once, before the loop of repair passes. Afterwards `measurePairs` shows `passes: false`, but `issues` has no entry and the stroke is never thinned. That contradicts the profile's promise that "each such pair is repaired".
- **Proposed Revision**: After the repair loop, add `if (markerApplies(p) && measureMarker(pal) < MARKER_PAIR.required)`, then thin the stroke. Record `markerBefore ??= measureMarker(pal)` at that point so the pair is reported too.
- **Impact on Goals**: Preserves the goals and makes Enforce complete.
- **Expected Gain**: The issues list and `pairs` agree.
- **Confidence**: Medium
- **Trade-offs**: The output changes for affected designs. Check the effect on deterministic export snapshots.

### Finding
- **ID**: ACC-011
- **Location**: `/home/user/Frontend/packages/core/src/color.ts:L144-L148`; claim at `/home/user/Frontend/packages/core/src/tokens.ts:L113-L116, L149-L153`
- **Severity**: Low
- **Category**: accuracy
- **Issue**: `ensureContrastAll` makes two passes and returns without checking the result. The comments claim the field edge and the accent "stand at least 3 to 1 … in every contrast setting". In the Off profile nothing measures this afterwards.
- **Evidence**: `for (let pass = 0; pass < 2; pass++) for (const bg of backgrounds) out = ensureContrast(out, bg, target); return out;` If two backgrounds pull the color in opposite directions, the last move can undo the first.
- **Proposed Revision**: After the passes, check `backgrounds.every((bg) => writtenContrast(out, bg) >= target)`. If that fails, return the candidate that is best against the weakest background, and weaken the comments to "aims at".
- **Impact on Goals**: Preserves the goals: the comment then matches the code.
- **Expected Gain**: A stated invariant that actually holds.
- **Confidence**: Medium (unlikely with today's surfaces, which are close in lightness).
- **Trade-offs**: None.

### Finding
- **ID**: ACC-012
- **Location**: `/home/user/Frontend/apps/studio/src/store.ts:L460-L463`
- **Severity**: Low
- **Category**: accuracy
- **Issue**: `checkStored` runs only when the status is `browser` or `idle`. A tab restored from the back-forward cache while it says "Saved on this page" (`page`) is never checked. The comment above the function describes exactly that failure: a tab that "would go on saying Saved over a project that is no longer stored".
- **Evidence**: `if (!ready || (saved !== 'browser' && saved !== 'idle')) return;`
- **Proposed Revision**: Include `'page'`, or document why the `page` state cannot go stale. One possible reason: in `page` state the browser copy may have failed, which would make `browserCopySeen` out of date.
- **Impact on Goals**: Preserves "never says Saved before it is true".
- **Expected Gain**: No stale "Saved" after a return from the back-forward cache.
- **Confidence**: Low (the exclusion may be deliberate).
- **Trade-offs**: A false "held" if the browser copy failed while the database write succeeded.

### Residual risks
- The Fit parses `oklch()` by clipping each channel (`plugin/fit/src/color.ts:L11-L12`), while the core reduces chroma. They agree only because the Studio writes hex. The canvas conversion in `rgbOf` loses precision for translucent colors at low alpha.
- Pseudo-element underlays count as the whole ground (`solid`) as soon as they overlap the text at all (collect.ts L486, L519).
- The `accent-gradient` headline: the colors between the two ends are not measured. This is honestly listed in `NOT_CHECKED`.
- I did not review the Mockup renderer, `zip.ts` determinism, or most of `App.tsx` and `look.ts`.

### Recommended verification
1. Fit fixtures:
   - dark text inside a transparent wrapper over an absolutely placed dark sibling panel (ACC-001);
   - `:root{color-scheme:dark}` with no background (ACC-002);
   - `color: rgb(255 0 0 / .99)` (ACC-003);
   - a text at a ratio of exactly 4.497 (ACC-004);
   - a Vision with P1 written and the timeline disabled (ACC-005);
   - primary action "Book" with only "Bookkeeping" on the page (ACC-007);
   - bold text at 18.66 px (ACC-008);
   - `<article role="button">` (ACC-009).
2. A property test over random `DesignParams` × the three profiles: under Enforce, every `issues` entry with outcome `repaired` has `after >= required`, and every pair with `passes: false` has an `issues` entry. Also check `writtenContrast` against the hex that is actually written, recomputed with the Fit's `contrastRatio`, so the two code bases agree on every pair.
3. A unit test for `saveProject`: a fake database whose first `set` resolves after the timeout and after a second `set`. The final stored text must be the newest.
