Structure and architecture review of Frontend Focus. I changed no files. I read the files below for about 15 minutes. I did not run any checks.

The findings below are ranked by value against risk. Suggested order of work: STR-001, STR-002, STR-004, STR-008 and STR-012 first (they only move code), then STR-009, STR-010 and STR-011 (core layering), then STR-003 (needs a new sync script), then STR-006 and STR-007, and STR-005 last (it touches saving).

### Finding
- **ID**: STR-001
- **Title**: The Fitter's network sandbox is copied by hand between fit.ts and look.ts
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts: L75-L85, L143, L262-L293, L817-L820, L985-L989`; `/home/user/Frontend/plugin/fit/src/look.ts: L190-L204, L574-L577, L587-L616, L1025, L1156-L1158`
- **Severity**: High
- **Category**: structure
- **Issue**: The code that keeps untrusted pages contained (hard rule 10) exists in two copies that have already drifted apart. Both files define their own copies of `OWN_SITE`, `DEAD_PROXY`, `WORLD`, `failureSentence`, the "serve once, abort the rest" route handler, the WebSocket block and the WebRTC stub. There are five `browser.newContext({... serviceWorkers: 'block', proxy: DEAD_PROXY })` call sites. The dependencies also point the wrong way: look.ts imports `LAUNCH_ARGS` and `WIDTHS` from fit.ts, and look-cli.ts imports `bounded` and `noBrowserLine` from fit.ts. So "the look" depends on "the Fit check" just to get shared browser settings.
- **Evidence**: look.ts L192 says it outright: `// The same stand-in address and the same closed network as the Fit check (fit.ts keeps these two to itself).` and then declares `const OWN_SITE = ...; const DEAD_PROXY = ...` again. The copies have already drifted: fit.ts sends WebSockets to a logged handler (L286-L289), while look.ts closes them silently (L616). look.ts also has its own `hexOf` (L1025) next to the one in color.ts (L48). A fix to the sandbox in one file (for example a new kind of leak) can be missed in the other, which is exactly how retest finding R-S03 happened ("the Fit check replaces it, and so does the look").
- **Proposed Revision**: Create `/home/user/Frontend/plugin/fit/src/sandbox.ts` and give it:
  - `OWN_SITE`, `DEAD_PROXY`, `LAUNCH_ARGS` and `WIDTHS`
  - `within()` and a shared `failureSentence(error, ms, kind)`
  - `noBrowserLine()`, `bounded()` and `launchBrowser(input, extraArgs)`
  - `sealedContext(browser, { width, reducedMotion, javaScriptEnabled, offline? })`, which returns a context with the proxy and service-worker settings already applied
  - `serveOnce(context, html, { onOwn, onOther, extra?: (url) => Uint8Array | undefined })`, which carries the route, WebSocket and WebRTC wiring. The `extra` hook lets the look serve font files.

  Then fit.ts, look.ts, cli.ts and look-cli.ts import from sandbox.ts. Keep the per-module `WORLD` names as arguments. Re-export the moved names from fit.ts for one release, so tests keep working.
- **Impact on Goals**: Behavior stays the same if the two route handlers stay separate callbacks, so the logging differences remain explicit. No network rule changes.
- **Expected Gain**: One place to audit and harden containment, so the Fit check and the look cannot drift apart again. Dependencies then run in one direction (cli -> fit/look -> sandbox), and fit.ts shrinks by about 80 lines.
- **Confidence**: High
- **Trade-offs**: A small parameter surface on `serveOnce`. Red-team reports that quote file and line references will point to old locations.
- **Verification**: Run `npm run check`, then the Fitter e2e suites (fit.e2e.ts, look.e2e.ts, exit.e2e.ts) unchanged. Afterwards, `grep DEAD_PROXY plugin/fit/src` should show one definition.

### Finding
- **ID**: STR-002
- **Title**: Safe file reading and writing is copied between the two CLIs
- **Location**: `/home/user/Frontend/plugin/fit/src/cli.ts: L17-L47, L75-L106`; `/home/user/Frontend/plugin/fit/src/look-cli.ts: L19-L60`
- **Severity**: High
- **Category**: structure
- **Issue**: `writeNoFollow` (O_NOFOLLOW), `readText` (reads only ordinary files, with the `FILE_MAX` size cap), `FILE_MAX`, and the link refusal (`refuseLinks` / `isLink`) are written twice. The look-cli comments say "as in the Fit check", which shows the copy is maintained by hand.
- **Evidence**: The two `readText` bodies are almost identical. They differ only in that cli.ts records `onDiskOf` (the size and SHA-256 per path) and look-cli.ts does not. These are the defenses against untrusted input from findings G-S09 and R-S11. A fix applied to one copy only would leave a hole in the other program.
- **Proposed Revision**: Create `/home/user/Frontend/plugin/fit/src/safeFiles.ts` with `FILE_MAX`, `isLink`, `refuseLinks(folder, names)`, `writeNoFollow(path, data: string | Uint8Array)`, `readText(path, what, onRead?: (path, raw) => void)` and `refuseArchive`. cli.ts passes an `onRead` callback that fills `onDiskOf`.
- **Impact on Goals**: The same checks and the same refusal sentences, so behavior is unchanged.
- **Expected Gain**: One audited place for the file-level part of the untrusted-input rules.
- **Confidence**: High
- **Trade-offs**: None worth noting.
- **Verification**: Run `npm run check` and the Fitter e2e suites. Also run the existing link and pipe refusal tests.

### Finding
- **ID**: STR-003
- **Title**: The format of the Vision files, and the contrast formula, are written twice (core and Fitter) and only browser tests compare them
- **Location**: `/home/user/Frontend/packages/core/src/vision.ts: L36, L58-L77`; `/home/user/Frontend/plugin/fit/src/vision.ts: L8, L30-L59`; `/home/user/Frontend/plugin/fit/src/floors.ts: L317-L326`; `/home/user/Frontend/packages/core/src/catalog/floors.ts` (`FLOORS_EDITION`); `/home/user/Frontend/plugin/fit/src/color.ts: L58-L71` vs `/home/user/Frontend/packages/core/src/color.ts: L168-L175`
- **Severity**: High
- **Category**: structure
- **Issue**: Several pieces of the format are written separately on each side:
  - the FNV-1a fingerprint: core `fingerprint()` and Fitter `fingerprintOf()`
  - the marker sentences: core writes `Fingerprint of the design values: \`…\``, `Fingerprint: …`, `<meta name="refraction-fingerprint" …>`, and the Fitter re-parses them with its own regexes at L38-L40
  - `FLOORS_EDITION = 3` and the Floor ids
  - the WCAG 2.x luminance and ratio math

  The Fitter is deliberately standalone, because it runs in other people's projects. That is a valid constraint, but nothing in `npm test` enforces that the two sides agree. Parity is checked only in e2e (exit.e2e.ts imports `FLOORS_EDITION as CORE_EDITION`, and fit.e2e.ts recomputes `fingerprintOf`). The goal "a pair the Studio calls passing passes when drawn" rests on these two contrast formulas staying identical.
- **Evidence**: plugin/fit/src/color.ts L1 says "It stands alone: the Fitter runs inside other people's projects, where the Studio's core does not exist." Changing one wording sentence in core vision.ts would make every Fit check refuse a matching Vision, and only the browser suite would catch it.
- **Proposed Revision**:
  1. Create `/home/user/Frontend/packages/core/src/contract.ts` with no imports. It holds `fingerprint(entries)`, the marker builders and their matching regexes (`FINGERPRINT_MARKERS`), `FLOORS_EDITION`, `READ_FILES`, `relativeLuminance(r, g, b)` and `ratio(la, lb)`.
  2. Core vision.ts, catalog/floors.ts and color.ts consume it.
  3. Add `scripts/sync-contract.mjs`. It copies the file byte for byte to `/home/user/Frontend/plugin/fit/src/contract.generated.ts` (the same pattern as `apps/studio/src/notices.generated.ts`). `npm run check` fails when the two files differ.
  4. Fitter vision.ts, floors.ts and color.ts then import from the generated file.
- **Impact on Goals**: The Fitter still runs without core present. Output bytes stay the same, because the strings and formulas do not change. Deterministic export holds.
- **Expected Gain**: Core and Fitter can no longer disagree by accident about the fingerprint, the Floors edition or the contrast formula. A mismatch is caught in the fast check instead of the slow e2e run.
- **Confidence**: Medium (the copy-and-compare mechanism is my proposal; the owner may prefer a unit-level parity test in plugin/fit as a lighter alternative).
- **Trade-offs**: One generated file and one script. Per CLAUDE.md hard rule 2, a change to the build may need the owner's approval in DECISIONS.md.
- **Verification**: The `npm run check` sync step should pass on a clean tree and fail after one character is edited in the copy. The vision snapshot tests should show no change.

### Finding
- **ID**: STR-004
- **Title**: The exit-status rule, the core deliverable of the Fitter, is one inline expression inside the browser-orchestration function
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts: L515-L731 (measures), L866-L919 (fit), L888-L890 (status)`
- **Severity**: High
- **Category**: structure
- **Issue**: `fit()` combines four jobs: checking the input, launching the browser, deciding the status, and assembling the receipt. The rule "status 0 only when nothing that counts deviates or is unmeasured" is a single 250-character boolean on L890. `measures()` is about 215 lines with 10 positional parameters, several of them optional with defaults. Both are pure logic, but they can only be reached through a real browser run.
- **Evidence**: L890 reads `const status = counted.some((m) => m.deviations > 0 || m.notMeasured > 0) || ((contrast?.title ?? '').startsWith('Contrast: required') && (...)) || loadFailures.length > 0 ? 1 : 0;`. It decides whether Floor A1 counts by matching the start of the title text `'Contrast: required'`, so rewording the title would silently change the exit status. The call site at L883 passes positional arguments such as `unrun` and `axeInfo`, which are easy to swap.
- **Proposed Revision**:
  - Create `/home/user/Frontend/plugin/fit/src/status.ts` with `export function statusOf(measured: readonly Measure[], loadFailures: readonly unknown[]): 0 | 1`. Have it use a structured flag such as `contrast.counts: boolean` set by `measures()`, instead of matching the title.
  - Move `measures()` and its helpers (`grouped`, `atWidths`, `sameAsGround`, `placesInOrder`, `contrastOf`, `measureOf`, `collapse`) to `/home/user/Frontend/plugin/fit/src/measures.ts`, with a single `MeasuresInput` object parameter.
  - Move `runAxe`, `htmlForAxe`, `DISARM_FOR_AXE` and `AXE_POLICY` (L732-L862) to `/home/user/Frontend/plugin/fit/src/axe.ts`.
  - Move `readAt`, `speedSample`, `sessionWindow` and `lcpIdentity` to `/home/user/Frontend/plugin/fit/src/read.ts`.

  fit.ts keeps only `fit()` and the assembly of the receipt.
- **Impact on Goals**: The same status for the same inputs, as long as the new `counts` flag is set exactly where the title currently starts with "Contrast: required". Receipt text does not change.
- **Expected Gain**: The status rule (0 or 1) becomes unit-testable in `npm test` without Chromium, which makes accuracy regressions cheap to catch. fit.ts drops from about 1,000 lines to about 200.
- **Confidence**: High
- **Trade-offs**: Adding a field to `Measure` touches receipt.ts typing. Keep that field out of `receipt.json` so the receipt bytes stay the same.
- **Verification**: Add statusOf unit tests that cover each branch. Then run the Fitter e2e suites and the trial receipts (`plugin/fit/trials/*/receipt.json`); they should regenerate byte-identical.

### Finding
- **ID**: STR-005
- **Title**: The Studio's save logic lives in module-level variables, captured by one store closure of about 980 lines
- **Location**: `/home/user/Frontend/apps/studio/src/store.ts: L235-L263 (module lets), L280-~L1260 (create closure), L368-L377 (orphaned doc comment)`
- **Severity**: High (it is the "never says Saved before it is true" guarantee) / migration risk Medium-High
- **Category**: structure
- **Issue**: The save logic (`saveTimer`, `lastSavedText`, `lastOutcome`, `lastSavedWhere`, `leavingOnPurpose`, `lastSaveAt`, `storeOnceOpen`, `seemsToLeave`, `lastBurst`) is file-level mutable state. It is read and written from about a dozen functions defined inside `create()`: `saveNow`, `leaveSafely`, `keepThisTab`, `seeOtherCopy`, `stopForOtherTab`, `checkStored`, `keepRecentSave`, and others. The same closure also holds the Decision actions, the Direction actions, the own-Directions actions, the confirmation texts, and hash routing. The save behavior can be tested only through the whole store, and module state survives between tests unless the tests reset the module.
- **Evidence**: L238-L263 declare nine `let`s. L334 `if (forgetLastSave) lastSavedText = null;` and L436 `lastOutcome = 'failed'` show distant parts of the closure writing the same variables. There is also an ordering defect: the JSDoc at L368-L372 ("The page is about to close or reload. Returns true when the work on screen is safe…") describes `leaveSafely` at L410, but `keepRecentSave` and `changeOwn` sit between them. As a result, two doc comments stack on `keepRecentSave`, and `leaveSafely` has none.
- **Proposed Revision**: Do this last, in small steps:
  1. Move the doc comment from L368-L372 to sit right above `leaveSafely` (no risk).
  2. Create `/home/user/Frontend/apps/studio/src/saving.ts` exporting `createSaver({ get, set })`. It returns `{ saveNow, scheduleSave, leaveSafely, checkStored, stopForOtherTab, keepThisTab, seeOtherCopy, forgetLastSave }` and owns the nine variables inside its own closure.
  3. Move the long confirmation and notice wording (`GONE_ELSEWHERE`, `EITHER_WAY`, `WHY_*`, `UNDO_PROMISE`, and the confirmation bodies) to `/home/user/Frontend/apps/studio/src/storeWords.ts`.
  4. store.ts then wires the saver into the actions.
- **Impact on Goals**: The logic is identical; only where the variables live changes. The saving table in docs/reference/saving-table.md stays the specification.
- **Expected Gain**: The save logic becomes reviewable and unit-testable on its own (with fake `platform` functions), and store.ts drops to about 700 lines.
- **Confidence**: Medium
- **Trade-offs**: This is the highest-risk move on the list, because the timing between `set()` and the saver matters. Rely on the 592 browser tests (`npm run e2e`) after each step.
- **Verification**: After each step, run `npm run check` and `npm run e2e`, especially the cross-tab, leave and back-forward-cache specs.

### Finding
- **ID**: STR-006
- **Title**: App.tsx holds about nine screens, and every view subscribes to the whole store
- **Location**: `/home/user/Frontend/apps/studio/src/App.tsx: L173 (TopBar), L427 (DirectionsView), L511 (Rail), L606-L895 (StepsView, ~290 lines), L910, L1011, L1165, L1323-L1570 (SummaryView, ~250 lines), L1571`
- **Severity**: Medium
- **Category**: structure
- **Issue**: One 1,663-line file holds the screens, the label tables, pure formatting helpers (`sliderValue`, `nearestOption`, `movedFrom`, `valueLabel`, `stepStatus`, `hueName`) and the error boundary. Eight components call `useStudio()` with no selector (L174, L428, L512, L607, L911, L1012, L1166, L1324). With Zustand, any change to the store, such as the save status changing from "saving" to "browser" on each keystroke, re-renders every mounted component that subscribes (TopBar, Rail and the open view). That works against the 72 ms drawing budget.
- **Evidence**: `const s = useStudio();` appears at the top of each view. SummaryView has comments describing earlier fixes for re-render cost ("read and redrew the whole list twice for each typed letter", finding "saving 8").
- **Proposed Revision**:
  1. Pure move: create `/home/user/Frontend/apps/studio/src/views/` with `TopBar.tsx`, `NoticeBar.tsx`, `ConfirmDialog.tsx`, `DirectionsView.tsx`, `Rail.tsx`, `StepsView.tsx`, `OverlaysView.tsx`, `ContentView.tsx`, `SummaryView.tsx` (with `VisionSection` and `OwnDirectionForm`) and `LicencesView.tsx`.
  2. Move the label tables (L15-L59, L971-L988, L1154) to `/home/user/Frontend/apps/studio/src/labels.ts`, and the pure helpers (L61-L162) to `/home/user/Frontend/apps/studio/src/stepWords.ts`. These have no React dependency, so they can be unit-tested.
  3. App.tsx keeps `App` and `ScreenBoundary`.
  4. Separate follow-up: replace `useStudio()` with `useStudio(useShallow((s) => ({...needed fields})))` in each view, starting with TopBar and Rail, which are always on screen.
- **Impact on Goals**: Step 1 changes no behavior. Step 4 changes only when React re-renders, not what it renders.
- **Expected Gain**: Fewer components re-render on each action, which directly helps the 72 ms target. It also gives smaller review units and testable label logic.
- **Confidence**: High (split) / Medium (size of the selector gain; measure it with the existing timing e2e before and after)
- **Trade-offs**: Step 4 adds selector boilerplate. A field missing from a selector shows up as a stale screen, but e2e would catch it.
- **Verification**: Run `npm run check` and `npm run e2e`. For step 4, compare the React Profiler commit count per keystroke before and after.

### Finding
- **ID**: STR-007
- **Title**: SummaryView reads browser storage directly and uses unrelated store fields to trigger refreshes
- **Location**: `/home/user/Frontend/apps/studio/src/App.tsx: L1336-L1353, L1425-L1428`; `/home/user/Frontend/apps/studio/src/App.tsx: L8` (imports from platform)
- **Severity**: Medium
- **Category**: structure
- **Issue**: The view skips the store and calls `readBackups()` / `storedProjectText()` / `removeBackup()` from platform.ts directly. The memo that keeps the list fresh depends on `s.notice`, `s.hold` and a local `keptTick` counter. These stand in for "the kept copies changed". Any new action that keeps a copy without posting a notice would leave the list stale.
- **Evidence**: `const keptCopies = useMemo(() => {...readBackups()...}, [s.notice, s.hold, keptTick]);` plus a per-view `window.addEventListener('focus', ...)`. After a removal, the code also has to call `s.saveAgain()` by hand (L1428).
- **Proposed Revision**: Add a `keptCopies` slice to the store, with `refreshKept()` and `removeKept(key)` actions. platform.ts's keep and remove functions return a value or call an `onKeptChanged` hook, and the store bumps the slice. The `focus` listener moves into the store's `init` (one listener exists there already for `checkStored`). SummaryView selects `s.keptCopies`.
- **Impact on Goals**: The same list and the same filter (the `leaving` copy equal to the saved text stays hidden). The refresh rule becomes explicit instead of piggy-backing on notices.
- **Expected Gain**: The kept-copies list ("never loses work") can no longer go stale by accident. Dependencies run one way: view -> store -> platform.
- **Confidence**: Medium
- **Trade-offs**: A little more store state. This interacts with STR-005, so do STR-005 first or coordinate the two.
- **Verification**: Run `npm run e2e`, especially the kept-copy and cross-tab specs.

### Finding
- **ID**: STR-008
- **Title**: platform.ts mixes six persistence and browser concerns in one 726-line file
- **Location**: `/home/user/Frontend/apps/studio/src/platform.ts: L13-L160 (page database and project load), L162-L470 (kept copies), L480-L565 (project save and cross-tab), L567-L588 (prefs), L590-L631 (own Directions), L633-L726 (files, clipboard, preview probe)`
- **Severity**: Medium
- **Category**: structure
- **Issue**: Low cohesion. The parts share file-level state (`browserCopySeen`, `replaceableText`, `writing`, `runningCopy`, `leavingCopy`, `keptInThisTab`), so it is hard to see which state belongs to which guarantee in the saving table.
- **Evidence**: The structure shows in the export list: storage keys, envelope handling, kept-copy lifecycle (`keepRunningCopy`, `keepLeavingCopy`, `settleLeavingCopies`), `saveProject`, `watchOtherTabs`, `loadPrefs`, `storeOwnDirections`, `saveFile`, `copyText` and `probePreviews`.
- **Proposed Revision**: Create a `/home/user/Frontend/apps/studio/src/platform/` folder:
  - `keys.ts` (all `refraction.*` keys)
  - `projectStore.ts` (envelope, load, save, `storedCopyChangedElsewhere`, `adoptStoredCopy`, `watchOtherTabs`, plus the page database)
  - `keptCopies.ts` (kept-copy lifecycle and the kept note)
  - `prefs.ts`
  - `ownDirectionsStore.ts`
  - `files.ts` (`saveFile`, `fileNameFor`, `copyText`)
  - `probe.ts`
  - `index.ts`, which re-exports everything so `./platform` imports keep working

  Each piece of file-level state moves with the only module that writes it.
- **Impact on Goals**: A pure move. Storage key strings stay byte-identical, so saved projects keep loading.
- **Expected Gain**: Each guarantee in the saving table maps to one small file, which makes later save fixes faster and safer.
- **Confidence**: High
- **Trade-offs**: If `settleLeavingCopies` needs the stored text, keptCopies.ts may import from projectStore.ts. That is acceptable, as long as the dependency stays one-way.
- **Verification**: Run `npm run check` and `npm run e2e`.

### Finding
- **ID**: STR-009
- **Title**: In packages/core, the Catalog and the project model depend on the Mockup renderer
- **Location**: `/home/user/Frontend/packages/core/src/catalog/types.ts: L2`; `/home/user/Frontend/packages/core/src/brief.ts: L16`; `/home/user/Frontend/packages/core/src/engine.ts: L12`; `/home/user/Frontend/packages/core/src/templates/smallBusiness.ts: L7-L100`; `/home/user/Frontend/packages/core/src/directionsBook.ts: L8`; `/home/user/Frontend/packages/core/src/ownDirections.ts: L3`
- **Severity**: Medium
- **Category**: structure
- **Issue**: The data model of the Brief and the page content (`SiteContent`, `ServiceItem`, `FactItem`, `FeeItem`, `SAMPLE_CONTENT`, `MOCKUP_FOCUSES`, `MockupFocus`) is defined inside the small-business Template renderer. So catalog/types.ts, brief.ts and engine.ts all import from a renderer. Adding the other three Templates named in CLAUDE.md would either make them depend on smallBusiness.ts or force this split then. directionsBook.ts imports `tokensCss` from the Vision exporter, and ownDirections.ts reaches into engine.ts for project-file helpers (`currentFonts`, `withinReach`).
- **Evidence**: `catalog/types.ts:2 import type { MockupFocus } from '../templates/smallBusiness.js';` and `brief.ts:16 import { SAMPLE_CONTENT, type SiteContent } from './templates/smallBusiness.js';`.
- **Proposed Revision**:
  - Create `/home/user/Frontend/packages/core/src/content.ts` with the content types, `SAMPLE_CONTENT`, `MOCKUP_FOCUSES`, `MOCKUP_OVERLAYS` and `MOCKUP_CLOSE_UPS`. smallBusiness.ts re-exports them for compatibility.
  - Create `/home/user/Frontend/packages/core/src/tokenFiles.ts` with `fingerprint`, `tokensCss`, `tokensJson`, `cssValueOfToken` and `themeCss`. vision.ts and directionsBook.ts import from it.
  - Add dependency-cruiser rules: `catalog/` must not import `templates/`, `vision`, or `engine`, and `templates/` must not import `engine` or `vision`.
- **Impact on Goals**: The exported names stay available through index.ts, and output bytes do not change.
- **Expected Gain**: Layers become clean (params, content -> catalog -> engine -> templates and exporters). New Templates can be added without tangles, and the boundary tool keeps the layering.
- **Confidence**: High
- **Trade-offs**: Import edits in about 8 files.
- **Verification**: Run `npm run check`, including dependency-cruiser and the vision and mockup snapshot tests (they should show no changes).

### Finding
- **ID**: STR-010
- **Title**: engine.ts, at over 1,000 lines, holds five subsystems, and its own section markers show where to split it
- **Location**: `/home/user/Frontend/packages/core/src/engine.ts: L17-L208 (project model), L209-L404 (Decisions), L405-L482 (variations), L483-L513 (conflicts), L514-L716 (generated Directions and navigation), L717-end (parseProject, withinReach, currentFonts)`
- **Severity**: Medium
- **Category**: structure
- **Issue**: The engine mixes the pure state transitions of a project with Zod-based project-file parsing and migration, and with procedural generation of Directions. ownDirections.ts imports parsing helpers from it, and directionsBook.ts imports the model from it. Every consumer depends on the whole file, including `zod`.
- **Evidence**: The section comments are already in the file at L209, L405, L483, L514 and L717.
- **Proposed Revision**: Split along those markers:
  - `/home/user/Frontend/packages/core/src/project.ts` (types, `createProject`, `isSampleContent`, `projectTokens`)
  - `decisions.ts` (pick, keep, tune, revert, overlays, reasons, slider helpers)
  - `variations.ts` (`closerOptions`, `activeTunables`)
  - `conflicts.ts` (`CONFLICT_TESTS`, `conflicts`, `HARMONY_FIXES`, `harmonize`)
  - `generate.ts` (`designDistance`, `describeDesign`, `generateDirections`)
  - `navigation.ts` (next, prev, first open Step)
  - `projectFile.ts` (`parseProject`, `withinReach`, `currentFonts`, the schema)

  Keep engine.ts as a barrel that re-exports all of them, so existing imports and tests stay valid.
- **Impact on Goals**: A pure move. `generateDirections` with the same seed gives the same output.
- **Expected Gain**: Smaller units for the accuracy-critical parts (the gate on parsing saved projects, the conflict rules) and clearer ownership for later improvements to generation.
- **Confidence**: High
- **Trade-offs**: More files. Watch for circular imports between decisions.ts and conflicts.ts; `startDeparture` uses the rules.
- **Verification**: Run `npm run check`. The core unit tests should pass unchanged.

### Finding
- **ID**: STR-011
- **Title**: The public surface of core is wide open, including a second contrast family that does not round colors
- **Location**: `/home/user/Frontend/packages/core/src/index.ts: L1-L21`; `/home/user/Frontend/packages/core/src/color.ts: L90-L100, L177-L186`
- **Severity**: Medium
- **Category**: structure
- **Issue**: `export *` from 18 modules publishes internals that no app uses: `CONFLICT_TESTS`, `HARMONY_FIXES`, `escapeHtml`, `SMALL_BUSINESS_CSS`, `cssValueOfToken` and `directionsBook` are used only by core's own tests. It also publishes two contrast families side by side. The first, `contrast`, `contrastOver` and `contrastOnWash`, works on unrounded colors. The second, `writtenContrast`, `contrastOverEmitted` and `contrastOnWashEmitted`, works on colors as written to the page. color.ts L214 says "Every pass-or-fail decision uses this measure" (the second family). Yet the first family is just as visible to the Studio, so a future screen could easily use `contrast()` for a pass/fail badge and break "a pair the Studio calls passing passes when drawn".
- **Evidence**: A search over apps/ and packages/core/src finds `contrast(`, `contrastOver(` and `contrastOnWash(` used only inside color.ts (`readableOn` and `contrastOver`'s own fallback). Tests use them.
- **Proposed Revision**:
  - Replace `export *` in index.ts with explicit named exports grouped by layer (catalog, engine, exporters, color).
  - Export only the color-as-written measures publicly. Keep the unrounded ones module-internal, or rename them `contrastUnrounded*` and export them from a `@refraction/core/internal` subpath (via package.json `exports`) for tests.
  - Do the same for `CONFLICT_TESTS`, `HARMONY_FIXES` and `directionsBook`.
- **Impact on Goals**: Studio behavior stays the same, because it imports none of these. Tests move to the internal subpath.
- **Expected Gain**: Callers cannot easily pick the wrong contrast function, which protects the single-contrast-function goal at the API level. The surface becomes reviewable.
- **Confidence**: Medium (I did not check each test import individually)
- **Trade-offs**: The test imports need updating. A package.json `exports` change may need an entry in DECISIONS.md.
- **Verification**: Run `npm run check`. `grep -r "from '@refraction/core'" apps plugin/fit/e2e` should still compile.

### Finding
- **ID**: STR-012
- **Title**: Misplaced doc comments, a confusing duplicate file name, and one large function that must not be split
- **Location**: `/home/user/Frontend/plugin/fit/src/look.ts: L581-L592`; `/home/user/Frontend/apps/studio/src/store.ts: L368-L377`; `/home/user/Frontend/plugin/fit/src/vision.ts` vs `/home/user/Frontend/packages/core/src/vision.ts`; `/home/user/Frontend/plugin/fit/src/collect.ts: L72-L817`
- **Severity**: Low
- **Category**: structure
- **Issue**:
  - (a) look.ts L581-L585 is the doc comment for `draw()`, but it sits above `NO_WEBRTC`, which has its own comment at L586. Editors therefore show the wrong text for both. store.ts has the same problem, covered in STR-005.
  - (b) Two files are both called `vision.ts`: core's writes the Vision, the Fitter's reads it. That is easy to mix up in reviews and stack traces.
  - (c) `collect()` is about 750 lines, but it is converted to a string and run inside the page, so it must stay self-contained. Splitting it into imported helpers would break it at runtime. Reviewers should leave it whole.
- **Evidence**: As cited above. look.ts L239 says the same of `readPage`: "It stands alone: it uses nothing from this file."
- **Proposed Revision**:
  - (a) Move each doc comment directly above its declaration.
  - (b) Rename `plugin/fit/src/vision.ts` to `readVision.ts`, and move `FitError` into `errors.ts`, which fit.ts, look.ts and the CLIs import.
  - (c) Leave `collect()` whole. Add a header comment and an ESLint rule (or a unit test that calls `collect.toString()` and evaluates it in a bare scope) that fails if it gains references to outside names. Group its internal helpers as nested functions with section markers.
- **Impact on Goals**: No runtime change, apart from the import paths in (b).
- **Expected Gain**: Accurate in-editor documentation, and a guard against a refactor that would silently break reading pages in the browser.
- **Confidence**: High
- **Trade-offs**: The rename touches the e2e imports (`fit.e2e.ts` and `look.e2e.ts` import `../src/vision.ts`).
- **Verification**: Run `npm run check` and the Fitter e2e suites.

Files read for this review:
- /home/user/Frontend/packages/core/src/index.ts
- /home/user/Frontend/packages/core/src/color.ts
- /home/user/Frontend/packages/core/src/vision.ts (outline)
- /home/user/Frontend/packages/core/src/engine.ts (outline)
- /home/user/Frontend/packages/core/src/templates/smallBusiness.ts (outline)
- /home/user/Frontend/apps/studio/src/App.tsx
- /home/user/Frontend/apps/studio/src/store.ts
- /home/user/Frontend/apps/studio/src/platform.ts
- /home/user/Frontend/plugin/fit/src/fit.ts
- /home/user/Frontend/plugin/fit/src/look.ts
- /home/user/Frontend/plugin/fit/src/cli.ts
- /home/user/Frontend/plugin/fit/src/look-cli.ts
- /home/user/Frontend/plugin/fit/src/vision.ts
- /home/user/Frontend/plugin/fit/src/color.ts
- /home/user/Frontend/plugin/fit/src/floors.ts (outline)
- /home/user/Frontend/plugin/fit/src/collect.ts (outline)

I did not review scripts/*.mjs, preview.tsx, theme.ts, or the Catalog data files in depth.
