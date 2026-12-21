---
title: "Frontend Focus: UI and UX Reference, Version 2"
date: 2026-12-07
---

# Frontend Focus: UI and UX Reference, Version 2

**Status.** Version 2 of the volume "The Complete Frontend UI/UX Reference & North Star Manual", which Kimi (an AI model) wrote at the owner's request (version 1: 260 pages, about 96,000 words). Written on 2026-12-07 under decision D92. Six research helpers read version 1 page by page and checked its claims against primary sources; the builder re-checked the most consequential findings itself (on w3.org and by computation) and wrote this text. Nobody else has reviewed it. Review it again by 2027-12-07.

**What this volume is.** A reference for one tool: Frontend Focus (the Studio and the Fitter). It explains the design knowledge behind the tool, the process from the first click to an accepted page, and what a program can check and what a person must still check.

**What this volume is not.** It is not a standard, not legal advice, and not a statement that any page meets a standard (hard rule 8). It changes no Catalog record and no screen of the Studio (decision D92): where it proposes a change, it names the proposal and leaves the decision to the owner (chapter 13).

**How to read it.** Chapters 1 and 2 tell you what the tool is and how to use it. Chapters 3 to 10 explain the knowledge behind it. Chapter 11 says how this repository keeps its quality. Chapter 12 covers the owner's two supplied schedules. Chapter 13 lists the open questions. Appendix A lists every error of version 1 with its correction; Appendix B lists what was cut and why.

---

## 0. How this volume states what it knows

### 0.1 Grades

Every claim that rests on research carries the grade of the knowledge-base record behind it. The grades are those of `docs/knowledge`:

| Grade | Meaning | Example |
|---|---|---|
| A | A published standard or specification states it | WCAG 2.2, WAI-ARIA 1.2, the CSS specifications |
| A- | Peer-reviewed research supports it | A controlled experiment in a journal |
| B | A large practitioner study, or guidance from a standards body that is not normative | The W3C note on cognitive accessibility |
| C | A vendor or a single practitioner states it | A tool maker's README |
| D | Folklore: repeated widely, with no evidence found | "Users judge a page in 50 ms, so they leave in 50 ms" |

### 0.2 How a source was seen

A grade says how strong a source is. A second label says how the source was read, because a strong source seen only through a search engine's summary is weaker evidence than the same source read in full (hard rule 13):

- **read in full**: the page was opened and read;
- **search summary only**: only a search engine's summary was seen;
- **not opened**: the source is cited but nobody opened it in this review.

Every record named below as `record-id` lives in `docs/knowledge/*.json` with its sources, its grade, and how each source was seen. The 14 records added by this review are in `docs/knowledge/kb-reference-review.json`.

### 0.3 Words that this volume never uses about output

Hard rule 8: never "accessible", "WCAG compliant", "ADA compliant", "production-ready", or "human-indistinguishable" as a claim about a page. Say what was checked and what a person must still check. Version 1 broke this rule in its worked examples ("Responsive + keyboard pass", "Restore drill verified") and in the Anvil schedule ("Conformance Dossiers", "compliant North-Star implementations").

---

## 1. What Frontend Focus is

Frontend Focus is a personal tool for its owner. The governing metaphor is the eye exam and the fitting: the **Studio** is the eye exam, where the owner compares Options one Step at a time and the Studio writes down the **Vision** (in the eye-exam picture, the prescription; "Prescription" is no longer a name for it, decision D75); the **Fitter** is the fitting, where Claude builds a page from the Vision, measures it, and repairs it.

The numbers below were read from the code on 2026-12-07, except the count of Steps, which was read again on 2026-12-20 after the Step “Keyboard outline” (decision D119). The PDF copy of this reference (`ui-ux-reference-v2.pdf`) was not made again and still counts 23 Steps.

| Part | What it is | Count |
|---|---|---|
| Direction | A complete starting look, picked before the Steps | 38, in four groups, most in several Skins |
| Skin | Pre-built colors for a Direction; changes colors only | 12 |
| Step | One screen that asks for one design decision | 24: 6 for layout (shown in gray), 18 for look and feel |
| Overlay | A small helper the owner switches on or off | 6: Tooltip; "Are you sure?" question; Notice after an action; Error message beside a field; Loading placeholder; Main button that stays in view on a phone |
| Research rule | A check the Studio measures on the open design and shows as "Holds" or "Does not hold" | 5 |
| Craft rule | An invisible-detail rule written into every Vision | 12 |
| Floor | A requirement written into the Vision | 5 Floors, 57 requirements |
| Vision | The export bundle | 7 files: `VISION.md`, `DESIGN.md`, `tokens.json`, `tokens.css`, `theme.css`, `mockup.html`, `FONTS.md` |
| Fit check | The Fitter's measurement of a build | 3 window widths (375, 768, 1280 px); 3 repair rounds at most; checks a part of 38 of the 56 Floor requirements |
| Taste ledger | The record of Decisions across past projects | Planned (milestone M12); not started |

The five Floors are: use by people with disabilities (20 requirements, A1 to A20), the page's security (11, S1 to S11), the host's settings (5, H1 to H5), search (10, Q), and speed (10, P). Four Floors always apply. The owner chooses per project whether the Floor for people with disabilities applies, with the setting "Use by people with disabilities": Off, Warn me, or Fix for me (decision D13). A new project starts at "Fix for me" (decision D96). The requirements A1 to A20 are written only under "Fix for me".

**One truth from choice to build.** The Studio and the Vision use one renderer for the Mockup (`renderSmallBusiness`) and one list of measured color pairs (`PAIRS` in `packages/core/src/tokens.ts`, with what the check leaves out in `NOT_CHECKED`). A color pair that the Studio calls passing therefore passes in the Vision, and the guarantees reference tests it (`docs/reference/guarantees.md`, 40.02 and 40.05). What can go wrong: a later change that gives the Studio a pair list of its own. Those two guarantees exist to catch that.

**What Frontend Focus is not.** It is not `focus-studio`, `focus-north-star`, "Craftline", or "Anvil"; version 1 described all four under similar names (Appendix B). It has no accounts, payments, analytics, or marketing features, and it never will (`CLAUDE.md`).

---

## 2. The process, from the Brief to an accepted page

One list for one project. Each item says what you do, why, and what can go wrong. **Stop** marks a point where you do not go on until the problem is resolved.

### 2.1 Before the Studio (about 5 minutes)

1. **Write the Brief** on the screen "Your content": what is offered, for whom, the one thing a visitor should do on the page, and the page's real texts. *Why:* the Mockup and the Vision use your words, not placeholder text. *What can go wrong:* placeholder text hides the layout problems that real texts cause (long names, long headings).
2. **Pick the Template** that matches the page. Today only the small-business website is built; the others follow the milestone order.
3. **Decide whether the Floor for people with disabilities applies** (the setting "Use by people with disabilities"). *Why:* the setting decides which requirements `VISION.md` carries and what the Fit check measures. *What can go wrong:* "Off" leaves contrast and twenty other requirements out of the Vision; nothing later puts them back except a new export.

### 2.2 In the Studio (the eye exam)

4. **Pick a Direction** and, if offered, a Skin. A Skin changes colors only.
5. **Walk the Steps in order**: layout first (in gray), then look and feel. On each Step, compare the Options, pick one, and write a reason when you have one, or choose "decide later". *Why:* one variable per Step keeps each Decision clean. *What can go wrong:* without reasons, the Taste ledger will be thin; and the Studio never changes a Decision silently, so an unexpected change is a fault to report.
6. **Switch Overlays on or off**, and look at each one drawn open in your design.
7. **Read the Summary**: every Decision, the contrast notes, the research rules, and the list of what no program checked. **Stop** if a research rule does not hold and you do not accept the reason.
8. **Read the status line before you leave.** It must say "Saved in this browser, on this computer", or "Saved on this page" on the private page. **Stop** if it says "Cannot save here" or "Not saving": follow the notice and download the project file (chapter 6).

### 2.3 Hand-over (in the eye-exam picture, the prescription becomes the Vision)

9. **Export the Vision**: seven files, singly or as one archive. Unpack the archive into one folder. Check that no browser renamed a file (for example `tokens (1).css`); the Fitter refuses files that do not belong together.
10. **Get the font files** that `FONTS.md` names, if you want the look (`fit-look`) to draw your typefaces.

### 2.4 In Claude Code (the fitting)

11. **Load the Fitter** with `claude --plugin-dir <plugin folder>`. You need Node 22.18 or newer and a Chromium browser (set `PW_CHROMIUM` if the program cannot find one). Nobody has yet run the four commands in a Claude Code session; the commands are tested only through their programs.
12. **Build**: `fit-build <Vision folder> <output file>`. Claude builds one page and writes down what it judged by eye.
13. **Check**: `fit-check <build.html> <Vision folder> <result folder>`, then open `RECEIPT.md`.
    - Status 0: no deviation in the measures that count. Go to step 15.
    - Status 1 with deviation lines: go to step 14.
    - Status 1 with "not measured" and no deviation line: do not repair. Take the unreadable part out, or judge it by eye and accept it.
    - Status 1 with no Floor requirement checked: the Vision comes from an older Studio. Export it again (step 9).
    - Status 2: the Fit check refused. Read its one line (a file is missing, an archive was given in place of a folder, the files do not belong together, no browser started, or the repair budget is spent).
14. **Repair**: `fit-repair`. Claude repairs the smallest thing for each deviation and checks again. **Stop after round 3**: the Fit check refuses a fourth. Then decide: accept the listed deviations, repair by hand, or change the design in the Studio and export again.
15. **Look**: `fit-look`, and compare the pictures with the Mockup at 375, 768 and 1280 px. *Why:* the Fit check reads style values and never sees the page. The look is advice and changes no status.

### 2.5 What still needs a person

16. **Read "Still needs a person"** in the receipt. Then do three passes by hand (from the owner's audit rubric, chapter 12): a cold walk-through as a first-time visitor; a keyboard-only pass (Tab, Shift+Tab, Enter, Space, Esc); and a hostile pass (long texts, emoji, right-to-left text, 320 px width, 200% zoom, reduced motion). Record each problem with a severity from S1 (cosmetic) to S4 (a task cannot be completed). **Stop** on any S4: repair, then check again.
17. **Write down what was checked and what was not.** Never call the page "accessible" or "compliant".

### 2.6 After the project

18. **Keep the project file and the receipt.** When the Taste ledger exists (M12), the Decisions join it.
19. **Turn every problem that a person found and a program missed into a candidate**: a Floor requirement, a craft rule, or a test. Each becomes a Catalog record with a source and a grade (hard rule 5) only after the owner approves it.

### 2.7 The decision guide on one page

Version 1 offered a 33-node "choose your adventure" with dangling links and unreachable outcomes (Appendix A). This replaces it.

| Question | Answer |
|---|---|
| Which Template? | The one that matches the Brief's main job |
| Which Direction? | The one whose structure fits; colors can change later with a Skin |
| Does the Floor for people with disabilities apply? | Your choice per project (decision D13) |
| A research rule does not hold | Change the Option, or keep it and write the reason |
| Fit check status | 0 → look; 1 with deviations → repair; 1 "not measured" → remove or judge; 1 with no Floor checked → export again; 2 → read the one line |
| Round 3 is spent and the page still deviates | Accept, repair by hand, or go back to the Studio |
| A person finds an S4 problem | Stop, repair, check again |

### 2.8 Decisions that are hard to undo

Some choices are cheap to change later (a color, a radius: change the Decision and export again). Others cost a rebuild: the Template, the structure of the page, the typeface family once real content is laid out, and the Floor setting once a page is built. Make the cheap ones quickly and the costly ones slowly. Version 1 offered a timeline of such decisions that assumed analytics and a team; this volume keeps only the distinction.

---

## 3. How the browser draws a page, and how the Vision describes a design

### 3.1 The pipeline

A browser turns HTML and CSS into pixels in five stages: it **parses** the HTML into a tree of elements; computes the **style** of every element from the CSS; works out the **layout** (the size and position of every box); **paints** the boxes into layers; and **composites** the layers into the picture on screen.

Why this matters here: a change to `width`, `top` or `left` forces layout and paint again, while a change to `transform` or `opacity` can often be done in the compositing stage alone. That is why speed requirement **P13** asks that animations use only `transform` and `opacity`. "Often" is the honest word: whether a given animation stays in the compositor depends on the browser and the page, so it must still be measured. Version 1 called this both a rule and a myth in different chapters without connecting the two; both are partly true.

### 3.2 The cascade

When several rules set the same property on one element, the cascade picks one: by origin and importance, then by cascade layer (`@layer`), then by specificity, then by order of appearance. Cascade layers let a design system put its defaults in a low layer so that page rules win without specificity battles.

### 3.3 The box model

Every element is a box: content, padding, border, margin. With `box-sizing: content-box` (the default), `width` sets the content only, and padding and border add to it. With `box-sizing: border-box`, `width` includes padding and border. Most design systems set `border-box` on every element so that stated sizes mean what they say. (The owner's audit rubric writes "border-sizing"; the property is `box-sizing`.)

### 3.4 Tokens

A **design token** is a named design value: a color, a size, a duration. Tokens come in two layers: raw values (`blue-600: #2563eb`) and names by meaning (`color-action: {blue-600}`). Code uses the names by meaning, so a change of brand changes one mapping, not every page.

The Vision carries the tokens twice:

- `tokens.json` follows the format of the W3C Design Tokens Community Group. That format reached its first stable version, **2025.10**, on 28 October 2025 (`design-tokens-format-2025-10`, grade C). It is a community group's report, not a W3C Standard. Decision D60 still calls it "a draft"; that wording is now out of date (chapter 13).
- `tokens.css` mirrors the same values as CSS custom properties, and `theme.css` maps them onto a shadcn theme.

Two facts that version 1 got wrong:

1. **A dimension token is an object, not a string.** The format requires `"$value": { "value": 16, "unit": "px" }`, not `"$value": "16px"`. The Vision already writes the object form (`packages/core/src/vision.ts`).
2. **A custom property cannot set a breakpoint.** `var()` works only inside property values; it cannot appear in a media-query condition. `@media (min-width: var(--bp-md))` is dropped by the browser (`custom-properties-not-in-media-queries`, grade A). Breakpoints must be written into each media query, or generated by a build step.

A Skin re-points color tokens and nothing else. Scales (type sizes, spacing) follow conventions, not evidence: no study shows that one ratio beats another (`modular-type-scale`).

---

## 4. Component contracts

A **contract** here means what a component must do in every state, written so that a builder can follow it and a person can check it. The Mockup shows the components still (it holds no script, hard rule 6); a built page must make them work.

### 4.1 The button

**Element.** Use `<button type="button">` for an action and `<button type="submit">` for sending a form. Use `<a href>` for going somewhere. Never a `div` with a click handler (Floor A8).

**Size.** At least 24 by 24 CSS pixels, or enough space around a smaller target that a 24 px circle on it touches no other target (WCAG 2.2, 2.5.8 Target Size (Minimum), Level AA; Floor A9). About 44 px is a comfort target, not the minimum (`touch-target-size`). Platform guidance differs by platform: Android asks for at least **48 dp**; Apple's iOS controls default to 44 by 44 points with a minimum of 28 by 28 (version 1 said "44 px" for both).

**Shape.** For a pill, use a length radius such as `9999px`. `border-radius: 50%` on a wide button draws an ellipse, because percentages refer to the width for the horizontal radius and to the height for the vertical radius (`percentage-radius-makes-ellipse`, grade A). `50%` is right for circles on square boxes.

**One primary.** One primary button per view; other actions are secondary or text buttons. The Step "What stands out first" decides which part of the first screen leads; no research rule measures the number of primary buttons.

**The state matrix.** Every button has these states, and the builder must draw each:

| State | What it shows | What can go wrong |
|---|---|---|
| Default | The label and the button's fill | Label contrast below 4.5:1 (Floor A1) |
| Hover | A visible change that does not rely on color alone | Hover colors are not measured by the Studio (`NOT_CHECKED`) |
| Focus | A visible focus indicator drawn with `outline` (Floor A7) | A `box-shadow` ring with `outline: none` vanishes in forced-colors mode (`focus-ring-survives-forced-colors`, grade A) |
| Active (pressed) | A brief change | Not measured |
| Disabled | A dimmed look plus a reason in text | See below |
| Loading | The same size; a progress text announced in a separate status region | The button shrinks when "Save changes" becomes "Saving…"; give it a fixed width |

**The disabled state, corrected.** Version 1 paired `pointer-events: none` with `cursor: not-allowed`; the two contradict each other (with `pointer-events: none` the element is not the target of the pointer, so its cursor never shows), and `pointer-events: none` does not stop keyboard activation. The correct contract (`aria-disabled-needs-a-guard`, grade A):

- If the control need not stay discoverable: the native `disabled` attribute on a native `<button>`. It blocks activation and removes the control from the tab order.
- If it must stay discoverable (so a keyboard or screen-reader user can learn why it is unavailable): `aria-disabled="true"` and a guard in the handler that ignores click, Enter and Space while the state is set. `aria-disabled` alone blocks nothing.
- Either way, say in text why the control is unavailable. Inactive controls are exempt from the contrast criteria 1.4.3 and 1.4.11, so a dim control alone may be unreadable.

**The focus indicator.** `:focus-visible` lets the browser decide when to show focus. Browsers use heuristics: a keyboard user always sees it, and a text field shows it even after a click. Version 1 said it never shows after a mouse click; that is not so for text fields.

### 4.2 Form controls

- **Labels.** Every field has a visible label tied to it in the markup (Floor A3). A placeholder is not a label.
- **Placeholder contrast.** WCAG 1.4.3 applies to placeholder text, so placeholder text must reach 4.5:1. Version 1 said placeholders "fail contrast rules"; they fail only when they are too faint, which is common but not inevitable.
- **Types and autofill.** Use the right `type` (`email`, `tel`) and a valid `autocomplete` token for the visitor's own details (Floors A20 and S10), and a length limit on text fields (S11).
- **Validation timing.** Show an error after the visitor leaves the field or submits, not on every key press; put the message beside the field (the Overlay "Error message beside a field"). Word it to say what happened and how to fix it (`error-message-wording-evidence`).
- **Choosing from a list.** Prefer the native `<select>`. A custom listbox follows the ARIA Authoring Practices: arrow keys, Home and End, type-ahead, and `aria-activedescendant` or roving focus. A listbox does **not** trap focus; focus trapping belongs to the modal dialog (version 1 confused the two).
- **Codes and passwords.** Never block paste into a password or a one-time code split across several fields; that fails WCAG 3.3.8 Accessible Authentication (Minimum) (W3C failure technique F109).

### 4.3 The Overlays, mapped to patterns

| Overlay | Pattern | Contract |
|---|---|---|
| Tooltip | ARIA Authoring Practices tooltip pattern (marked by the W3C as work in progress) | Content on hover or focus that can be dismissed, can be hovered, and stays until dismissed (WCAG 1.4.13); never the only place for information a visitor needs |
| "Are you sure?" question | Native `<dialog>` opened with `showModal()` (`native-modal-dialog`, grade B) | The browser makes the rest of the page inert, moves focus in, and closes on Escape. Set initial focus on the least destructive choice; return focus to the opener. Ask only before an action that cannot be undone; for everything else, act and offer Undo (`alert-fatigue-override`, `undo-and-forgiveness`) |
| Notice after an action | A live region (`status-messages-announced`, grade A) | The text sits in an element with `role="status"` (routine) or `role="alert"` (urgent) that exists before the text changes (WCAG 4.1.3 Status Messages, AA). No fixed short auto-dismiss: let the visitor dismiss it |
| Error message beside a field | Inline error | Tied to the field (for example with `aria-describedby`); says what happened and how to fix it; not by color alone (Floor A16) |
| Loading placeholder | Placeholder shapes | Same layout as the content to come, so nothing jumps when it arrives (speed Floor P2); progress announced in a status region, not with `aria-busy` on a button |
| Main button that stays in view on a phone | A sticky call to action | It never covers the focused element entirely (WCAG 2.4.11 Focus Not Obscured (Minimum), AA; Floor A18) |

### 4.4 Navigation, data, and layout

- **Site navigation** is a `<nav>` with a list of links. Do not use `role="menu"`: that role is for application menus and changes how screen readers and keys behave.
- **Breadcrumbs** follow the APG example: a `<nav>` with a label, an ordered list, `aria-current="page"` on the last link, and separators drawn by CSS. (`aria-hidden` cannot be put on a CSS pseudo-element; version 1 said to.)
- **Tables of numbers** use `font-variant-numeric: tabular-nums` so that digits line up.
- **Layout** uses flex for one direction and grid for two. Container queries need `container-type` on the container.
- **Fluid type with `clamp()`** can stop text from growing when the visitor zooms. Check 200% zoom (Floor A13) whenever a size uses `clamp()` with a viewport unit.

### 4.5 Two worked examples, corrected

**Example A (version 1's model page).** Version 1 set white text on the teal `#2aa198` and called the page a model. White on `#2aa198` measures **3.16:1**, below its own 4.5:1 rule; and its text token `#f3f6fb` on its surface `#f7fafc` measures **1.03:1**. Two corrections that pass: dark text `#0b1020` on the same teal measures **6.00:1**; or darken the teal to `#1f7a73`, on which white measures **5.13:1**. (All four figures computed with the WCAG 2 formula.) The lesson: on a light mid-tone fill, test dark text before you darken the fill (`wcag-contrast-formula-anatomy`).

**Example B (version 1's contrast failure; its numbers hold).** White on the light red `#f87171` measures **2.77:1**; `#0b1020` on the same red measures **6.84:1**. Hover and pressed variants need the same test; the Studio does not measure them (`NOT_CHECKED`), so a person must.

---

## 5. The Floors: what they ask, what the Fit check measures, what a person must still check

A Floor requirement tells the builder what to build in exact terms, and tells a person what to check. The Fit check measures **a part** of 38 of the 56 requirements (for example, for A2 it checks that every image has an `alt` attribute, not that the words fit the picture). Each requirement's own "person" text lists what no program checks; the list lives in `packages/core/src/catalog/floors.ts`.

The WCAG 2.2 numbers that version 1 got wrong, and their correct form (all re-read on w3.org on 2026-12-07):

| Topic | Correct criterion and level | Version 1's error |
|---|---|---|
| Animation from interactions | 2.3.3, **Level AAA**. Guideline 2.3 has only 2.3.1, 2.3.2 and 2.3.3 | Cited a "2.3.4" that does not exist |
| Focus not hidden by sticky content | 2.4.11 Focus Not Obscured (Minimum), **AA**: the focused item is not *entirely* hidden. 2.4.12 (Enhanced), **AAA**: no part hidden | Stated the AAA rule as the AA floor |
| Target size | 2.5.8 Target Size (Minimum), **AA**: 24 by 24 CSS px, with five exceptions | Treated 44 px as the standard |
| Status messages | 4.1.3 Status Messages, **AA** | (correct) |
| Pause, stop, hide | 2.2.2, Level A: for motion that starts automatically, lasts more than five seconds, and runs beside other content | (correct) |
| Consistent help | 3.2.6, Level A: help in the same **order** relative to other content | Wrote "same location" |
| Text spacing | 1.4.12: content survives the spacing overrides; it is not required to use them by default | (correct) |

**Two cautions.**

1. **An automated scan assists; it does not decide.** The W3C says evaluation tools "can not determine accessibility, they can only assist in doing so"; the maker of axe-core says the engine finds "on average 57% of WCAG issues" (a vendor's figure, grade C). That is why the receipt lists axe-core findings as information only, and why they never change the status (decision D91; `automated-checks-assist-only`).
2. **Law is outside this volume.** Version 1 mixed legal claims into its design advice; several are out of date (Appendix A). For the legal background, see the record `accessibility-baseline-law-and-reality`, which is not legal advice.

---

## 6. Saving: your work is safe

### 6.1 The rule

An unfinished or failed action never replaces saved work (`docs/reference/guarantees.md`, 10.02 and 10.05). The Studio never says "Saved" before it is true.

### 6.2 The five situations of a tab

Opening, Saved, Change pending, Save failed, Not saving. Each has one status text; `docs/reference/saving-table.md` lists every event in every situation and the test that checks it. This volume does not copy that table, so that the two cannot drift apart.

### 6.3 The layers of recovery

| Layer | Protects against | Is not |
|---|---|---|
| Undo | A change you regret, in this tab | A copy that survives closing the tab |
| The browser copy | Closing the tab or the browser | A backup: the browser may delete it (6.4) |
| Kept copies | A save that would replace a copy the Studio could not read or keep | A history of every version |
| The page database on the private page | Losing the browser copy, when you work on the private page | Available outside the private page |
| The project file you download | Everything above, including a cleared browser | Automatic: you must download it |

### 6.4 What the browser can do to stored work

Browser storage is best-effort by default (`browser-storage-can-be-cleared`, grade B). When the disk runs short, Chromium and Firefox delete whole sites' data, least recently used first. Safari with tracking prevention deletes script-written data of a site that the person has not used in seven days of browser use. A page can ask for persistent storage with `navigator.storage.persist()`; Chromium decides silently, Firefox asks the person. `localStorage` holds strings only, blocks the page while it reads or writes, and holds about 5 MiB per site (`localstorage-is-small-and-blocking`, grade B); the repository's own measurement filled it at about 5.2 million characters.

Why the Studio has no server, no merge library, and no database recovery (all of which version 1 prescribed): it serves one owner and saves in the browser. The principle ("never say Saved before it is true") applies; the mechanisms do not.

### 6.5 What no test covers

Other browsers than Chromium; a crash in the last 0.3 seconds before a save; the real private page. The saving table says so in its own words.

---

## 7. The fitting: bounded repair and an honest receipt

### 7.1 What the Fit check measures

At three window widths (375, 768, 1280 px), the Fit check compares colors, typefaces, corner radii, contrast, the three required texts (business name, headline, primary action), the width, and requests to other sites with the Vision, and checks a part of 38 Floor requirements. It ends with status 0, 1 or 2 (chapter 2, step 13).

**Status 0 means "no deviation in what was measured", not "good".** A page can copy the Mockup's values and still fail a person: a confusing order, a misleading text, an ugly crop. The receipt therefore keeps three columns apart: **measured**, **judged by the model**, and **still needs a person** (the Honest receipt).

### 7.2 Three rounds, then a person decides

A repair has a budget of three rounds. Claude counts the rounds and passes the number to the Fit check; the Fit check writes it into the receipt and refuses a fourth. A bound stops an endless loop in which each repair causes a new deviation. At the limit, the owner decides: accept, repair by hand, or change the design.

### 7.3 Safety of the measurement

By default no script of the page runs during the measurement. When axe-core runs, the browser enforces a Content-Security-Policy that forbids every page script, frame, worker, plug-in, base address and form target, and WebSockets are closed; axe-core runs in an isolated world of the page's main frame (findings PR31-05 and PR31-06, repaired on 2026-12-04). The receipt names each Vision file it read by a checksum, so that a change shows.

### 7.4 Open questions

See chapter 13: keep a copy of the page before each repair round; stop repairing a deviation that survived two rounds unchanged.

---

## 8. Where people look, and what that asks of a page

1. **Eyes jump; goals steer.** The eye moves in quick jumps (saccades) between brief stops (fixations), and sees sharply only in a small central area (the fovea). What a person is looking for steers attention more than what is loud (`goals-beat-salience`); movement captures attention whether wanted or not (`motion-captures-attention`). Heat maps show where eyes stopped, not why (`heat-map-limits`).
2. **Scanning patterns are symptoms.** The F-shaped pattern appears when a page gives readers nothing better to hold on to; clear headings and front-loaded words produce the "layer-cake" pattern instead (`scanning-patterns-by-design`, `f-pattern-is-a-symptom`, `front-load-headings-fold`). The Z-pattern is a layout convention, not a research finding.
3. **Banner blindness.** People skip what looks like an advertisement, even when it holds what they need. Benway and Lane named the effect in 1998; Nielsen Norman Group studied it again in 2007 and 2018 (`banner-blindness`; version 1 dated a replication to 1997, before the effect was named). Never style a must-see message like an advertisement.
4. **The first glance is a rating, not a decision.** People form a stable appeal rating of a screenshot within about 50 ms (Lindgaard and others, 2006); ratings after 50 ms and 500 ms were highly correlated (search summary only; the paper reports correlations, not the "R² ≈ 0.94" that version 1 gave). Tuch and others (2012, a Google study) found effects of complexity and typicality at 17 to 50 ms; version 1 counted that one study twice. Low visual complexity and a typical layout win the first glance (`low-complexity-high-prototypicality`). None of this shows that visitors leave or buy in 50 ms (`folklore-50ms-rule`, grade D for that claim).
5. **Design look and credibility.** In the Stanford study of 2,684 people (Fogg and others: a 2002 report and a 2003 conference paper), 46.1% of the **comments** mentioned the design look; version 1 turned that into "46.1% of consumers" (`design-look-top-credibility-cue`).
6. **Alerts and confirmations.** When most alerts need no action, people learn to dismiss them all. In hospitals, one study counted 2,558,760 monitor alarms in five intensive care units in 31 days (Drew and others, 2014, PLoS ONE), and a review found doctors overrode 49 to 96 percent of drug-safety alerts (`alert-fatigue-override`, grade A-, search summaries only; the transfer to web pages is an inference). For a page: one severity class per notice; ask "Are you sure?" only before what cannot be undone; a movement that starts by itself stops within five seconds or can be paused (WCAG 2.2.2) and respects reduced motion (`reduced-motion`).
7. **Five laws in five lines.** Bigger and nearer targets are faster to hit (`fitts-and-steering`). More choices take longer to choose from, but only for unfamiliar, equally likely options (`hick-hyman-limits`). Working memory is small; do not make people remember across screens (`cognitive-load-three-kinds`). People miss changes they are not looking at (`change-blindness`). One element that differs pops out; ten that differ do not (`preattentive-popout`).
8. **What the Fitter measures and what it does not.** It measures the build. It does not watch visitors: Frontend Focus has no analytics, and never will.

---

## 9. Words, and honest persuasion

### 9.1 Clear words are believed

Text that is easy to read is judged more true and more likable (`processing-fluency-liking`). Plain language is therefore a duty, not a style (`plain-language`; decision D38 for the Studio's own texts).

### 9.2 The copy guide for the Vision's texts

- One term per concept, on the page and across pages (`consistency-internal-and-external`).
- Buttons: a verb plus the outcome ("Book a visit", not "Submit") (`button-and-link-wording`).
- Errors: say what happened and how to fix it, without blame (`error-message-wording-evidence`).
- Links: the link text names the destination (Floors A4 and Q11).
- Active voice by default; the passive has its uses (`passive-voice-nuance`).

### 9.3 Honest persuasion

Persuasion is honest when the visitor would still agree once told exactly how it works. Deceptive patterns raise one number and then cost trust (`deceptive-patterns-work-then-backfire`).

| Honest use | Manipulative twin |
|---|---|
| A sensible default, stated in plain words | A pre-selected paid add-on or data-sharing option |
| Real scarcity, with its source | A countdown that restarts |
| Real reviews | Invented testimonials |
| Cancelling as easy as signing up | A maze of "Are you sure?" questions |

Defaults are powerful (`defaults-are-powerful`), and telling people a default is pre-selected does not stop it from working (`disclosed-defaults-still-work`, grade A-, search summaries only). Honesty about a default costs little.

**The six-question review** for the owner's own sites: (1) Would I tell the visitor exactly how this works? (2) Is every default the one that serves the visitor? (3) Is every claim on the page true and from the Brief? (4) Can the visitor undo or leave as easily as they arrived? (5) Is any urgency real? (6) Would the page still work if the visitor read every word?

**Law, dated.** Version 1 presented the US FTC's "click to cancel" rule as in force. A federal appeals court (the Eighth Circuit) vacated it on 8 July 2025, days before it took effect; other rules and state laws on automatic renewal remain (search summaries only; not legal advice). Cialdini's seventh principle, "unity", dates from *Pre-Suasion* (2016), not 2021. Sunstein's book *Sludge* is from 2021.

### 9.4 Why AI-built pages look alike, and what Frontend Focus does about it

| Cause | What Frontend Focus does | Record |
|---|---|---|
| A model returns the most typical answer | 38 Directions, Skins, and a Direction generator widen the start | `llm-output-homogenization` |
| An empty prompt gets the default look, which drifts over time | Each Step records a Decision; the Vision states every value | `ai-ui-default-cluster-drifts` |
| No focal point | The Step "What stands out first" | `bespoke-signals` |
| Placeholder content | The Brief carries the real texts | `real-content-over-stock` |
| Missing states | The Overlays and the component contracts (chapter 4) | — |
| Nobody looks at the result | The Fit check, the look, and the person's passes | — |

---

## 10. Designing for understanding

1. **"Intuitive" means familiar.** People call a design intuitive when it matches what they already know, not when it is minimal (`intuitive-equals-familiar`).
2. **Cognitive demand.** Group information; show one decision at a time; do not ask people to remember what an earlier screen said. Working memory holds about four chunks when grouping and rehearsal are blocked, but that limit must not be used to size menus (`working-memory-four-chunks`, `miller-seven-misreading`).
3. **Motion.** WCAG 2.2.2 (Level A) covers motion that starts automatically; 2.3.1 covers flashing; 2.3.3 (AAA) covers animation from interactions. Technique C39 uses `prefers-reduced-motion`; techniques are examples, not requirements.
4. **Language, numbers, type.** Use common words and short sentences. Dyslexia fonts show no benefit once spacing is matched (`dyslexia-fonts`, `dyslexia-supported-and-myth`); spacing helps some readers, and WCAG 1.4.12 asks that a page survive larger spacing.
5. **Input and sign-in.** Targets of 24 px or more (2.5.8); do not ask twice for what the visitor already entered (3.3.7 Redundant Entry, Level A); never block paste of a password or code (3.3.8, F109).
6. **Predictability and safety.** Controls and content stay in place unless the person moves them; the person controls when content changes; errors blame nobody; every process has a safe way out (`coga-supplemental-objectives`, grade B: the W3C note on cognitive and learning disabilities, which is supplemental guidance and "not required for conformance to WCAG").
7. **Preferences, never diagnoses.** Describe what a person wants ("less motion", "larger targets"), never a condition. The W3C note itself says that people with cognitive and learning disabilities "are less likely to have a formal diagnosis of a disability than individuals with physical and sensory difficulties".
8. **Trauma-informed design** (if used): SAMHSA's 2014 guidance names **six** principles: safety; trustworthiness and transparency; peer support; collaboration and mutuality; empowerment, voice and choice; and cultural, historical and gender issues. Version 1 listed five and dropped peer support (search summaries only).
9. **The Studio itself.** The owner is the Studio's first user. The Studio already applies this chapter: one variable per Step, plain words (D38), Undo and "decide later", honest saving, no streaks or nagging, and a resume point.

Version 1's links into the W3C cognitive-accessibility note: 7 of its 10 deep links point to anchors that do not exist in the note (checked against the note's element ids on 2026-12-07). Use the note's own table of contents.

---

## 11. How this repository keeps quality

The factory words, each with this repository's example:

| Word | Meaning | Here |
|---|---|---|
| Jidoka (stop the line) | A machine stops itself when something goes wrong | The Stop hook refuses to end a turn on a failing check; a red CI run blocks a milestone (hard rule 3) |
| Poka-yoke (mistake-proofing) | A design that makes the mistake impossible | Zod schemas; the boundary rule that keeps React and browser APIs out of `packages/core` (hard rule 4); exact version pins |
| Kaizen (small steady improvement) | Every defect makes the process better | Each red-team finding becomes a named test |
| One piece at a time | Finish one item before starting the next | One feature at a time; one building session at a time (decision D72) |

**The verified build loop as installed here** has three hooks: lint after an edit, protection of listed paths, and the checks at the end of a turn. The protected list is empty by the owner's choice (a cloud session gives the owner no terminal to unlock it). Claude Code enforces the hooks; everything else is an instruction (`docs/knowledge/sources/verified-build-loop-skill.md`). Version 1 credited the loop with a fourth mechanism, a "plan gate", which this copy does not have.

**Hostile input for the red-team reviewers**: long and empty texts, emoji, right-to-left text, markup inside texts, a Vision folder with a renamed or extra file, a page with a frame or a never-ending script, and a page that tries to run a script during the measurement.

**The Vision stands alone**: seven files, one fingerprint, and the same project gives the same files.

**Git mirrors are not history backups.** Version 1 said an independent mirror protects against losing history. `git clone --mirror` sets up the mirror so that every update overwrites its refs, so a force-push or a deleted branch reaches the mirror at its next update. A mirror protects against losing the host, not against losing history, unless dated copies are kept.

---

## 12. The owner's two schedules

Both schedules came from AI conversations and were supplied by the owner inside version 1 (Part VII). They are now in `docs/sources/` as text, reproduced as written, including their errors. They are source files, not knowledge-base records.

### 12.1 The audit rubric (`docs/sources/2026-12-07-audit-rubric.md`)

**What it is.** "Frontend / UI / UX Reference, Corrected Code, and Audit Rubric" (11 pages, revision of 7 December 2026): a checked reference, a button system in code, and an audit rubric with severities.

**What Version 2 uses.** The three passes by hand (cold walk-through, keyboard-only, hostile), the severity scale S1 to S4, the adversarial script, and its WCAG numbers, all of which the helpers verified (2.4.11 and 2.4.12, 2.4.13 Focus Appearance, 2.5.8). All 15 contrast pairs in its table 4.1 recompute exactly. Its finding on `aria-disabled` matches the WAI-ARIA text.

**Its own errors** (left uncorrected in the source file):

1. Section 1.1, item 1: "See table 7.2"; the contrast table is 4.1.
2. Section 1.1, item 5: "Corrected in 3.4"; `corner-shape` is treated in table 3.2.
3. Table 3.2: "border-sizing"; the property is `box-sizing`.
4. Section 6: "section 8 maps each to audit tests"; the mapping is section 7.2.
5. Section 1.3: a Material 3 figure of "44 x 44 dp" could not be checked; Android's own accessibility guide says 48 dp.
6. Thresholds without a source: "at least 3 real users", "about 5 s", "at least 5 users".
7. Its reference page uses two inline scripts and no Content-Security-Policy. A build that copies it fails security Floor S5 until the scripts carry hashes.

### 12.2 The Anvil roadmap (`docs/sources/2026-12-07-anvil-roadmap.md`)

**What it is.** "Anvil North-Star UI/UX Architecture & Engineering Review" (6 pages): a plan for a separate workbench (a desktop app, a local server, a training pipeline, a browser auditor) that names this repository as its source. **Anvil is not part of Frontend Focus.** Its claims about benchmarking other builders were not checked.

**What Version 2 rejects, and why.**

| Anvil says | Why rejected |
|---|---|
| A "dual gate" of WCAG 2.2 and APCA contrast | Hard rule 9: APCA is not used; contrast uses the WCAG 2.x formula only |
| COGA and WCAG 3.0 are "normative mandates" | COGA is a Working Group Note, "not required for conformance"; WCAG 3.0 is a Working Draft (10 September 2026), and a draft is not normative |
| Microcopy "fires" N400 and P600 brain waves; sentence case gives "10–18% faster word-shape decoding" | No source; laboratory brain measures are not interface rules (`neuromarketing-claims`, grade D) |
| "Roughly 15–20% of users" are neurodivergent | The estimate (Doyle, 2020) is of people, not of any product's users, and does not include anxiety (search summary only) |
| First-click accuracy "≥ 85–90%" as a target | The 87% and 46% figures are associations from one study (Bailey and Wolfson), not a target (search summary only) |
| "Doherty threshold < 400 ms" as a hard line | Delay costs rise gradually; there is no single threshold (`latency-costs-gradual`) |
| Line length "60–68ch" exactly | Line-length ratios are conventions (`line-length`) |
| "Conformance Dossiers" and "compliant" builds | Hard rule 8 |

**What it gets right.** The design-token format 2025.10 is the first stable version. One degree of visual angle at about 60 cm is about 40 CSS pixels (2 × 600 mm × tan 0.5° = 10.47 mm; at 0.2646 mm per CSS pixel, about 39.6 px; Anvil says 38).

---

## 13. Open questions for the owner

None of these is decided. Each needs the owner's word, recorded in `DECISIONS.md` (hard rule 2), and a Catalog record with a source and a grade where it becomes a rule (hard rule 5).

1. **Persistent storage.** Should the Studio call `navigator.storage.persist()` once and say whether the browser agreed?
2. **Safari.** Should the Studio remind a Safari user to download the project file after each session?
3. **Kept copies in IndexedDB.** Kept copies now share `localStorage`'s 5 MiB; should they move to IndexedDB?
4. **A restore step** in the trial guide (clear the site's data, then restore from the project file)?
5. **A copy before each repair round,** so a worse round can be undone?
6. **Stop repairing a deviation that survived two rounds unchanged,** and tell the owner?
7. **A craft rule:** the builder adds no price, testimonial, credential, figure or claim that the Brief lacks.
8. **A 320 px width** (WCAG 1.4.10) and **200% zoom** in the test of `mockup.html`.
9. **A "Still needs a person" line** for links set without underline outside running text (the phone link in the header), citing W3C failure technique F73.
10. **Decision D60's wording:** the design-token format is no longer "a draft"; version 2025.10 is stable. Check `vision.ts` against the 2025.10 text before changing anything.
11. **For Templates 2 to 4:** craft rules for empty, loading, error and success states, each with a source.

---

## Appendix A. Corrections to version 1

Each row: the page of version 1, what it said, the correction, and how the correction was checked. "Read" means a primary source was read in full on 2026-12-07; "computed" means recomputed with the WCAG 2 formula; "summary" means search summary only.

### A.1 Standards and code

| Page | Version 1 said | Correct | Checked |
|---|---|---|---|
| 145 | Reduced motion is required by "WCAG 2.3.3/2.3.4" | No 2.3.4 exists; 2.3.3 is Level AAA | Read (WCAG 2.2) |
| 20 | "Unobscured focus" as the AA floor | 2.4.11 (AA): not entirely hidden; 2.4.12 (AAA): no part hidden | Read |
| 146, 148 | Apple and Android targets are 44 px | Android: 48 dp; Apple: 44 by 44 pt default, 28 by 28 pt minimum | Read (helper) |
| 138 | A pill is "9999px (or 50%)" | 50% on a wide box draws an ellipse | Read (CSS Backgrounds 3) |
| 139 | Disabled: `cursor: not-allowed` plus `pointer-events: none` | The two contradict each other; neither blocks keyboard activation | Read (MDN) |
| 139 | Focus ring: `outline: none` plus `box-shadow` | Forced colors removes shadows; use `outline` | Read (CSS Color Adjust 1) |
| 139, 148 | `:focus-visible` never shows after a click | Text fields show it after a click | Read (MDN) |
| 140 | Placeholders "fail contrast rules" | 1.4.3 applies to them; they must reach 4.5:1 | Read (Understanding 1.4.3) |
| 141 | A custom listbox needs a focus trap | The focus trap belongs to the modal dialog | Read (APG) |
| 142 | Breadcrumb separators marked `aria-hidden` | A pseudo-element cannot carry an attribute; the current page is the last link, with `aria-current` | Read (APG) |
| 136 | Breakpoints as custom properties in `@media` | `var()` is invalid in a media-query condition | Read (CSS Variables 1) |
| 103 | `"$value": "16px"` for a dimension token | `{ "value": 16, "unit": "px" }` | Read (format's type file) |
| 69 | `aria-busy` on the Save button | Assistive technology may ignore changes inside a busy element; use a status region | Read (WAI-ARIA 1.2) |
| 69 | The example keeps the button's size while loading | The label shrinks from 12 to 7 characters and no width is fixed | Judged from the code |
| 67–68 | Worked example A as a model | White on `#2aa198`: 3.16:1; text on surface: 1.03:1 | Computed |
| 200 | Consistent help keeps help in the "same location" | Same **order** relative to other content (3.2.6) | Read |
| 237 | COGA and WCAG 3.0 are "normative" | COGA is a Note; WCAG 3.0 is a Working Draft | Read |
| 199–205 | Ten deep links into the COGA note | 7 of 10 anchors do not exist | Checked against the note's ids |
| 106 | A Git mirror protects history | A mirror copies a force-push at its next update | Read (Git documentation) |

### A.2 Research citations

| Page | Version 1 said | Correct | Checked |
|---|---|---|---|
| 168 | Lindgaard 2006: R² ≈ 0.94 | The paper reports high correlations (r), not that R² | Summary |
| 165, 168 | First impressions decide before a word is read | The studies measured ratings of screenshots, not decisions | Knowledge base |
| 168 | A Google study found 17 ms "as well" | It is the same Tuch and others (2012) study, counted twice | Summary |
| 168, 175 | "46.1% of consumers" cited design look | 46.1% of the **comments** | Knowledge base; summary |
| 165, 167 | Banner blindness documented "in 1997" | Named by Benway and Lane in 1998; NN/g studies of 2007 and 2018 | Summary |
| 168, 172 | MIL-STD-1472 "rev. G/H"; cites G | Revision H (15 September 2020) is current | Summary |
| 169 | Dark mode is "legibility engineering", per "94%" preference data | Dark text on light reads better for normal vision; preference data are weak | Knowledge base |
| 165, 169 | "86–99.5%" of alarms false, cited to Sowan and others (2015) | Sowan surveyed nurses' opinions; reviews give 72–99% | Summary |
| 169 | 2,558,760 alarms, "PATIENT SAFETY journal" | Drew and others (2014), PLoS ONE | Summary |
| 175 | Cialdini's seventh principle "added 2021" | Proposed in *Pre-Suasion* (2016); added to *Influence* in 2021 | Summary |
| 153, 175–177 | FTC "click to cancel" is in force | Vacated by the Eighth Circuit on 8 July 2025 | Summary |
| 205 | SAMHSA's five principles | Six, including peer support | Summary |
| 203 | "A controlled study" of OpenDyslexic | A single-subject design (Wery and Diliberto, 2017) | Summary |
| 72 | A "quotation" of an assessment | The quoted words differ from the source on page 80 | Compared in the volume |

### A.3 This repository

| Page | Version 1 said | Correct |
|---|---|---|
| 46 | The project is `focus-studio` with its own scripts and paths | This repository is npm workspaces `packages/core`, `apps/studio`, `plugin`; none of those paths or scripts exist |
| 46 | Node `>=22.12.0` | Node 22.18 or newer |
| 21 | Layout `apps/ features/ packages/{contracts,tokens,ui,domain,config}` | `packages/core`, `apps/studio`, `plugin`, `docs`, `scripts`, `phase0`, `redteam` |
| 24 | Exit test with `npm run typecheck`, `test:a11y`, `docker build -t craftline-…` | `npm run check` and `npm run e2e`; no Dockerfile; "Craftline" is imagined |
| 25, 40 | Window widths 320/390/768/1440 (and a second, different list) | The Fit check uses 375, 768, 1280 |
| 25 | Release blockers: unify Studio and export contrast; restore link underlines | Already done here: one contrast function; the craft rule `clear-underlines` |
| 19 | `intent.json`; shared editing with merge behavior | Neither exists; one owner, browser storage |
| 116 | "Refraction" and "Frontend Focus" are two assets | One product under its old and new name (decision D75) |
| 117 | Every Option carries its evidence; all Floors are not overridable | Evidence stands behind each Step; five Floors, four not overridable |
| 119 | The build loop has four mechanisms, including a plan gate | Three hooks here; no plan gate |
| IV.3 | The knowledge base holds 138 records | 214 before this review; 228 after it |

### A.4 Document defects

- Two citation systems that never meet: most sources are hidden links that do not print, and none appears in the reference list.
- A 33-node decision tree with dangling links, loops, unreachable outcomes, and a choice labelled CAUTION and called "optimal".
- A link to `choose-your-frontend-adventure.html`, a file not in the volume.
- An index made by string match (the product "Focus" indexed as keyboard focus).
- Small gray text on dark navy in the figures of the chapter on inclusive design.
- Chat wording left in the text ("your attached rubric").

---

## Appendix B. What was cut, and why

| Version 1 | Why cut |
|---|---|
| Part I and II: the parts about `focus-studio` / `focus-north-star` (Reverie, Supabase), Craftline, and their file layouts | Other products (decision D92) |
| III.1, most sections | An implementation plan for `focus-studio` |
| III.1, vendor prices and options | Undated, out of scope |
| III.2 entire: a sales and income plan | The tool is for the owner alone; no payments, no marketing (`CLAUDE.md`) |
| III.3 entire: a model's assessment of `focus-studio` | Another product; includes an APCA feature (hard rule 9) |
| IV.1: features of a hosted multi-user builder | Not this tool |
| IV.2 and IV.4: Craftline, other skill libraries | Other products; the sound parts are in chapters 6, 7 and 11 |
| V.2 entire: settings taxonomy, US legal overlay, priority tiers, vendor sources | Legal advice out of scope; unsourced tiers |
| V.3: notification and legal chains; the rank table in 4.4 | Assumes analytics and a team; unsourced |
| V.4 Part 5 standards table; Part 7 AR head-up-display study | Duplicates chapter 5; not about web pages |
| V.5 Part 4 (Chase Hughes) | Not peer-reviewed; adds nothing |
| V.6 Part 4: a prompting playbook | For users of other builders |
| V.7 entire: a dated comparison of outside builders; its engineering standard | Outside D92; cites Craftline; another code layout |
| VI.1 Phases 0, 1, 2, 9, 11, 13, 14, 15 (budgets, analytics, social cards, payment keys, field data, server saving, canary releases) | The tool has no team, analytics, payments or server; kept only as advice for sites the owner builds, where relevant |
| VI.2: the 33-node decision tree | Replaced by section 2.7 |
| VIII: the synonym finder and the index | The finder merges terms that this project keeps apart (Overlay, Direction, Brief, Taste ledger, Step); the index was made by string match |
| Every unsourced statistic | Hard rule 13 |

---

## Appendix C. References

Read in full on 2026-12-07 unless marked otherwise. The knowledge-base records cite many more.

1. W3C. *Web Content Accessibility Guidelines (WCAG) 2.2.* W3C Recommendation. https://www.w3.org/TR/WCAG22/ (grade A)
2. W3C. *Accessible Rich Internet Applications (WAI-ARIA) 1.2.* W3C Recommendation. https://www.w3.org/TR/wai-aria-1.2/ (A)
3. W3C. *CSS Custom Properties for Cascading Variables Module Level 1.* https://www.w3.org/TR/css-variables-1/ (A)
4. W3C. *CSS Backgrounds and Borders Module Level 3.* https://www.w3.org/TR/css-backgrounds-3/ (A)
5. W3C. *CSS Color Adjustment Module Level 1.* https://www.w3.org/TR/css-color-adjust-1/ (A)
6. W3C. *Technique F73.* https://www.w3.org/WAI/WCAG22/Techniques/failures/F73 (A)
7. W3C. *Understanding Success Criterion 1.4.1: Use of Color.* https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (A)
8. W3C. *Making Content Usable for People with Cognitive and Learning Disabilities.* Working Group Note, 29 April 2021. https://www.w3.org/TR/coga-usable/ (B)
9. W3C WAI. *Selecting Web Accessibility Evaluation Tools.* https://www.w3.org/WAI/test-evaluate/tools/selecting/ (B)
10. W3C WAI. *ARIA Authoring Practices Guide*: dialog (modal), listbox, breadcrumb. https://www.w3.org/WAI/ARIA/apg/ (B; read by helpers)
11. Deloumeau-Prigent, K. (2025, October 28). *Design Tokens specification reaches first stable version.* W3C Design Tokens Community Group. (C)
12. Design Tokens Community Group. *Format: Types* (main branch). https://github.com/design-tokens/community-group (C)
13. MDN Web Docs: aria-disabled; storage quotas and eviction criteria; `StorageManager.persist()`; `:focus-visible`; `pointer-events`; `forced-colors`; `<dialog>`. https://developer.mozilla.org/ (B; read by helpers)
14. Deque Systems. *axe-core 4.14.0 README.* (C)
15. Git. *git-clone documentation*, option `--mirror` (Documentation/git-clone.adoc). https://github.com/git/git (the tool's own documentation; read by a helper)
16. Drew, B. J., and others (2014). Insights into the problem of alarm fatigue with physiologic monitor devices. *PLoS ONE*, 9(10), e110274. (A-; search summary only)
17. Loewenstein, G., Bryce, C., Hagmann, D., and Rajpal, S. (2015). Warning: You are about to be nudged. *Behavioral Science & Policy*, 1(1), 35–42. (A-; search summary only)
18. SAMHSA (2014). *Concept of Trauma and Guidance for a Trauma-Informed Approach.* (search summary only)
19. The owner's schedules: `docs/sources/2026-12-07-audit-rubric.md` and `docs/sources/2026-12-07-anvil-roadmap.md`.

---

## Appendix D. Terms

The terms of `CLAUDE.md` govern. Each is used for one concept only.

| Term | Meaning here | Do not use it for |
|---|---|---|
| Step | One screen of the Studio that asks for one design decision | A stage of a form on a built page |
| Direction | One of 38 complete starting looks | An art direction made up for one project |
| Option | One choice that a Step offers | — |
| Decision | The recorded result of a Step | An architecture decision record |
| Mockup | The HTML and CSS sample page ("Sample website" on screen) | A built page |
| Template | A Mockup family | A code template |
| Brief | The owner's account of one project ("Your content" on screen) | A co-design workshop with users |
| Overlay | A small helper the owner switches on or off | A third-party "accessibility overlay" widget |
| Skin | Pre-built colors for a Direction | A theme that changes layout |
| Floor | A requirement written into the Vision (five Floors) | A claim that a page meets a standard |
| Craft rule | An invisible-detail rule written into every Vision | — |
| Research rule | A check shown as "Holds" or "Does not hold" | — |
| Vision | The seven-file export bundle | — |
| Fit check | The Fitter's measurement of a build against a Vision | An accessibility audit |
| Honest receipt | The report that separates measured, judged, and still needs a person | A pass certificate |
| Taste ledger | The record of Decisions across the owner's projects | An architecture decision record |
| Waypoint | A pushed commit recorded in `WAYPOINTS.md` | — |
