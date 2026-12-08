# Board of Advisors – Optimization Review: Frontend Focus

This was a read-only review. I edited no files and ran no tests. I read all five reports in full and checked the evidence behind every finding whose rank depends on it against the code. I also used your two run results: ROB-005's line-ending claim is false; ROB-004 is true.

## Goals Restatement
1. **Studio:** the owner picks Options one Step at a time, and the Studio writes the Vision (7 files). Saving never loses work and never says "Saved" before it is true. Every action is drawn within about 72 ms.
2. **One contrast function** (WCAG 2.x, compared without rounding). A pair the Studio calls passing also passes when drawn.
3. **Fitter:**
   - It measures a build at 375, 768 and 1280 px.
   - Status 0 only when nothing that counts deviates or went unmeasured. Status 1 for a deviation, for something not measured, or when no Floor was checked. Status 2 is a refusal.
   - axe-core findings are information only. There are at most 3 repair rounds.
   - Inputs are untrusted: no page script runs by default, and the axe window enforces a CSP.
   - The receipt never claims that a page meets a standard.
4. **Deterministic export:** the same project gives byte-identical files.
5. **Hard rules:** core has no React or browser API, no innerHTML, no script in Mockups, no APCA, and pinned dependencies.
6. **The owner's request:** the code should be "neat and tidy inside, pretty under the hood", with every behavior kept (375 unit tests, 592 browser tests). Changes to scope, stack, defined terms or Fit-check policy need the owner's approval in DECISIONS.md (hard rule 2).

**My assumption.** "Every behavior kept" applies to tidy work. A change that fixes a confirmed defect inside current policy is allowed, but must be labelled as a behavior change and committed on its own. Each revision is tagged:
- **(a)** keeps behavior exactly (a safe tidy);
- **(b)** changes behavior to fix a defect within current policy;
- **(c)** changes Fit-check policy or saving behavior, so it needs the owner's decision.

## Findings Summary
- The five reports hold 53 findings. After merging, 49 unique findings remain.
- **Merges:**
  - STR-001 + CLR-005: the copied sandbox.
  - CLR-001 + the status part of STR-004: the status read from the heading's wording.
  - STR-004 (splitting the file) + CLR-004: measures().
  - ACC-006 + ROB-003 part (b): the order of writes to the page database.
  - PERF-005 + STR-006 step 4: whole-store subscriptions.
  - PERF-003 + PERF-004: the repeated walks inside collect().
  - CLR-008 + STR-012a + the doc-comment part of STR-005: misplaced doc comments.
- **By severity:** Critical 0, High 6, Medium 25, Low 18.
- **By category:** accuracy 12, robustness 9, structure 13, clarity 9, performance 6.
- **Proven false in part:** the Windows line-ending part of ROB-005. With the `m` flag, `$` matches before `\r`.
- **Confirmed by reading the code:** ACC-001, 003, 004, 005, 007, 008, 009, 010; ROB-001, 002, 005 (the byte-order-mark and null-token parts), 007, 008, 009; ACC-006/ROB-003; CLR-001 (four `startsWith('Contrast: required')` sites); CLR-008; the copied sandbox (look.ts:192–204 repeats fit.ts:75, :85 and :150); PERF-001; the five calls to `deriveTokens` in PERF-008.
- **Overall.** The core colour math is sound, and the Studio's drawing path is well defended. The real risks are in the Fit check: one false-pass path in contrast, one way to hang the run, and several small receipt defects. Saving has two gaps that only show on the private page, and those need the owner. The tidy work is real but should come after the defect fixes and the safety nets.

## Prioritized Proposed Revisions

### R-01 Contrast is measured against the wrong background when the text sits over a box that is not one of its parents (from ACC-001) — (c) the owner decides; a disclosure line is offered as (b) in the meantime
- **Location:** plugin/fit/src/collect.ts:513–525 (walks `parentElement` only); fit.ts:503–513 (`contrastOf` starts from WHITE).
- **Primary Category / Severity:** accuracy / High
- **Issue:** Dark text inside a see-through wrapper, over a dark sibling panel or an absolutely placed image, is measured against the page colour or white. Floor A1 then reports a pass, and the status can be 0. The opposite case gives a false deviation. Searching the receipt texts and fit.ts turned up no sentence that states this limit, so the receipt is silent about it.
- **Proposed Change (the owner chooses):**
  - **Option 1 (ACC-001):** in the per-text loop, call `document.elementsFromPoint` at the middle of the text's range and stop at the first opaque parent. If a box that is not a parent paints in between (a background alpha above 0, a background image, or an img, video, canvas, svg or picture), set `unmeasured = 'another box lies behind the text'`. The existing "not measured" path, with the Mockup excuse, then decides the status.
  - **Option 2 (my wording of ACC-001's own trade-off; a (b) change for the meantime):** add one sentence to the contrast note saying that only the text's parent boxes and their ::before and ::after boxes are read as its background.
- **Expected Gain:** No false status 0 for unreadable text on layered pages.
- **Goal Preservation Check:** This restores "status 0 only when nothing that counts deviates or is unmeasured". Option 1 adds "not measured" texts on layered designs, which raises status 1 on real builds. That is a policy effect, hence (c).
- **Trade-offs:** More unmeasured texts. A single middle point can miss a partial overlap.
- **Confidence:** High that the defect exists; Medium on the fix design.
- **Recommended Verification:** A fixture with dark text in a see-through wrapper over a dark positioned sibling, with A1 written. It must not give status 0. Then the full Fitter e2e suites.

### R-02 Bound every call to the browser's debugging connection, and give the run one overall deadline (from ROB-001; also the `closeSoon` helper of CLR-005) — (b)
- **Location:** fit.ts:332 (`Page.getFrameTree`), :336 (`Runtime.evaluate` of timeOrigin), :344 → `lcpIdentity` :214–222, runAxe :832–849 and :860 (`await context.close()` with no limit); look.ts:535; cli.ts has no watchdog.
- **Primary Category / Severity:** robustness / High
- **Issue:** With `--run-scripts`, a page that keeps its main thread busy after `load` stalls these unbounded calls, and `fit()` never returns 0, 1 or 2. That stalls the repair loop for good.
- **Proposed Change:**
  - Wrap each `session.send` in `readAt`, `speedSample`/`lcpIdentity`, `runAxe` and look.ts's `shootTexts` in `within(..., ms, 'the page did not answer')`.
  - In runAxe's `finally`, use `await within(context.close(), 5000, 'close').catch(() => undefined)`.
  - Add one overall deadline in `fit()`, derived from `ms`. It should be well above the worst legitimate reading: about (ms + 1 s) + 3 s + 2 s + 4·ms, so 90 s or more at the default. When it expires, close the browser and report each unfinished reading as a load failure ("the page did not answer"), which gives status 1.
- **Expected Gain:** The Fitter always ends with a defined status.
- **Goal Preservation Check:** Any run that finishes today gives the same result. A hang becomes a status-1 load failure, which the current policy already defines.
- **Trade-offs:** A very slow but honest page may now fail where it would once have answered late.
- **Confidence:** High that the calls are unbounded; Medium-High that the hang happens as described (not run).
- **Recommended Verification:** A new e2e build with `addEventListener('load',()=>setTimeout(()=>{for(;;);},0))` under `--run-scripts`. It must end with status 1 within the deadline. Then the existing fit, look and exit e2e suites, unchanged.

### R-03 Small receipt and Floor defects, one commit each (from ACC-004, ACC-008, ACC-009) — (b)
- **Location:** fit.ts:617 (`ratio.toFixed(2)`); look.ts:979 (`twoDecimals` uses Math.round) and :1136; fit.ts:614 (`18.66`); floors.ts:452 (`startsWith('a')`).
- **Primary Category / Severity:** accuracy / Medium (ACC-004), Low (ACC-008, ACC-009)
- **Issue:**
  - A ratio of 4.497 is counted as below the least, yet printed as "4.50 to 1, where 4.5 to 1 is the usual least". The Studio's `figure()` in tokens.ts:52 rounds down for exactly this reason.
  - 18.66 px is just below 14 pt (18.6667 px), so a small band of bold text is held to 3:1 instead of 4.5:1. That is too lenient.
  - The labels start with the tag name (floors.ts:70), so an unnamed `article`, `aside`, `abbr`, `audio` or `address` with `role="button"` is reported under Q11 as an "empty link".
- **Proposed Change:**
  - Use `Math.floor(v * 100 + 1e-9) / 100` with `toFixed(2)` in fit.ts:617 and in place of `twoDecimals` in look.ts.
  - Change the test to `text.sizePx * 3 >= 56 - 1e-9` (14 pt), or `>= 18.6666`.
  - Change the filter to `/^a(?:[." ]|$)/.test(c)`.
- **Expected Gain:** No receipt line that contradicts itself, the exact WCAG boundary, and no false Q11 lines.
- **Goal Preservation Check:** All three tighten honesty within the current rules. A status changes only in the 18.66–18.667 px band and for non-link Q11 entries.
- **Trade-offs:** A test that asserts the old figures must be updated. Name that change in the commit; it is not a weakening.
- **Confidence:** High
- **Recommended Verification:** Unit cases for 4.497, bold text at 18.66 px, and `<article role="button">`. Then `npm run check` and the Fitter e2e suites.

### R-04 False refusals and false "replaced itself" failures in the Fitter's input handling (from ROB-005 part, ROB-002) — (b)
- **Location:** plugin/fit/src/vision.ts:93 and :114–126 (token loops); cli.ts:91 (`raw.toString('utf8')` keeps the byte-order mark); fit.ts:299–304 and :343 (`worldsAfterLoad` counts every frame).
- **Primary Category / Severity:** robustness / Medium
- **Issue:**
  - A byte-order mark at the start of `tokens.json` gives "not valid JSON".
  - A `null` token crashes with "Cannot read properties of null". `disagreements` at line 67 guards against this; the three later loops do not.
  - A page that adds an iframe after load fails every reading as "the page replaced itself".
- **Proposed Change:**
  - Strip a leading U+FEFF before `JSON.parse`. The hashes stay over the raw bytes.
  - Add `if (typeof token !== 'object' || token === null) continue;` to the three loops.
  - Count worlds created after load per frame, and compare only the main frame (`frameTree.frame.id`).
  - Drop ROB-005's line-ending normalization (see Rejected).
- **Expected Gain:** Status 2 only for real mismatches, and the right diagnosis for pages with frames.
- **Goal Preservation Check:** The fingerprint check stays exactly as strict. `document.open` is still caught by the main-frame count and by WATCH. Child frames are already counted as not measured through `collected.frames`.
- **Trade-offs:** None of note.
- **Confidence:** High for the mark and null parts; Medium that the frame case happens as described (not run).
- **Recommended Verification:** A unit test for a Vision folder with a byte-order mark and one with a null token. An e2e build that inserts a `srcdoc` iframe after load under `--run-scripts`: the receipt must name the frame, not "replaced itself".

### R-05 Decide the exit status from data, not from the wording of a heading (from CLR-001, STR-004's status part, CLR-002) — (a)
- **Location:** fit.ts:700 (sets the title), :888–890 (status); cli.ts:166, :173; receipt.ts:162; fit.ts:364, :519, :523 (`endsWith('two seconds later')`), :910 (`startsWith('A page that recognizes the check.')`); receipt.ts:142 (the fixed phrases "three seconds" and "two seconds").
- **Primary Category / Severity:** clarity, protecting accuracy / High
- **Issue:** Whether contrast counts toward status 1 is decided four times by `startsWith('Contrast: required')`. Rewording the heading under the plain-language rule would silently turn status 1 into status 0. The last reading, and the line that gets swapped, are found by their wording in the same way.
- **Proposed Change:**
  1. Create plugin/fit/src/status.ts with `statusOf(measured, loadFailures, contrastBinds: boolean): 0 | 1`, moving the logic of fit.ts:888–890 unchanged.
  2. Have `measures()` return `binding`, which it already computes at fit.ts:663. Pass it to `statusOf` and into `FitResult` for cli.ts. Make the title a function of `binding`.
  3. Keep receipt.json byte-identical. receipt.ts and cli.ts read one exported predicate, `contrastBinds(m)`, in one place. Adding a `binding` field to receipt.json changes the file's shape, so offer it to the owner as optional.
  4. Add `phase: 'reduced' | 'settled' | 'later'` to `Pass`. Make `STILL_NEEDS_A_PERSON` a list of `{ id, text }`. Add a test that ties "two seconds" and "three seconds" to `LATER_MS` and `ANIMATIONS_MS`.
- **Expected Gain:** The status rule becomes testable in `npm test` without Chromium, and a reworded heading can no longer change an exit code.
- **Goal Preservation Check:** The same status for the same inputs, the same RECEIPT.md, and the same receipt.json.
- **Trade-offs:** Two small type additions.
- **Confidence:** High
- **Recommended Verification:** New `statusOf` unit tests for every branch, including one that changes the title and asserts that the status stays the same. The trial receipts in plugin/fit/trials/*/receipt.json must regenerate byte-identical. Then the Fitter e2e suites.

### R-06 One sandbox module and one safe-files module for the Fitter (from STR-001, CLR-005, STR-002) — (a)
- **Location:** fit.ts:75, :85, :143–157, :169 (a literal `'refraction-fit-check'` instead of `WORLD`), :262–293, :817–828, :985–990; look.ts:192–204, :574–616; cli.ts:17–47 and :75–106; look-cli.ts:19–60.
- **Primary Category / Severity:** structure / High (the containment rules of hard rule 10 exist in two copies that have already drifted)
- **Issue:** `OWN_SITE`, `DEAD_PROXY`, `within`, `failureSentence`, the serve-once route, the WebSocket block and the WebRTC stub are copied by hand into look.ts. `readText`, `writeNoFollow`, `FILE_MAX` and the link refusal are copied between the two CLIs. look.ts also imports `LAUNCH_ARGS` and `WIDTHS` from fit.ts, so the dependency points the wrong way.
- **Proposed Change:**
  - **sandbox.ts:** the constants, `within`, `closeSoon`, `sealedContext(browser, opts)`, and `serveOnce(context, html, { onOwn, onOther, extra })`. Keep the per-module `WORLD` names and the two different WebSocket and WebRTC callbacks as explicit arguments, so today's differences (fit.ts logs; look.ts closes silently) stay visible.
  - **safeFiles.ts:** the file helpers, with an `onRead` callback for cli.ts's `onDiskOf`.
  - Use `WORLD` at fit.ts:169.
  - Re-export the moved names from fit.ts for one release.
- **Expected Gain:** One place to audit containment, about 80 fewer lines in fit.ts, and dependencies that run one way (cli → fit/look → sandbox).
- **Goal Preservation Check:** No network rule, refusal sentence or receipt text changes.
- **Trade-offs:** Red-team reports that quote file and line references will point to old locations.
- **Confidence:** High
- **Recommended Verification:** `npm run check`; the fit, look and exit e2e suites, unchanged; the link and pipe refusal tests. `grep DEAD_PROXY plugin/fit/src` must show one definition.

### R-07 A fast parity test between core and the Fitter (from STR-003, CLR-009's constants part, ACC-011, ACC's verification point 2) — (a); the generated-file mechanism is (c)
- **Location:**
  - The fingerprint: packages/core/src/vision.ts:58–77 against plugin/fit/src/vision.ts:30–59.
  - The fingerprint markers and `FLOORS_EDITION`.
  - The contrast math: core color.ts:168–175 against plugin/fit/src/color.ts:58–71.
  - `ensureContrastAll` (core color.ts:144–148) and its claim in tokens.ts:113–116 and :149–153.
- **Primary Category / Severity:** structure, protecting accuracy / Medium
- **Issue:** The Fitter stands alone on purpose. Only the slow browser suite checks that core and the Fitter agree on the fingerprint, the markers, the Floors edition and the WCAG formula. The goal "a pair the Studio calls passing passes when drawn" rests on that agreement.
- **Proposed Change:**
  - **Now (a):** add a Vitest unit test that imports both sides and checks four things:
    1. `fingerprint` equals `fingerprintOf` over a sample Vision;
    2. the Fitter's marker patterns find every marker core writes;
    3. the editions are equal;
    4. `writtenContrast` equals the Fitter's `contrastRatio` over random hex pairs.
  - Add a property test: under Enforce, every pair with `passes: false` has an issues entry; every `repaired` entry has `after >= required`; `ensureContrastAll` meets its stated 3:1. If that test fails, fix the code (ACC-011) or weaken the comment to "aims at".
  - In plugin/fit/src/vision.ts, name `FINGERPRINT_JSON_KEY` and `FINGERPRINT_META` as constants, with comments that point to core.
  - **Owner decision (c):** STR-003's `contract.ts` with a generated copy and a sync script is a change to the build.
- **Expected Gain:** A drift between core and the Fitter fails in `npm run check`, not in e2e.
- **Goal Preservation Check:** Tests and constants only; no output byte changes.
- **Trade-offs:** Confirm that the unit-test setup reaches plugin/fit. If it does not, put the test under core's tests and import the Fitter's files.
- **Confidence:** Medium-High
- **Recommended Verification:** The test passes on today's tree, and fails after one character of a marker sentence is changed.

### R-08 A guard that keeps collect() self-contained, then a test that compares its output before and after a change (from STR-012c) — (a)
- **Location:** plugin/fit/src/collect.ts:72–817; also `readBrief`, `mediaConditions` and `collectFloorFacts`.
- **Primary Category / Severity:** structure, protecting accuracy / Low on its own, but it is a prerequisite for R-11 and R-12
- **Issue:** These functions are sent into the page as text with `toString()`. A refactor that makes them reference an outside name breaks the page reading at run time, and the type checker does not see it.
- **Proposed Change:**
  - Add a unit test that evaluates `collect.toString()` in a bare scope and fails on any free outside name (or an ESLint rule that does the same).
  - Keep a small set of fixture pages, and save the JSON that `collect` returns for each, as the reference for R-11's memoization.
- **Expected Gain:** Makes the performance and limits work in collect() safe to do.
- **Goal Preservation Check:** Tests only.
- **Confidence:** High
- **Recommended Verification:** The test fails when a module constant is referenced inside `collect`.

### R-09 Cut the Fit check's wall time without touching the readings (from PERF-001, PERF-002, PERF-007) — (a); do it after R-02
- **Location:** fit.ts:879–880 (brief, then axe, in sequence); :993 (three `readInOwnWorld` sessions); look.ts:1208–1210 (the screenshot is base64-encoded twice).
- **Primary Category / Severity:** performance / High (PERF-001), Medium, Low
- **Proposed Change:**
  - After the six readings, run `readMockupBrief` and `runAxe` side by side with `Promise.allSettled`. Rethrow the brief's FitError (status 2). Map an axe rejection to the current `axe-core stopped:` line. Do not start either job during the readings, because extra load would skew the P1 and P2 samples.
  - Read the Mockup in one isolated-world evaluate: `({ brief: (readBrief)(), media: (mediaConditions)(), texts: (collect)().texts })`. Keep the same FitError, and give that one call a time limit of `3 * ms`, so the total limit stays what it is today.
  - Encode the build PNG once.
- **Expected Gain:** min(brief, axe) per run, about 0.5–2 s (an estimate, not measured), on each of up to 4 runs per build. About 10 fewer debugging round trips. One fewer base64 encode of several MB per width.
- **Goal Preservation Check:** The same receipt, status rules and refusals. axe still runs in its own CSP-enforced context.
- **Dependency:** today, a refused Mockup returns before axe starts. With `allSettled` it waits for axe. While runAxe's close is unbounded, that wait can hang, so R-02 must land first.
- **Trade-offs:** Two browser contexts are open at once.
- **Confidence:** High (PERF-001, PERF-007), Medium (PERF-002).
- **Recommended Verification:** The Fitter e2e suites and byte-identical trial receipts. Time a trial before and after.

### R-10 Narrow the Studio's store subscriptions (from PERF-005, STR-006 step 4, PERF-006) — (a)
- **Location:** App.tsx: eight calls to `useStudio()` with no selector (TopBar, DirectionsView, Rail, StepsView and others); DirectionCard :370 and :378; preview.tsx:46.
- **Primary Category / Severity:** performance / Medium
- **Issue:**
  - Each edit sets `saved: 'saving'` and then the outcome. Both sets re-render the whole Step screen (14 cards with Swatches, the Rail and the notes) and rebuild `stateKey`.
  - DirectionCard subscribes to all of `project` but uses only `project.a11y`. So 35–41 cards re-render on each keystroke of the project name.
- **Proposed Change:**
  - First PERF-006: give `mockupHtml` the parameter `Pick<Project, 'a11y' | 'content'>`, and have `DirectionCard` select `s.project.a11y`.
  - Then `useShallow` selectors, starting with TopBar (the only reader of `saved`) and Rail, then StepsView.
- **Expected Gain:** Removes 2 of the 3 Step-screen re-renders per edit, and 35–41 card re-renders per keystroke. Supports the 72 ms budget. Size it with the existing timing e2e or the React Profiler.
- **Goal Preservation Check:** The same values reach the same JSX.
- **Trade-offs:** A field left out of a selector shows a stale screen. The 592 browser tests should catch that.
- **Confidence:** High (PERF-006), Medium (the size of the gain).
- **Recommended Verification:** `npm run check` and `npm run e2e`, one view per commit.

### R-11 Memoize per-ancestor style reads inside collect() (from PERF-003, PERF-004) — (a); only after R-08
- **Location:** collect.ts:459–557 (`underlayOf`, called per ancestor per text, in two passes); :569–591, :733–741 and :781–799 (`underClip`, `fillsThroughText`, `turnedAway`, `blockOf`).
- **Primary Category / Severity:** performance / Medium
- **Proposed Change:**
  - Use Maps local to `collect()`: per-ancestor underlay facts, with the overlap test per text; `underClip`, `fillsThroughText` and `turnedAway` per element; `display` read once per step in `blockOf`.
  - Do not memoize `cutAway` or `scrollBoxes`: they read scroll offsets, which `covered()` changes.
- **Expected Gain:** About 10–20× fewer pseudo-element style queries (an estimate), over 7 readings per run.
- **Goal Preservation Check:** This holds only if R-08's fixture outputs stay byte-identical. That is the acceptance test.
- **Trade-offs:** More code in a function that must stay self-contained. The risk is moderate, because this is where contrast and colours are read.
- **Confidence:** Medium
- **Recommended Verification:** R-08's comparison test, the Fitter e2e suites, and byte-identical trial receipts.

### R-12 Take measures() apart; one source for limits and constants (from STR-004's split part, CLR-004, CLR-006, CLR-003) — (a)
- **Location:**
  - fit.ts:515–709 (195 lines; 10 positional parameters; one note expression of about 1,200 characters at :658).
  - The call at :883.
  - Bare numbers: :265, :330, :371, :375, :689, :817, :858, :869, :873, :985, :198.
  - Limits stated in receipt prose at :538 and :703, against bare numbers in collect.ts (about 826–863) and floors.ts:174 and :468–485.
- **Primary Category / Severity:** clarity and structure / Medium
- **Proposed Change:**
  - Give `measures()` one options object. Add one builder per measure. Share one `plural(n, one, many)` helper inside the plugin and a `quotedWords(where)` helper. Use plain numbers in place of the fake Sets (`{ size }`).
  - Move `runAxe`, `htmlForAxe`, `DISARM_FOR_AXE` and `AXE_POLICY` to axe.ts, and `readAt`, `speedSample`, `sessionWindow` and `lcpIdentity` to read.ts.
  - Name the timeouts, window sizes, tag lengths and contrast numbers. Build the repair-round error from `MAX_REPAIR_ROUNDS`.
  - Pass a `READ_LIMITS` object into the page functions as an argument (as `speed` already is), and build the receipt sentences from the same object. Use `MAX` throughout floors.ts.
- **Expected Gain:** fit.ts drops from about 1,000 lines to about 200, and a limit can no longer change without its sentence changing too.
- **Goal Preservation Check:** Receipts must stay byte-identical. Name the contrast constants after R-03 lands, so the name never carries 18.66.
- **Trade-offs:** A large diff on the central path; do it in about 5 commits.
- **Confidence:** Medium-High
- **Recommended Verification:** Diff a golden RECEIPT.md and receipt.json after each commit; `npm run check`; the Fitter e2e suites.

### R-13 Fix the core exporter's highlighter pair under Enforce (from ACC-010) — (b)
- **Location:** packages/core/src/tokens.ts:270 (`markerBefore` is fixed before the repair loop), :293–296, :307–311.
- **Primary Category / Severity:** accuracy / Low
- **Issue:** Repairs move `heroText` and `heroBg`. A highlighter pair that passed before the repairs can fail after them, and it is then neither thinned nor reported, while `measurePairs` shows `passes: false`. The Enforce profile promises that every such pair is repaired.
- **Proposed Change:** After the repair loop, if `markerApplies(p) && measureMarker(pal) < MARKER_PAIR.required`, thin the stroke and record `markerBefore ??= measureMarker(pal)`.
- **Expected Gain:** The issues list and the pairs agree.
- **Goal Preservation Check:** The export stays deterministic. For affected designs the Vision's bytes change, which is the intended fix. Name any changed snapshot in the commit.
- **Trade-offs:** Snapshot churn for affected designs only.
- **Confidence:** Medium
- **Recommended Verification:** R-07's property test; the vision snapshot tests; `npm run check`.

### R-14 Small fixes in the Studio and the Fitter (from ROB-009, ACC-007, ROB-008) — (b)
- **Location:** App.tsx:1376–1388 (no `reader.onerror`; the own-Directions import at :1287 has one); fit.ts:636 (substring match); fit.ts:274–292, :311–313, :321 (lists with no size limit).
- **Primary Category / Severity:** robustness and accuracy / Low
- **Proposed Change:**
  - Add `reader.onerror = () => setMessage('That file could not be read. Your open project is unchanged.')`, and clear the file input after each pick.
  - ACC-007: match on word boundaries that work across scripts, `(?<![\p{L}\p{N}])…(?![\p{L}\p{N}])`. Caution: text without spaces between words, such as Japanese, would then fail. Add such a case before deciding, and if it fails, keep the substring match for those scripts.
  - ROB-008: limit the lists as they are collected, with a dropped-entries counter. Count dropped requests as deviations, so the deviation count never falls. Keep the error list large enough (more than 5 sorted entries) that the receipt's choice of 5 does not change.
- **Expected Gain:** No silent failure when opening a file, no false "present" for "Book" inside "Bookkeeping", and no memory crash.
- **Goal Preservation Check:** Each is stricter or more honest within the current policy.
- **Confidence:** High (ROB-009), Medium (ACC-007, ROB-008).
- **Recommended Verification:** `npm run e2e` for the file opening; Fitter fixtures for "Book"/"Bookkeeping" and for a page that throws errors in a loop.

### R-15 Pure moves: split the Studio and core files (from STR-006 steps 1–3, STR-008, STR-009, STR-010, CLR-007, CLR-008, STR-012a, the doc-comment part of STR-005, CLR-009) — (a)
- **Location:** App.tsx (1,663 lines); platform.ts (726); engine.ts (more than 1,000); catalog/types.ts:2 and brief.ts:16 import from the small-business renderer; `HUE_NAMES` is copied in engine.ts:413 and App.tsx:54–55; the doc comments are misplaced at App.tsx:57–58, store.ts:368–377 and look.ts:581–586.
- **Primary Category / Severity:** structure and clarity / Medium
- **Proposed Change, in this order:**
  1. Put each doc comment directly above its own declaration.
  2. Add a "kept on purpose (Refraction, before D75); changing it loses saved work or breaks existing Visions" comment at each stored or exported `refraction` string. Change no string.
  3. Move `hueName`, `hueGap` and `isHueKey` into core, and delete the Studio's copy.
  4. core/content.ts, with smallBusiness.ts re-exporting it, plus dependency-cruiser rules that only tighten (catalog must not import templates, vision or engine).
  5. Split engine.ts along its own section markers, keeping engine.ts as a barrel.
  6. A platform/ folder, with index.ts re-exporting everything and the storage keys byte-identical.
  7. A views/ folder, labels.ts and stepWords.ts.
- **Expected Gain:** Units small enough to review. Room for new Templates. Layers that the boundary tool enforces.
- **Goal Preservation Check:** Pure moves with the same exported names. Storage keys and output bytes do not change.
- **Trade-offs:** Many import edits. Watch for a circular import between decisions.ts and conflicts.ts.
- **Confidence:** High
- **Recommended Verification:** `npm run check` (including dependency-cruiser and the snapshots) after each move; `npm run e2e` after the Studio moves.

### R-16 Take the save logic out of the store (from STR-005, then STR-007) — (a); last
- **Location:** store.ts:235–263 (nine module-level `let`s), used across a `create()` closure of about 980 lines; App.tsx:1336–1353 (SummaryView reads storage itself, refreshed through `s.notice`, `s.hold` and `keptTick`).
- **Primary Category / Severity:** structure / Medium (the guarantee it holds is High; the risk of moving it is Medium-High)
- **Proposed Change:**
  - Create saving.ts with `createSaver({ get, set })`, which owns the nine variables. Move the long wording into storeWords.ts.
  - Afterwards, STR-007's `keptCopies` slice in the store. That slice changes when the kept list refreshes, so treat it as (b), in its own commit.
- **Expected Gain:** The save logic can be reviewed and unit-tested on its own.
- **Goal Preservation Check:** Identical logic. docs/reference/saving-table.md stays the specification.
- **Trade-offs:** The timing between `set()` and the saver matters.
- **Confidence:** Medium
- **Recommended Verification:** `npm run e2e` after each step, especially the cross-tab, leave and back-forward-cache specs.

### R-17 Smaller items, optional (from PERF-008's first part, STR-011) — (a)
- Derive the tokens once in `writeVision` and pass them to the helpers, which keep deriving by default (vision.ts:314, :422, :476, :576, :597). Export runs only on demand, so the gain is a few milliseconds.
- Stop exporting the unrounded contrast family (`contrast`, `contrastOver`, `contrastOnWash`) from core's index.ts, so that no Studio screen can call the wrong function for a pass/fail badge. Defer the subpath `exports` change in package.json: it is a change to the build and needs an entry in DECISIONS.md.
- **Recommended Verification:** byte-identical export tests; `npm run check`.

## Owner decisions required (c), in order of value
1. **ACC-001** (R-01): treat text over a box that is not its parent as "not measured" (status 1 can rise), or only disclose the limit.
2. **ACC-006 + ROB-003, the page database:**
   - (i) Keep the real write promise, so a write that timed out cannot land after a newer one (ACC-006).
   - (ii) Store a `mark` in the page document and check it before each write, as the browser copy does (ROB-003).
   - Both close silent last-writer-wins loss when browser storage is blocked. That the private page blocks storage, or shares its database across tabs, is not verified. (ii) adds one read per save.
3. **ACC-005:** count a written P1 or P2 with no recorded sample as not measured (`+ unsampled.length`), which gives status 1. The current code calls the missing sample "not a pass" only in wording, and leaves the Floor to a person. That may be deliberate (SPEC 2.22). On a machine where the performance timeline fails, every run would return status 1.
4. **ACC-003:** a translucent drawn colour whose RGB is in neither the Vision's opaque set nor its translucent set becomes a deviation, or counts as not measured. Today it is information only, and that is documented in the note at fit.ts:658.
5. **ROB-007:** keep every unreadable copy, not only `bad[0]`. Today the label "the unreadable copy stays in a backup" can be untrue for the second copy. I recommend approving it.
6. **ROB-004:** narrow the text cleaning so it keeps the zero-width non-joiner and joiner in context, emoji style selectors, and the left-to-right and right-to-left marks, and removes the soft hyphen without a space. Proven true by running it, but the cleaning was widened on purpose (J-12, D72), so this reopens a security decision.
7. **ACC-002:** a root `color-scheme` without `light`, and no opaque layer found, gives "not measured" in place of a white ground.
8. **ROB-006:** take the P1 and P2 samples from one reading run alone. This changes the measurement method and lengthens the run.
9. **ACC-012:** also run `checkStored` in the `page` state (low confidence; the exclusion may be deliberate).
10. **STR-003:** a generated `contract.ts` copy with a sync script (a change to the build).
11. **ROB-010:** a notice for the storage budget of kept copies (a new feature).

## Implementation Order Recommendation
Each step is one commit, followed by `npm run check`. Add `npm run e2e` wherever a step touches the Studio, and the Fitter e2e suites wherever it touches the Fitter.
1. R-03 (three separate commits)
2. R-04
3. R-02 (bounded calls, then the overall deadline)
4. R-05 (statusOf and its tests, then `phase` and the line ids)
5. R-07 (parity and property tests; fix ACC-011 only if the test fails)
6. R-08
7. R-06 (sandbox.ts, then safeFiles.ts)
8. R-09 (only after R-02)
9. R-10 (PERF-006 first)
10. R-12 (about 5 commits; constants only after R-03)
11. R-11 (only with R-08's comparison test green)
12. R-13
13. R-14 (three commits)
14. R-15 (steps 1–2 first, since they are comments only; then 3–7)
15. R-17
16. R-16 (last)
17. The owner's (c) items, each after its decision is recorded in DECISIONS.md, with a failing test written first.

## Rejected or Deferred
- **ROB-005, line-ending part — rejected.** It is factually wrong: `/^ {2}(--[\w-]+): (.*);$/gm` finds every value in CRLF text, because `$` with the `m` flag matches before `\r`. Its byte-order-mark and null-token parts are kept in R-04.
- **PERF-008, `utf8` preallocation — deferred.** The gain is small and on-demand only, and it risks the byte-identical export (surrogate handling).
- **CLR-010, reformatting the Floor records — deferred.** One large diff, and the one-line form may be deliberate for pasting from research. Ask the owner.
- **CLR-011, unifying all 86 finding citations — rejected as churn.** If anything, fix only the three tags that stand in for a reason, and rewrite the `DISARM_FOR_AXE` comment in the present tense.
- **STR-012b, renaming plugin/fit/src/vision.ts — deferred.** Low value against e2e import churn.
- **STR-011's subpath `exports` and STR-003's sync script — moved to owner decisions** (changes to the build).
- **The performance advisor's note on fonts inlined in every Mockup frame — not a finding.** It was not measured. A Performance-panel trace would settle it.
- **Residual risks the advisors stated and nobody proposes to fix:**
  - The Fitter's `oklch()` parsing clips each channel, while core reduces chroma. They agree only because the Studio writes hex.
  - A pseudo-element underlay counts as the whole ground as soon as it overlaps the text at all.
  - The colours between the two ends of the gradient headline are not measured; the receipt already lists this in `NOT_CHECKED`.
- **Not run by any advisor:** the hang in ROB-001, the frame case in ROB-002, the gains in PERF-001 to PERF-005, and the private-page storage behaviour behind ROB-003 and ACC-006. Each estimate above is labelled as such.

## Next Steps
- Approve all of the (a) and (b) revisions, or choose a subset. Then decide the (c) items one by one and record each in DECISIONS.md.
- Hard rule 1 still applies. The owner should say whether this work fits the current milestone in PROGRESS.md, or goes in as a unit of its own. Each unit ends with the red-team reviewers (hard rule 12), a commit, and an entry in PROGRESS.md.
- A separate implementer applies the steps in the order above. Where a (b) fix changes what a test expects, the commit names that test. No test is weakened.
- Deeper analysis on request: ACC-001 against the guarantees reference, or profiling for R-09, R-10 and R-11 to confirm the estimated gains.

Files most relevant: /home/user/Frontend/plugin/fit/src/fit.ts, /home/user/Frontend/plugin/fit/src/collect.ts, /home/user/Frontend/plugin/fit/src/look.ts, /home/user/Frontend/plugin/fit/src/vision.ts, /home/user/Frontend/plugin/fit/src/cli.ts, /home/user/Frontend/plugin/fit/src/receipt.ts, /home/user/Frontend/plugin/fit/src/floors.ts, /home/user/Frontend/apps/studio/src/platform.ts, /home/user/Frontend/apps/studio/src/store.ts, /home/user/Frontend/apps/studio/src/App.tsx, /home/user/Frontend/packages/core/src/tokens.ts, /home/user/Frontend/packages/core/src/text.ts, /home/user/Frontend/packages/core/src/vision.ts.
