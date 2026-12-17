Performance Advisor report: Frontend Focus (read-only review; no files edited)

Scope read: apps/studio/src/preview.tsx, App.tsx (StepsView, DirectionCard, TopBar, Rail), store.ts (commit/persist/saveNow), platform.ts (save path), packages/core/src/tokens.ts, color.ts, templates/smallBusiness.ts, vision.ts, zip.ts, plugin/fit/src/fit.ts, collect.ts, floors.ts (grep), look.ts (draw/readPixels/look loop).

The Studio's hot path is already well defended. It has a bounded memory of built Mockups (`built`, `derived` in preview.tsx), it defers the cards' pictures with `useDeferredValue`, saving waits 300 ms after the last change, and colors are written as hex, so the Fit check's canvas colour conversion almost never runs on a Studio page. Most of the remaining gains are in the Fit check: how long it takes from start to finish, and repeated work inside the in-page DOM walk.

### Finding
- **ID**: PERF-001
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L878-L880`
- **Severity**: High
- **Category**: performance
- **Issue**: The Fit check runs two independent browser jobs one after the other. First the six readings run side by side. Then `readMockupBrief` runs, and only after it finishes does `runAxe` start. Each job opens a new browser context and loads a page. axe-core also injects about 500 KB of script and runs `axe.run`. Neither job needs the other's result or the readings' results.
- **Evidence**:
  ```ts
  const passes: Pass[] = (await Promise.all(READINGS.map(...readAt...))).flat();
  const brief = await readMockupBrief(browser, input.files['mockup.html'] ?? '', ms);
  const axeInfo = await runAxe(browser, input.html, ms).catch(...);
  ```
  The total time is readings + brief + axe. With `readMockupBrief || runAxe` it would be readings + max(brief, axe). The Fit check runs again in each repair round (up to 4 runs per build), so the saving repeats.
- **Proposed Revision**: After the readings, run the two jobs side by side. Use `allSettled` so that a refusal from the brief still waits for the axe context to close, which keeps behaviour clean when the caller supplies `input.browser`:
  ```ts
  const passes = (await Promise.all(READINGS.map(...))).flat();
  const [briefSettled, axeSettled] = await Promise.allSettled([
    readMockupBrief(browser, input.files['mockup.html'] ?? '', ms),
    runAxe(browser, input.html, ms),
  ]);
  if (briefSettled.status === 'rejected') throw briefSettled.reason; // same FitError → status 2
  const brief = briefSettled.value;
  const axeInfo = axeSettled.status === 'fulfilled' ? axeSettled.value
    : [`axe-core stopped: ${axeSettled.reason instanceof Error ? axeSettled.reason.message : String(axeSettled.reason)}`];
  ```
  Do not start these two jobs during the readings. Extra CPU load while the readings load could inflate the LCP and CLS lab samples for Floors P1 and P2.
- **Impact on Goals**: Preserves original goals. The receipt order, status rules, axe as information only, and the refusal on a bad mockup.html stay the same. axe still runs in its own CSP-enforced context.
- **Expected Gain**: Saves min(brief, axe) per run, estimated at roughly 0.5–2 s of wall time per Fit check (not measured). The saving multiplies across repair rounds.
- **Confidence**: High
- **Trade-offs**: Two browser contexts are open at once instead of one. The only behaviour difference: on a refusal, axe-core still runs to the end, and its result is thrown away.

### Finding
- **ID**: PERF-002
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:L993` (with `readInOwnWorld` at `L165-L176`)
- **Severity**: Medium
- **Category**: performance
- **Issue**: The Mockup is read in three sequential `readInOwnWorld` calls (readBrief, mediaConditions, collect). Each call attaches a new CDP session (Chromium's debugging connection) and then makes three more round trips: `Page.getFrameTree`, `Page.createIsolatedWorld` and `Runtime.evaluate`, before detaching. The third call also runs the whole `collect()` walk, scrolls included, only to keep `.texts`.
- **Evidence**: `brief = { ...(await within(readInOwnWorld(page, readBrief)...)), media: await within(readInOwnWorld(page, mediaConditions)...), texts: (await within(readInOwnWorld(page, collect)...)).texts };`. That is 3 × (attach + 3 sends + detach), about 15 CDP messages, where 5 would do.
- **Proposed Revision**: Do one isolated-world evaluate that runs the three functions in the same order: `` `({ brief: (${readBrief})(), media: (${mediaConditions})(), texts: (${collect})().texts })` `` (a generic `readInOwnWorldExpr(page, expression)`). Keep the single `within(...)` time limit and the same FitError on failure.
- **Impact on Goals**: Preserves original goals. The same functions run in the same order, in an isolated world the page's scripts cannot reach (finding A1-14 still holds).
- **Expected Gain**: About 10 fewer CDP round trips and 2 fewer session attach/detach cycles per Fit run. Estimated tens of milliseconds; the larger share comes from not re-entering the page twice.
- **Confidence**: Medium
- **Trade-offs**: A timeout or exception now applies to the combined read. The error message is unchanged.

### Finding
- **ID**: PERF-003
- **Location**: `/home/user/Frontend/plugin/fit/src/collect.ts:L459-L508`, `L513-L525`, `L531-L557`
- **Severity**: Medium
- **Category**: performance
- **Issue**: `underlayOf(up)` is called for every ancestor of every text element, and again for the same ancestors in the "nominal" pass. Each call runs `getComputedStyle(up, '::before')` and `getComputedStyle(up, '::after')`, which resolve pseudo-element style on demand and are among the costlier style queries. It also calls `el.getBoundingClientRect()` inside the per-pseudo loop. Ancestors such as `body`, `main` and `section` are shared by almost every text, so the same results are recomputed hundreds of times.
- **Evidence**: The cost is O(texts × depth × 2 pseudos × up to 2 passes). For a Mockup-sized page (about 200 text elements, depth about 10) that is about 8,000 pseudo-style resolutions per reading, against roughly 400 distinct ones. This runs in 6 build readings plus 1 Mockup reading.
- **Proposed Revision**: Memoize the per-ancestor part, which does not depend on the text element: `const underlayMemo = new Map<Element, { image: boolean; colors: string[]; solid: boolean; boxes: Rect[] }>()`. Store the qualifying pseudo boxes with their image, colour and solid facts. Per text element, apply only the overlap test against `textBox`. Compute `textBox = el.getBoundingClientRect()` once per element, outside `underlayOf`. Nothing in the element loop scrolls or changes styles; scrolling happens only in the later text-node loop. So the geometry and styles are stable, and the results are identical.
- **Impact on Goals**: Preserves original goals. The same colours, layers, `groundStops` and `unmeasured` reasons are produced in the same order.
- **Expected Gain**: Roughly 10–20× fewer pseudo-element style queries in the contrast pass (estimated). Likely tens of milliseconds per reading, × 7 readings per run.
- **Confidence**: Medium
- **Trade-offs**: One more Map and somewhat more code in a function that must stay self-contained (it is serialized with `toString()`).

### Finding
- **ID**: PERF-004
- **Location**: `/home/user/Frontend/plugin/fit/src/collect.ts:L569-L591`, `L733-L741`, `L781-L799`
- **Severity**: Medium
- **Category**: performance
- **Issue**: In the text-node loop, each text node walks its ancestors several times with no memo: `fillsThroughText`, `underClip`, `turnedAway`, `cutAway`, `behindOwnBox`, and `blockOf`. `blockOf` calls `getComputedStyle(up)` twice per step and runs twice for whitespace nodes. The file already memoizes the same pattern for `isFiltered` and `seenOpacity` (L272-L290).
- **Evidence**: `const underClip = (el) => { for (let up = el; up; up = up.parentElement) { const style = getComputedStyle(up); ... } }`. The same full walk repeats for every text node under the same section.
- **Proposed Revision**: Memoize the three walks that do not depend on scroll position, as `isFiltered` already does:
  ```ts
  const clipMemo = new Map<Element, boolean>();
  const underClip = (el: Element | null): boolean => {
    if (el === null) return false;
    const k = clipMemo.get(el); if (k !== undefined) return k;
    const s = getComputedStyle(el);
    const v = s.clipPath !== 'none' || (s.maskImage !== '' && s.maskImage !== 'none') || (s.webkitMaskImage !== '' && s.webkitMaskImage !== 'none') || underClip(el.parentElement);
    clipMemo.set(el, v); return v;
  };
  ```
  Do the same for `fillsThroughText` and `turnedAway` (stop at `documentElement` exactly as now). In `blockOf`, read `getComputedStyle(up).display` once per step, and cache `blockOf(host)` per host. Leave `cutAway` and `scrollBoxes` alone: they read scroll offsets, which `covered()` changes.
- **Impact on Goals**: Preserves original goals. Clip-path, mask, background-clip, transform, backface visibility and display do not change when the window scrolls, so the memoized answers equal the recomputed ones.
- **Expected Gain**: The ancestor style lookups in these helpers drop from O(text nodes × depth) to O(elements). This is a smaller absolute saving than PERF-003.
- **Confidence**: Medium
- **Trade-offs**: A little more code. The memos must stay inside `collect()` so the function stays self-contained.

### Finding
- **ID**: PERF-005
- **Location**: `/home/user/Frontend/apps/studio/src/App.tsx:L607`, `L644`, `L658` (also `L174`, `L428`, `L512`)
- **Severity**: Medium
- **Category**: performance
- **Issue**: `StepsView`, `Rail`, `TopBar` and `DirectionsView` subscribe to the whole store with `useStudio()`. Every `set` re-renders the entire Step screen: the 14 card rows with their Swatches, the Rail, and the notes. That includes sets that change nothing these components draw: `saved: 'saving'` on each commit, `saved: outcome` 300 ms later, notices, and `focusTick`. Each re-render also rebuilds `stateKey` (a JSON.stringify of params plus all the Brief content) and the `clashes` memo key `JSON.stringify(shownParams)`.
- **Evidence**: `persist()` runs `set({ saved: 'saving' })` and `saveNow` then runs `set({ saved: outcome })`. That gives two extra full StepsView re-renders per edit, on top of the one the change itself causes. A run of slider keys triggers the 'saving' set on each key.
- **Proposed Revision**: Select only the fields each view draws, with Zustand 5's `useShallow`:
  ```ts
  import { useShallow } from 'zustand/react/shallow';
  const s = useStudio(useShallow((st) => ({ project: st.project, stepId: st.stepId, variations: st.variations, shownId: st.shownId, region: st.region, device: st.device, wireframe: st.wireframe, focusTick: st.focusTick, generated: st.generated, own: st.own, /* actions */ show: st.show, setDevice: st.setDevice, ... })));
  ```
  Leave `saved` to `TopBar` alone. In `TopBar`, select `saved`, `history.length`, `project.name`, `project.a11y` and the actions.
- **Impact on Goals**: Preserves original goals. The same values reach the same JSX, and the save-status line still updates in `TopBar`. This supports "every action is drawn within about 72 ms" by removing work from the frames after each edit.
- **Expected Gain**: Removes 2 of the 3 Step-screen re-renders per edit, an estimated few milliseconds each on a 14-card Step.
- **Confidence**: Medium
- **Trade-offs**: The field lists must be kept complete. A missing field shows up as a stale screen, which the 592 browser tests should catch.

### Finding
- **ID**: PERF-006
- **Location**: `/home/user/Frontend/apps/studio/src/App.tsx:L370`, `L378`; `/home/user/Frontend/apps/studio/src/preview.tsx:L46`
- **Severity**: Low
- **Category**: performance
- **Issue**: `DirectionCard` subscribes to the whole `s.project`, but it uses only `project.a11y`; the content is replaced with `SAMPLE_CONTENT`, and the memo already keys on `[project.a11y, params]`. Any project change re-renders all 35+ Direction cards, each of which maps its Skins and calls `chipColors` and `findSkin`. Typing the project name in the top bar on the Directions screen triggers this on every keystroke.
- **Evidence**: `const project = useStudio((s) => s.project); … mockupHtml({ ...project, content: SAMPLE_CONTENT }, …)`. Inside, `mockupHtml` reads only `project.a11y` and `project.content` (preview.tsx L49, L57, L60).
- **Proposed Revision**: Narrow `mockupHtml`'s parameter to `project: Pick<Project, 'a11y' | 'content'>`, which all existing callers still satisfy. In `DirectionCard`, write `const a11y = useStudio((s) => s.project.a11y);` and `mockupHtml({ a11y, content: SAMPLE_CONTENT }, params, …)`, with the memo dependencies `[a11y, params]`.
- **Impact on Goals**: Preserves original goals. The HTML, the cache key and the picture are identical.
- **Expected Gain**: Removes 35–41 card re-renders per keystroke or edit on the Directions screen.
- **Confidence**: High
- **Trade-offs**: None of note.

### Finding
- **ID**: PERF-007
- **Location**: `/home/user/Frontend/plugin/fit/src/look.ts:L1208-L1210`
- **Severity**: Low
- **Category**: performance
- **Issue**: The full-page build screenshot (up to MAX_HEIGHT tall, often several MB as PNG) is base64-encoded twice in Node and sent over CDP twice. The page then decodes it twice into a canvas, once in `readPixels` and once in `readDrawn`.
- **Evidence**: `page.evaluate(readPixels, { build: built.png.toString('base64'), … })` and then `page.evaluate(readDrawn, { before: built.png.toString('base64'), … })`.
- **Proposed Revision**: Encode once with `const buildB64 = built.png.toString('base64');` and pass it to both calls. If more is wanted later, merge the two evaluates so the page decodes the PNG once.
- **Impact on Goals**: Preserves original goals. Same pixels, same output.
- **Expected Gain**: One fewer multi-MB base64 encode per width. The CDP transfer and the in-page decode stay unless the evaluates are merged.
- **Confidence**: High
- **Trade-offs**: None.

### Finding
- **ID**: PERF-008
- **Location**: `/home/user/Frontend/packages/core/src/vision.ts:L596-L607` (and `visionMd` L314, `fontsMd` L422, `designMd` L476, `themeCss` L576); `/home/user/Frontend/packages/core/src/zip.ts:L25-L36`
- **Severity**: Low
- **Category**: performance
- **Issue**: A single export calls `deriveTokens(project.params, project.a11y)` five times for the same project. Each call includes the contrast-repair passes (`applyProfile`, `ensureContrast` searches). Separately, `utf8()` builds a JavaScript `number[]` one byte at a time for each file, including mockup.html with its embedded font data (hundreds of KB), and then copies it with `Uint8Array.from`.
- **Evidence**: `writeVision` derives tokens, and so do `visionMd`, `designMd`, `themeCss` and `fontsMd`. In `utf8`: `const bytes: number[] = []; … bytes.push(...)`.
- **Proposed Revision**: Derive once in `writeVision` and pass the `DerivedTokens` result to the helpers through an optional parameter that defaults to deriving, so the exported signatures stay compatible. For `utf8`, preallocate `new Uint8Array(text.length * 3)`, write bytes at an index, and return `subarray(0, n)`. That stays a pure core with no TextEncoder.
- **Impact on Goals**: Preserves original goals. `deriveTokens` is deterministic, so the files stay byte-identical; the existing deterministic-export tests verify this.
- **Expected Gain**: About 4 fewer token derivations per export, and a zip step free of large array growth. Probably a few to about 10 ms per export, which runs only on demand.
- **Confidence**: Medium
- **Trade-offs**: Slightly wider helper signatures.

Overall performance assessment

The Studio's interaction path is in good shape at this scale (one owner, one page). It caches derived tokens and built Mockups, defers the cards' pictures, waits before saving, and writes colours as hex. What remains there is mainly broad store subscriptions causing extra re-renders (PERF-005, PERF-006).

One cost I could not settle without measuring, so I did not list it as a finding: every Mockup document (14 card pictures + 1 large preview + 35+ Direction cards) inlines the base64 font data (fonts.ts → `fontFaceCss`). Each frame therefore parses and decodes its fonts again. The Mockup's CSP (`font-src data:`) and the opaque origin of `sandbox=""` leave no simple fix that keeps behaviour the same. A Performance-panel trace of a 14-card Step would show whether this matters.

The Fit check is where the larger wall-time gains are. Two independent browser jobs run one after the other (PERF-001), the Mockup read repeats session work (PERF-002), and `collect()` repeats per-ancestor style queries, pseudo-elements included, for every text (PERF-003, PERF-004).

Single highest-leverage recommendation: PERF-001. After the readings, run `readMockupBrief` and `runAxe` side by side with `Promise.allSettled`. It is a few lines in `/home/user/Frontend/plugin/fit/src/fit.ts`, does not change the receipt or the status rules, and saves an estimated 0.5–2 s on every Fit check and every repair round.

None of the estimated gains were measured; I ran no profiler or benchmark.
