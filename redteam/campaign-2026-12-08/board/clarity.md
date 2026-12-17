## Clarity and maintainability report from the Board of Advisors

**Scope read (about 15 minutes, read-only, no files edited):**
- All of `plugin/fit/src/fit.ts`.
- Parts of `look.ts`, `cli.ts`, `receipt.ts`, `color.ts` and `floors.ts` in `plugin/fit/src`.
- Parts of `apps/studio/src/App.tsx`, `store.ts` and `platform.ts`.
- Parts of `packages/core/src/engine.ts`, `vision.ts`, `templates/smallBusiness.ts` and `catalog/floors.ts`.
- Repo-wide searches for retired names, finding tags, magic numbers, long lines, commented-out code and TODOs.

**Not reviewed in depth:** `scripts/*.mjs`, `collect.ts` beyond its constants, `tokens.ts`, `color.ts` in core, and `platform.ts` beyond its keys. I had no shell, so I could not run an unused-export tool (knip or ts-prune). Unused exports are therefore not checked.

**Already clean:**
- No commented-out code, no TODO or FIXME, and only one eslint-disable (`platform.ts:722`).
- No "Prescription" anywhere in code.
- `look.ts:154-183` is a model of named, documented constants.
- The constants in `store.ts` (`HISTORY_MAX`, `BURST_MS`, `SAVE_DELAY_MS`, `RECENT_SAVE_MS`) are well named.

The findings below go from strongest to weakest. CLR-001 to CLR-007 are worth changing. CLR-008 to CLR-011 are low and should go into one tidy-up commit, if made at all.

---

### Finding
- **ID**: CLR-001
- **Title**: The exit status depends on the wording of a receipt heading
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:890`, `:700`; `/home/user/Frontend/plugin/fit/src/cli.ts:166`, `:173`; `/home/user/Frontend/plugin/fit/src/receipt.ts:162`
- **Severity**: High
- **Category**: clarity
- **Issue**: Whether contrast counts toward status 1 is never stored as data. Four places find it out by testing the display title with `startsWith('Contrast: required')`. If someone rewords the heading (for example under the plain-language rule), status 1 silently becomes status 0. The summary line in `cli.ts` and the receipt's "deviation" wording would also change, with no type error.
- **Evidence**:
  - `fit.ts:890`: `((contrast?.title ?? '').startsWith('Contrast: required') && (...))`
  - `cli.ts:166`: `receipt.measured.filter((m) => m.id !== 'contrast' || m.title.startsWith('Contrast: required'))`
  - `receipt.ts:162`: `m.id === 'contrast' && !m.title.startsWith('Contrast: required')`
  - The fact itself already exists as `binding` inside `measures()` (`fit.ts:663`), but it is turned into a title and then read back out of it.
- **Proposed Revision**:
  - Add `binding?: boolean` (or `counts: boolean`) to `Measure` and set it from `binding` in `measures()`.
  - Make the title a function of that field.
  - Replace the four `startsWith` tests with `m.binding === true`.
  - Optionally, put the status rule in one exported helper (`statusOf(measured, loadFailures)`). `cli.ts:166-170` and `fit.ts:888-890` now encode the "what counts" rule separately.
- **Goal preservation**: Same exit codes and the same receipt text. `receipt.json` gains one field; nothing is removed.
- **Verification**: The existing unit tests for status 0 and 1 with and without Floor A1. Add one test that changes the title and asserts that the status does not change.
- **Confidence**: High
- **Trade-offs**: `receipt.json` changes shape slightly. Its readers should be told.

### Finding
- **ID**: CLR-002
- **Title**: The code tells readings apart by their wording, and the prose repeats timing values that live in constants
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:364`, `:519`, `:523`, `:910`, `:62`, `:66`; `/home/user/Frontend/plugin/fit/src/receipt.ts:77`, `:142`
- **Severity**: Medium
- **Category**: clarity
- **Issue**:
  - The code finds the last reading at each width with `p.label.endsWith('two seconds later')`.
  - It swaps a "Still needs a person" line by matching `line.startsWith('A page that recognizes the check.')` against text in another file.
  - The receipt says "at most three seconds" and "two seconds later" as fixed prose, while the real values are `ANIMATIONS_MS = 3000` and `LATER_MS = 2000`.
  - Changing either constant, or rewording either sentence, quietly breaks the animation and timer checks (which keep status at 1), or makes the receipt state a timing it did not use.
- **Evidence**:
  - `fit.ts:364`: ``passes.push(await read(`${base}, two seconds later`));``
  - `fit.ts:523`: `if (!('collected' in p) || !p.label.endsWith('two seconds later')) continue;`
  - `fit.ts:910`: `STILL_NEEDS_A_PERSON.map((line) => (!runScripts && line.startsWith('A page that recognizes the check.') ? UNRUN_LINE : line))`
  - `receipt.ts:142`: `...(the program waits at most three seconds for them), and two seconds later.`
- **Proposed Revision**:
  - Add `phase: 'reduced' | 'settled' | 'later'` (or `last: boolean`) to `Pass` and test that field.
  - Make `STILL_NEEDS_A_PERSON` a list of `{ id, text }` and swap by id.
  - Build "two seconds" and "three seconds" from the constants with a small `secondsInWords(ms)` helper. If the constants stay fixed, add a test that ties each sentence to its constant.
- **Goal preservation**: The output is byte-identical as long as the constants keep their values.
- **Verification**: Receipt snapshot tests stay unchanged. Add one unit test that sets `LATER_MS` to another value, or asserts the sentence matches the constant.
- **Confidence**: High
- **Trade-offs**: Two small type changes.

### Finding
- **ID**: CLR-003
- **Title**: Reading limits are stated twice: as numbers in the page functions and again in the receipt's text
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:538`, `:703`; `/home/user/Frontend/plugin/fit/src/collect.ts:820-863`; `/home/user/Frontend/plugin/fit/src/floors.ts:6-8`, `:61`, `:174`, `:468-485`
- **Severity**: Medium
- **Category**: clarity
- **Issue**:
  - The receipt tells the owner the program's reading limits: "200,000 rules, 5,000 conditions, 2,000 shadow roots, 2,000 characters" (`fit.ts:538`) and "200 of each" (`fit.ts:703`).
  - The real limits are bare numbers elsewhere: `budget = 200_000` (`collect.ts:829`), `at < 2000` (`collect.ts:860-862`), `> 5000` (`collect.ts:863`).
  - In `floors.ts` there is `const MAX = 200` at line 61, then a bare `200` at line 174 and five more bare `200`s plus a `2000` in `checkedFacts` (lines 468-485).
  - Changing one limit leaves the receipt stating a false limit. That conflicts with the goal that the receipt states only what was checked.
  - Constraint: `collect` and `collectFloorFacts` are serialized with `.toString()` and run in the page, so they cannot use module constants directly.
- **Evidence**: `fit.ts:538` holds the prose. `collect.ts:826` has `if (clean.length > 2000)` and `collect.ts:863` has `if (found.size > 5000)`.
- **Proposed Revision**:
  - Export one `READ_LIMITS` object, for example `{ rules: 200_000, conditions: 5_000, shadowRoots: 2_000, conditionChars: 2_000, floorList: 200 }`.
  - Pass it into the page functions the way `speed` already is: `(${collectFloorFacts.toString()})(${JSON.stringify(speed)})` at `fit.ts:345`.
  - Build the receipt sentence from the same object.
  - Inside `floors.ts`, use `MAX` throughout.
- **Goal preservation**: Same limits, same output.
- **Verification**: Existing past-limit tests. Add one assertion that the sentence holds each value of `READ_LIMITS`.
- **Confidence**: High
- **Trade-offs**: One extra argument for each page function.

### Finding
- **ID**: CLR-004
- **Title**: `measures()` is 195 lines, takes 10 positional arguments, and builds sentences in 600-character expressions
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:515-709`, the call at `:883`; dense lines at `:658`, `:688`, `:700`, `:703`; `:624-625`
- **Severity**: Medium
- **Category**: clarity
- **Issue**:
  - Signature: `measures(design, passes, mockupBrief, source, written, edition, unrun = '', mockupMedia = [], mockupUnread = new Set(), axeInfo = [])`. Four of the ten arguments have defaults and three share types. The call at line 883 passes a `new Set(brief.texts.filter(...).map(...collapse(/"(.*)"$/...)))` inline. Swapping two arguments of the same type type-checks.
  - The function builds all eight measures together. Each note is one template literal with up to 15 nested singular/plural ternaries (line 658 is roughly 1,200 characters).
  - There are four separate plural helpers: `count` in `fit.ts:864`, `some` in `cli.ts:171`, `count` in `receipt.ts`, and `plural` in `store.ts`.
  - `unreadTexts = { size: sum(...) }` (line 624) imitates a `Set` only so that later code can read `.size`.
- **Evidence**: The lines above. `wordsOf` (line 597) and the inline expression at line 883 both rebuild the regular expression `/"(.*)"$/.exec(...)?.[1]`, which also appears at line 471.
- **Proposed Revision**:
  - Pass one options object (`{ design, passes, mockup: { brief, media, unread }, source, floors: { written, edition }, unrun, axeInfo }`).
  - Split out one builder for each measure: `requestsMeasure`, `colorsMeasure`, `contrastMeasure`, `contentMeasure`, `floorsMeasure`.
  - Add one `plural(n, one, many)` helper inside the plugin.
  - Add a `quotedWords(where)` helper.
  - Replace the fake `Set`s with plain numbers.
- **Goal preservation**: Purely structural. Receipts stay byte-identical, which the receipt snapshot and unit tests check.
- **Verification**: `npm run check`, plus a diff of a golden `RECEIPT.md` before and after the change.
- **Confidence**: Medium (a large refactor in a central path; do it in small steps)
- **Trade-offs**: More functions to read. This is a split along lines the code already has, not a redesign.

### Finding
- **ID**: CLR-005
- **Title**: The sealed-browser settings are copied between `fit.ts` and `look.ts`, and one literal bypasses its own constant
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts:75`, `:85`, `:150-157`, `:169`, `:400`; `/home/user/Frontend/plugin/fit/src/look.ts:192-204`
- **Severity**: Medium
- **Category**: clarity
- **Issue**:
  - Both files hold their own `OWN_SITE`, their own `DEAD_PROXY` (the dead-proxy setting that blocks every outside request) and their own `within()`. `look.ts:192` justifies this with "fit.ts keeps these two to itself", yet `look.ts:24` already imports `LAUNCH_ARGS` and `WIDTHS` from `fit.ts`.
  - These are security settings: if someone tightens one copy, the other stays loose.
  - In `fit.ts:169`, `readInOwnWorld` writes `'refraction-fit-check'` as a literal instead of `WORLD`, which is defined 84 lines earlier.
  - `OWN_SITE` is declared at line 400 but used from line 271, which makes the reading order harder.
  - `within(context.close(), 5000, 'close').catch(() => undefined)` is repeated (`fit.ts:375`, `:997`; `look.ts:635`).
- **Evidence**: `fit.ts:169`: `worldName: 'refraction-fit-check'`. `look.ts:193-194` is an exact copy of `fit.ts:75` and `:400`.
- **Proposed Revision**:
  - Move `OWN_SITE`, `DEAD_PROXY`, `within`, `closeSoon(context)`, and both world names into a new `plugin/fit/src/sandbox.ts`, and import them in both files.
  - Use `WORLD` at line 169.
- **Goal preservation**: Same values and behavior. The untrusted-input guarantees (hard rule 10) then have a single source.
- **Verification**: `npm run check`; the existing Fit and Look browser tests.
- **Confidence**: High
- **Trade-offs**: One new small module.

### Finding
- **ID**: CLR-006
- **Title**: Unnamed numbers in the Fit check's main path
- **Location**: `/home/user/Frontend/plugin/fit/src/fit.ts`, mainly lines 72-73, 132-136, 198, 265, 330, 371, 375, 382, 614-615, 689, 780-796, 817, 858, 869, 873, 985
- **Severity**: Medium
- **Category**: clarity
- **Issue**: Timeouts, list sizes and the WCAG large-text rule are bare numbers. `look.ts` documents each constant like this; `fit.ts` does not, so these values are hard to audit or tune.
- **Evidence**:
  - **Timeouts**: `ms + 1000` (lines 330, 840, 991); the detach wait `2000` (line 371); the close wait `5000` (lines 375, 997); the default load timeout `10_000` (line 873).
  - **Windows**: height `800` and width `1280` for the axe and Mockup windows (lines 265, 817, 985). The 1280 is the last entry of `WIDTHS` but is not tied to it.
  - **List sizes**: `LISTED = 20` and `LINE_MAX = 200` have no doc comment, and `INFORMATION_LISTED = 50` is declared 300 lines away from them. Other sizes are bare: the axe cap `40` (line 858) and the page-error limits `200` and `5` (line 689).
  - **Contrast rule**: `text.sizePx >= 24 || (text.sizePx >= 18.66 && text.weight >= 700)` with `large ? 3 : 4.5` (lines 614-615). The same numbers are written in the A1 record of the core Catalog (`catalog/floors.ts:55`) and in the `tokens.ts` table.
  - **Session window**: `1000` and `5000` in `sessionWindow` (line 198). The doc says "1 s ... 5 s" but the code does not name them.
  - **Tag lengths**: `at + 7` (lines 132-136, 780-785) means `'<script'.length` and happens to equal `'<iframe'.length`; `close + 8` means `'</script'.length`.
  - **Error text**: "must be a whole number from 0 to 3" (line 869) hard-codes `MAX_REPAIR_ROUNDS`.
- **Proposed Revision**:
  - Name the timeouts: `LOAD_TIMEOUT_MS`, `LOAD_GRACE_MS`, `DETACH_WAIT_MS`, `CLOSE_WAIT_MS`.
  - Name the window size: `WINDOW_HEIGHT`, and `AXE_WIDTH = WIDTHS[2]`.
  - Name the contrast rule: `LARGE_TEXT_PX = 24`, `LARGE_BOLD_PX = 18.66`, `BOLD_WEIGHT = 700`, `TEXT_RATIO = 4.5`, `LARGE_TEXT_RATIO = 3`.
  - Name the tag lengths: `const SCRIPT_TAG = '<script'`, and use `SCRIPT_TAG.length`.
  - Build the error text from `MAX_REPAIR_ROUNDS`.
  - Give each constant a one-line doc in the `look.ts` style.
- **Goal preservation**: Same values.
- **Verification**: `npm run check`.
- **Confidence**: High
- **Trade-offs**: About 15 new constant names.

### Finding
- **ID**: CLR-007
- **Title**: Hue logic is duplicated between core and the Studio, and hue sliders are recognized by the letters "hue" in their key
- **Location**: `/home/user/Frontend/packages/core/src/engine.ts:413`; `/home/user/Frontend/apps/studio/src/App.tsx:54-55`, `:62`, `:86`, `:103-104`
- **Severity**: Medium
- **Category**: clarity
- **Issue**:
  - The `HUE_NAMES` table is copied exactly in core (`engine.ts:413`) and in the Studio (`App.tsx:54`). If someone edits only one copy, slider text and generated Option names would give the same hue different color words.
  - The wrap-around hue distance (350° and 10° are 20° apart) is written inline in three ways in `App.tsx`: twice inside one expression on line 55, then on lines 86 and 104.
  - Whether a slider is a hue is decided by `String(key).toLowerCase().includes('hue')` in three places, so any future key that contains "hue" would be treated as a position on the color wheel.
- **Evidence**:
  - `App.tsx:55`: `HUE_NAMES.reduce((best, entry) => (Math.min(Math.abs(hue - entry[0]), 360 - Math.abs(hue - entry[0])) < Math.min(Math.abs(hue - best[0]), 360 - Math.abs(hue - best[0])) ? entry : best))[1]`
- **Proposed Revision**:
  - Export `hueName(hue)` and `hueGap(a, b)` from `packages/core`. They are pure functions, so hard rule 4 still holds.
  - Delete the Studio's copy.
  - Add an explicit `wheel?: true` to `Tunable` in the Catalog, or at least add one `isHueKey(key)` helper.
- **Goal preservation**: Same words and the same nearest-Option choice.
- **Verification**: The unit tests for `valueLabel` and `sliderValue`; the Studio's browser tests on hue sliders.
- **Confidence**: High
- **Trade-offs**: One new core export.

### Finding
- **ID**: CLR-008
- **Title**: An orphaned doc comment documents the wrong constant
- **Location**: `/home/user/Frontend/apps/studio/src/App.tsx:57-61`
- **Severity**: Low
- **Category**: clarity
- **Issue**: Two doc comments are stacked. The first ("The value of one slider, in words a person can picture.") belongs to `sliderValue` at line 61, but it sits on `WHEEL`. Editor hovers show the wrong text, and `sliderValue` has no documentation.
- **Proposed Revision**: Move line 57 to just above line 61.
- **Goal preservation**: No behavior change.
- **Verification**: Lint.
- **Confidence**: High
- **Trade-offs**: None.

### Finding
- **ID**: CLR-009
- **Title**: The retired name "refraction" lives on in saved data, wire formats and code identifiers, with no note saying it is deliberate
- **Location**:
  - Storage keys: `/home/user/Frontend/apps/studio/src/platform.ts:35-46`, `:422`, `:590`
  - Shared between core and the Fitter: `/home/user/Frontend/packages/core/src/vision.ts:68`, `:146`; `/home/user/Frontend/packages/core/src/templates/smallBusiness.ts:584`; `/home/user/Frontend/plugin/fit/src/vision.ts:35`, `:40`
  - Own-Directions file kind: `/home/user/Frontend/packages/core/src/ownDirections.ts:37`
  - Page globals and world names: `/home/user/Frontend/plugin/fit/src/fit.ts:85`, `:95`, `:104`, `:290`; `/home/user/Frontend/plugin/fit/src/look.ts:195`
  - Package scope `@refraction/core` in five Studio files
- **Severity**: Low
- **Category**: clarity
- **Issue**:
  - Decision D75 renamed the project to "Frontend Focus", but nothing at these definitions says the old name is kept on purpose. A well-meant rename of the storage keys would orphan every saved project and kept copy. Renaming the fingerprint key or meta name would make every existing Vision fail the Fitter's fingerprint check.
  - The fingerprint key `refraction.fingerprint` and the `refraction-fingerprint` meta name form a contract between core (which writes them) and the plugin (which reads them). Each side writes them as a separate literal, with no reference to the other side.
- **Proposed Revision**:
  - **Keep** every stored or exported string.
  - Add a one-line comment at each definition: "Keeps the project's earlier name (Refraction, before D75); changing it loses saved work / breaks existing Visions."
  - In `plugin/fit/src/vision.ts`, name `FINGERPRINT_JSON_KEY` and `FINGERPRINT_META` as constants that cross-reference `core/vision.ts`.
  - Page globals and world names can be renamed freely, but this is churn. Renaming the package scope affects the stack, so it needs the owner's approval under hard rule 2.
- **Goal preservation**: No string changes, so the "never loses work" guarantee is protected.
- **Verification**: The existing round-trip test from export to Fit.
- **Confidence**: High
- **Trade-offs**: Comments only.

### Finding
- **ID**: CLR-010
- **Title**: The Floor records are one-line JSON, in a different style from the rest of the Catalog
- **Location**: `/home/user/Frontend/packages/core/src/catalog/floors.ts:55` onward (56 lines over 600 characters)
- **Severity**: Low
- **Category**: clarity
- **Issue**:
  - Each Floor record is one double-quoted JSON line of up to about 1,000 characters. Every other Catalog file uses formatted TypeScript objects.
  - Changing one word of `text` or `reviewed` rewrites the whole line, so diffs are hard to review. Auditing review dates and sources, which hard rule 5 requires, means scrolling sideways.
  - The A6 `program` text says "to my knowledge", a first-person aside left in Catalog data.
- **Proposed Revision**:
  - In one formatting-only commit, format the records as multi-line TypeScript objects with one field per line.
  - Alternatively, if the records are generated from `docs/research/12a-d`, say so in the header and keep the generator.
- **Goal preservation**: The values are identical, so the deterministic export is unaffected.
- **Verification**: Export the sample project before and after and compare the bytes.
- **Confidence**: Medium (the one-line form may be deliberate for pasting from research)
- **Trade-offs**: One large diff, once.

### Finding
- **ID**: CLR-011
- **Title**: Finding tags in comments use about nine formats, and some tags stand in for the reason
- **Location**: 86 citations across 22 files, mostly `/home/user/Frontend/plugin/fit/src/collect.ts` (19), `/home/user/Frontend/apps/studio/src/store.ts` (16) and `/home/user/Frontend/plugin/fit/src/fit.ts` (10 or more); the long comment at `/home/user/Frontend/plugin/fit/src/fit.ts:711-731`
- **Severity**: Low
- **Category**: clarity
- **Issue**:
  - Most of these comments state the current behavior first and the finding second, which is good. Do not strip them wholesale.
  - The citation formats vary widely: "campaign 4, finding F-11"; "audit round of 2026-11-22, finding F-97"; "attack before delivery, finding RC-01"; "RC-05 remainder"; "PR31-01"; "review of pull request 31"; "automatic reviewer of pull request 16, finding 2"; "second re-audit"; "code review of 2026-11-13, finding 'screen 3'". A reader cannot look most of them up.
  - In a few places the tag replaces the reason:
    - `fit.ts:308` "(PR31-01)"
    - `collect.ts:236` "(RC-05 remainder)"
    - `fit.ts:482` "(Ember Noir / Evening Formal false alarms)"
  - The comment on `DISARM_FOR_AXE` (`fit.ts:711-731`) mixes history ("Leaving JavaScript off made every receipt say...", "Finding PR31-05: a text filter that required a space...") with what the code does now. It is 20 lines long and hard to check against the code.
- **Proposed Revision**:
  - Use one citation format: `(finding <ID>, redteam/FINDINGS.md)`.
  - Where a tag stands alone, add the half-sentence reason.
  - Rewrite the `DISARM_FOR_AXE` comment in the present tense, as a short list of what it removes and what it does not reach, and leave the history in FINDINGS.md.
  - Do not change other comments.
- **Goal preservation**: Comments only.
- **Verification**: Lint.
- **Confidence**: Medium
- **Trade-offs**: This becomes churn if applied to all 86 citations. Limit it to the stand-alone tags and the `DISARM_FOR_AXE` block.

---

**What I chose not to report:**
- The plugin's own `color.ts` repeats the contrast math. That is a deliberate, documented decision (the Fitter runs where core does not exist).
- `DEVICE_WIDTH` in the Studio duplicates `WIDTHS` in the plugin, across the boundary between the Studio and the Fitter; this is acceptable.
- In `store.ts:1011`, `moreDirections` uses the batch size `6` twice plus the seed prime `7919`. A `DIRECTIONS_PER_BATCH` constant would help, but it is minor.
- The `0x01000193` (the FNV hash prime) in `core/vision.ts:63` is minor.
- `StepsView` (`App.tsx:606-895`, about 290 lines) and `SummaryView` (`App.tsx:1323-1570`, about 250 lines) are long, but I did not read them closely enough to propose a split.
