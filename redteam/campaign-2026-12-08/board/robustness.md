## Robustness and edge-case review (read-only)

I read these files: `plugin/fit/src/fit.ts` (all), `cli.ts`, `vision.ts`, parts of `look.ts` and `collect.ts`, `apps/studio/src/platform.ts` (all), and the parts of `store.ts`, `App.tsx` and `preview.tsx` that handle saving, opening and importing. In core I read `brief.ts`, `text.ts`, `zip.ts`, `ownDirections.ts` and the project schema in `engine.ts`, plus `scripts/check-size.mjs`.

I ran nothing and wrote no files. Every finding below comes from reading the code path; none was reproduced in a browser.

Areas that held up:
- **CLI input handling:** refuses non-regular files, files over 20 MB and symbolic links; opens result files with `O_NOFOLLOW`.
- **Script detection:** the script scanner and `htmlForAxe` each make a single linear pass over the text.
- **Archive:** `zipFiles` gives the same bytes for the same files.
- **Imports:** have size caps, and Zod limits apply to imported projects and own Directions.
- **Previews:** listeners and `ResizeObserver` instances are cleaned up, and the Mockup memory is bounded.
- **Browser-only saving:** the cross-tab "mark" logic is sound.

### Finding
- **ID**: ROB-001
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:332`, `:336`, `:344` (calls `lcpIdentity`, `:212-228`), `:832-847`, `:860`; `/home/user/Frontend/plugin/fit/src/look.ts:535`; no overall deadline in `/home/user/Frontend/plugin/fit/src/cli.ts`
- **Severity**: High
- **Category**: robustness
- **Issue**: The Fit check can hang forever. With `--run-scripts`, a page that keeps its main thread busy after `load` stalls several debugging calls that have no time limit, and the run never exits with 0, 1 or 2.
- **Evidence**: `readAt` wraps `page.goto`, the collect evaluation and `DOM.getDocument` in `within(...)`. These calls have no time limit: `await session.send('Page.getFrameTree')` (332), `await session.send('Runtime.evaluate', { expression: 'performance.timeOrigin', contextId: originId, ... })` (336), and in `speedSample`, `DOM.resolveNode` and `Runtime.callFunctionOn` (217). An isolated world shares the page's main thread, so `Runtime.evaluate` cannot run while the page loops. Trigger: a build containing `<script>addEventListener('load',()=>setTimeout(()=>{for(;;);},0))</script>`, checked with `--run-scripts`. `goto` resolves at `load`, then line 336 waits forever. The six readings run under one `Promise.all` (878), so the whole `fit()` waits. The bounded `detach` and `close` in `finally` are never reached, and `cli.ts` has no watchdog. Two smaller cases: in `runAxe`, `createIsolatedWorld`, `setScriptExecutionDisabled` and `await context.close()` (860) have no limit, unlike every other `close` in the file. In `look.ts:535`, `setScriptExecutionDisabled` has none either.
- **Proposed Revision**: Wrap every `session.send` in `readAt`, `runAxe` and `shootTexts` in `within(..., ms, 'the page did not answer')`. In `runAxe`, use `await within(context.close(), 5000, 'close').catch(() => undefined)`. Also give `fit()` one overall deadline, for example `ms * 6 + 30_000`. When it expires, close the browser and return status 1, with every unfinished reading listed as a load failure ("the page did not answer"). Do not leave the process hanging.
- **Impact on Goals**: Keeps the meaning of status 0, 1 and 2, and makes "not measured" reachable in every case. It turns an endless hang of the repair loop into a status-1 receipt.
- **Expected Gain**: A hostile or buggy build can no longer stall the Fitter for good.
- **Confidence**: High that these calls have no limit; Medium-High that the hang happens as described (not run).
- **Trade-offs**: More `within` calls; a slow but honest page may now fail where it would once have answered late.

### Finding
- **ID**: ROB-002
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:299-304`, `:343`
- **Severity**: Medium
- **Category**: robustness
- **Issue**: A page that adds a frame after loading fails every reading as "the page replaced itself", which is the wrong reason. The counter of worlds created after load counts every frame, not only the main frame.
- **Evidence**: `if (created.name !== WORLD || aux?.frameId === undefined) return; worlds.set(aux.frameId, created.id); if (loaded) worldsAfterLoad++;` has no `aux.frameId === mainFrameId` check. `read` then does `if (contextId === undefined || worldsAfterLoad > 0) return fail(label, 'the page replaced itself: its document was opened again')`. `Page.addScriptToEvaluateOnNewDocument` with `worldName` creates that world in each new frame document in the same process. Trigger: with `--run-scripts`, any script that inserts an `<iframe>` (no src, or `srcdoc`) after `load`. Embeds, consent banners and map widgets do this. Every reading of that width then gets status 1 with a false diagnosis.
- **Proposed Revision**: Count per frame and compare only the main frame. For example: `const after = new Map<string, number>(); ... if (loaded) after.set(aux.frameId, (after.get(aux.frameId) ?? 0) + 1);` and in `read`, `if (contextId === undefined || (after.get(frameTree.frame.id) ?? 0) > 0)`. Child frames are already reported through `collected.frames` as not measured.
- **Impact on Goals**: Keeps the detection of `document.open`, which also has the `WATCH` observer, and removes the false refusals.
- **Expected Gain**: Correct receipts for pages that add frames after load.
- **Confidence**: Medium. The missing frame filter is certain; that Chromium creates the named world in such child frames is very likely but not run.
- **Trade-offs**: None worth noting.

### Finding
- **ID**: ROB-003
- **Location**: `/home/user/Frontend/apps/studio/src/platform.ts:536-554` (`saveProject`), `:118-131`
- **Severity**: High
- **Category**: robustness
- **Issue**: Writes to the page database have none of the protections that browser saves have. On the private page, two tabs can each show "Saved" while overwriting each other. Rule 4 ("a save never replaces a copy that another tab wrote") is only enforced in `saveBrowserNow`.
- **Evidence**: `saveProject` calls `db.doc(DOC_PATH).set({ project: projectText, savedAt })` without reading the document first and without a mark. Two triggers:
  - (a) Browser storage is blocked on the private page (`readBrowser` returns `'blocked'`, and `saveBrowserNow` returns `'failed'` in its `catch`). Then no conflict is ever detected: tab A and tab B both get outcome `'page'` and both show "Saved". On reload, only the last writer's project exists, and no kept copy is made, because kept copies also live in the blocked storage.
  - (b) A write that times out still arrives later. `writing = next.then(...)` moves the queue on when `TIMED_OUT` resolves, so a later write can start while the earlier one is still in flight. If the earlier write lands last, the database holds the older project. With browser storage working, the next opening keeps both copies. With storage blocked, the newer work is gone.
- **Proposed Revision**:
  - Store `mark` in the page document as well (`set({ project, savedAt, mark })`) and remember `pageCopySeen`.
  - Before each write, `get()` the document (with a time limit). If its mark is not the one this tab last saw or wrote, return `'conflict'`; the store's existing "Not saving" flow then runs.
  - After a write times out, set `pageReadSucceeded = false`, so the next save reads before it writes (the same rule as rule 3).
  - Where browser storage is blocked, add a notice that cross-tab protection is off.
- **Impact on Goals**: Directly serves "saving never loses work and never says Saved before it is true".
- **Expected Gain**: Ends silent last-writer-wins data loss on the private page.
- **Confidence**: Medium. The code path is certain; whether the private page blocks `localStorage`, and whether its database is shared across tabs or devices, is not verified.
- **Trade-offs**: One extra database read per save (about 10 s worst case with the time limit); a little more state.

### Finding
- **ID**: ROB-004
- **Location**: `/home/user/Frontend/packages/core/src/text.ts:21`, `:36`, `:54`; `/home/user/Frontend/packages/core/src/brief.ts:124-126`
- **Severity**: Medium
- **Category**: robustness
- **Issue**: Cleaning the owner's text rewrites it. The character pattern that removes invisible marks also hits joiners, emoji style selectors and the soft hyphen, and it puts a *space* in their place. This breaks words in some scripts and splits emoji, in the Brief texts, the Mockup and the Vision.
- **Evidence**: `INVISIBLE_SIGNS = /[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}...]/gu` matches U+200C (zero-width non-joiner), U+200D (zero-width joiner), U+FE0F (emoji style selector), U+00AD (soft hyphen), and U+200E and U+200F (left-to-right and right-to-left marks). `visibleText` does `.replace(INVISIBLE_SIGNS, ' ')`, and `oneLine` then collapses the spaces. Results:
  - Persian `می‌خواهم` becomes `می خواهم`.
  - `👩‍⚕️` (health worker, apt for the dental sample) becomes `👩 ⚕`.
  - A family emoji becomes three separate people.
  - `Zahn­arzt` written with a soft hyphen becomes `Zahn arzt`.
  - Directional marks needed in mixed right-to-left text with numbers are lost.

  `brief.ts` says "The owner's words are cleaned, never rewritten".
- **Proposed Revision**: Keep the security purpose (findings S5-02 and S6-05) but narrow the cut:
  - Remove these with `''`: direction embeddings, overrides and isolates (U+202A-U+202E, U+2066-U+2069), tag characters (U+E0000-U+E007F), and the other default-ignorable characters.
  - Map U+200B and the separators to `' '`.
  - Map U+00AD to `''`.
  - Keep U+200C and U+200D when they stand between two visible characters, keep U+FE0E and U+FE0F after a character, and keep U+200E and U+200F (they do not reorder text the way overrides do).
  - Add unit tests with Persian text containing the non-joiner, an emoji joined sequence, and a soft hyphen.
- **Impact on Goals**: Bidirectional and hidden-text attacks stay blocked, and the owner's real text survives.
- **Expected Gain**: The Mockup and Vision show the business name and headline as the owner wrote them.
- **Confidence**: High (behavior read directly).
- **Trade-offs**: Slightly more complex rules; joiners are kept only in context.

### Finding
- **ID**: ROB-005
- **Location**: `/home/user/Frontend/plugin/fit/src/vision.ts:45-47`, `:93`, `:114-116`; `/home/user/Frontend/plugin/fit/src/cli.ts:88-91`
- **Severity**: Medium
- **Category**: robustness
- **Issue**: Ordinary changes to the Vision files make the Fit check refuse with a wrong or confusing reason. Three cases:
  - Windows line endings in `tokens.css` lead to the message "a value was changed by hand".
  - A byte-order mark at the start of `tokens.json` leads to "not valid JSON".
  - A `null` token leads to a crash message.
- **Evidence**:
  - `cssValues` uses `/^ {2}(--[\w-]+): (.*);$/gm`. In JavaScript, `.` does not match `\r` and `$` does not match before `\r`. So with CRLF endings (git `core.autocrlf=true`, or an editor that saves CRLF) it returns `[]`, `fingerprintOf([])` gives `811c9dc5`, and the error says a value was changed by hand.
  - `readText` returns `raw.toString('utf8')` with the byte-order mark kept, and `JSON.parse('﻿{...}')` throws.
  - In `readDesignValues`, `for (const token of Object.values(tokens.color ?? {})) { const value = token.$value;` throws a `TypeError` for `"color": {"x": null}`. `disagreements` skips null tokens, but this loop does not. The CLI then prints "The Fit check stopped: Cannot read properties of null…".
- **Proposed Revision**: In `readDesignValues`, normalize before parsing: `const norm = (t) => t.replace(/^﻿/, '').replace(/\r\n?/g, '\n')`, applied to `tokens.css`, `tokens.json` and `VISION.md`. The on-disk hashes stay over the raw bytes. Guard the three token loops with `if (typeof token !== 'object' || token === null) continue;`. Add tests for CRLF and byte-order-mark Vision folders.
- **Impact on Goals**: Status 2 still means refusal, but now only for real mismatches; the fingerprint check stays exactly as strict.
- **Expected Gain**: No false refusals after a Vision folder goes through git on Windows or an editor.
- **Confidence**: High.
- **Trade-offs**: None worth noting.

### Finding
- **ID**: ROB-006
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:878`, `:234-254`; `/home/user/Frontend/plugin/fit/src/floors.ts:462`
- **Severity**: Medium
- **Category**: robustness
- **Issue**: Running six readings at once skews the speed Floor and the load time limits. The largest-contentful-paint time (Floor P1, limit 2500 ms) and the 10 s load limit are measured while six browser contexts load and lay out the page together.
- **Evidence**: `await Promise.all(READINGS.map((reading) => readAt(...)))` opens six contexts at once. Each records `largest-contentful-paint` and compares it with 2500 ms (`facts.lcpMs > 2500` gives a P1 deviation, so status 1). On a slow or busy machine, a heavy page that paints in about 1.5 s alone can pass 2500 ms under 6-way load, or miss the load limit and count as "not measured". The receipt does not say the sample was taken under parallel load, so the same build can get different statuses on different machines.
- **Proposed Revision**: Take the P1 and P2 samples from one reading run alone (for example, the 1280-pixel reduced-motion reading first, then the other five in parallel), or limit concurrency to 2. State in the P1 line that it comes from one load run alone.
- **Impact on Goals**: Keeps the three widths and both motion modes, and makes the speed result reflect the page rather than the checker.
- **Expected Gain**: Fewer false P1 deviations and load failures; more repeatable statuses.
- **Confidence**: Medium.
- **Trade-offs**: A somewhat longer run (one reading in series).

### Finding
- **ID**: ROB-007
- **Location**: `/home/user/Frontend/apps/studio/src/store.ts:671-693`; `/home/user/Frontend/apps/studio/src/platform.ts:487-500`
- **Severity**: Medium
- **Category**: robustness
- **Issue**: When both saved copies are unreadable, only the first is kept. "Start a new project" then overwrites the second, although its label says "the unreadable copy stays in a backup".
- **Evidence**: `const first = bad[0]!; const kept = keepBackup(first.copy.text, ...)` handles only `bad[0]`, which is the page copy because it is pushed first. If the browser copy is a valid envelope whose project fails `parseProject` (newer schema, a wrong field), it is not kept. Then `resumeSaving` calls `adoptStoredCopy`, then `saveBrowserNow`, which backs up only text that is *not* an envelope (`if (!stored && ...) keepBackup`). So it overwrites the browser copy. Trigger: on the private page, a page copy that was cut off, together with a browser copy written by a newer Studio build (for example after a rollback), when the two copies differ.
- **Proposed Revision**: Keep every bad copy: `const keptAll = bad.map((b) => keepBackup(b.copy.text, 'A saved copy that could not be read.'))`. Treat any failure as "unkept", with a download action for each copy. Word the label from the result for all copies.
- **Impact on Goals**: Makes "a copy that cannot be read is never overwritten" true for both stores.
- **Expected Gain**: Closes a rare path that loses data.
- **Confidence**: High on the code path; Low that it happens often.
- **Trade-offs**: None.

### Finding
- **ID**: ROB-008
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:274-292`, `:311-313`, `:321`, `:353`
- **Severity**: Low
- **Category**: robustness
- **Issue**: Lists collected during each reading have no size limit. A hostile page run with `--run-scripts` can exhaust Node's memory and crash the run with no 0/1/2 status.
- **Evidence**: `page.on('pageerror', (error) => errors.push(error.message))` stores whole messages. `requests.push(url)` runs for every request, and `timeline.push(payload.event)` for every timeline event. Each `read` copies them again (`errors: [...errors], requests: [...requests]`) across six readings. Trigger: `setInterval(() => { throw new Error('x'.repeat(1e7)); }, 0)`, or a loop that fetches distinct URLs. Messages and URLs are only cut later, in `measures`.
- **Proposed Revision**: Limit at the point of collection: `if (errors.length < 50) errors.push(error.message.slice(0, 1000))`. Limit `requests` and `own` to a few thousand entries with a dropped-entries counter that the receipt reports. Limit `timeline` to, say, 10,000 events.
- **Impact on Goals**: Receipt contents stay the same; they are already cut to 5 errors and 20 listed items.
- **Expected Gain**: No memory crash; status stays defined.
- **Confidence**: Medium.
- **Trade-offs**: A counter for dropped entries.

### Finding
- **ID**: ROB-009
- **Location**: `/home/user/Frontend/apps/studio/src/App.tsx:1376-1388`
- **Severity**: Low
- **Category**: robustness
- **Issue**: Opening a project file has no read-error handler, so a failed read is silent.
- **Evidence**: `reader.onload = ...; reader.readAsText(file);` has no `reader.onerror`. The own-Directions import beside it (`:1287`) has one. Trigger: a file deleted or moved after choosing it, a cloud placeholder file, or a permission error. The owner sees nothing happen and may think the project opened.
- **Proposed Revision**: Add `reader.onerror = () => setMessage('That file could not be read. Your open project is unchanged.');`. Also clear the file input after each pick (`e.currentTarget.value = ''`) so choosing the same file again works.
- **Impact on Goals**: Plain, honest feedback.
- **Expected Gain**: No silent failures when opening a file.
- **Confidence**: High.
- **Trade-offs**: None.

### Finding
- **ID**: ROB-010
- **Location**: `/home/user/Frontend/apps/studio/src/platform.ts:226-242`, `:260-262`, `:272-301`
- **Severity**: Low
- **Category**: robustness
- **Issue**: Kept copies grow without limit, and nothing warns before browser storage fills up. Only the owner removes a lasting copy. Every project replacement, import, opening that changes details, or conflict adds a full project copy.
- **Evidence**: `keptAlready` and `keepBackup` call `readBackups()`, which reads every copy's whole text. `keptAlready` runs each time a non-saving tab goes to the background. When `localStorage` (about 5 MB) is full, `saveBrowserNow` returns `'failed'` and the status line says "Cannot save here". That is honest, but the first warning comes only at the moment saving stops.
- **Proposed Revision**: Show the total size of kept copies on the Summary, and give a notice at about 60% of an estimated 5 MB budget ("Remove kept copies you no longer need"). In `keptAlready` and `keepBackup`, compare lengths before comparing whole texts.
- **Impact on Goals**: Keeps "only the owner removes a lasting copy".
- **Expected Gain**: Saving does not fail unexpectedly after months of use.
- **Confidence**: Medium.
- **Trade-offs**: One more Summary line.

The fixes for ROB-001, ROB-002 and ROB-005 each come with new tests that should fail before the fix: the busy-loop build, the iframe added after load, and the CRLF and byte-order-mark Vision folders. Per the repository rules, every fix needs `npm run check`, plus `npm run e2e` for the Studio findings (ROB-003, ROB-007, ROB-009, ROB-010).
