# html1: "Prompting HTML and CSS for Frontend Development", chapters 1 to 6

Method: I read ch01.txt to ch06.txt in full, and ch00-front.txt for book facts only. I had no web access. Every standards fact below comes from memory unless I name a repository file. I computed contrast ratios with the WCAG 2 formula in a local script. The working notes, chapter by chapter, are in the session's scratch folder (not kept).

## 1. Book facts

- **Title:** *Prompting HTML and CSS for Frontend Development: Build Responsive Websites, Semantic Layouts, Accessible Interfaces, and Modern UI Components Faster with AI Prompt Engineering*
- **Author:** Olatunde Adedeji
- **Technical reviewer:** Dr. Sudin Baraokar
- **Publisher:** Orange Education Pvt Ltd, AVA. First published May 2026. ISBN 978-93-49887-45-9 (paperback), 978-93-49887-74-9 (e-book).
- **Code:** github.com/ava-orange-education/Prompting-HTML-and-CSS-for-Frontend-Development. I did not look at this repository; I had no access.
- **Part read:** chapters 1 to 6 of 13 (about 39,000 words).

The chapters:

1. **Introduction to Prompt-Driven Web Development.** History from ENQUIRE to HTML5 and CSS3, low-code tools, the prompting basics (be specific, iterate, anchor in context, chain prompts), and Prompt-Refine-Validate.
2. **Tools and Setup for Prompt-Based Development.** VS Code, Node, Git, a scaffold with Prettier, Stylelint and Playwright, and a "spec-first" seed prompt. ChatGPT does the "big moves" and Copilot the "micro moves".
3. **Prompt Engineering for HTML and CSS.** The R-G-C-S-A-O-V scaffold, few-shot prompting, chaining patterns, prompt mistakes (vagueness, conflicts, overreach, hidden state, no verifiability) and debugging prompts.
4. **Core HTML with AI Assistance.** Landmark elements, a six-part prompt specification, a reusable scaffold template, an outline mapped to headings, and accessibility basics.
5. **Content-Specific HTML with AI.** Prompts for forms and data tables; images, video, audio and YouTube embeds; AI-generated alt text and captions.
6. **Styling with Prompt-Based CSS.** Cascade and specificity, the box model, flexbox and grid, Tailwind, and media queries. It ends with twin marketing-page prompts: one in plain CSS, one with Tailwind loaded from a CDN.

## 2. Summary

These six chapters teach a habit: write a prompt as a small specification (role, goal, context, specs, accessibility, output, verification), build in stages (structure, then layout, then theme, then interaction), and check what comes back. Chapter 3 helps the Fitter most. It gives a priority ladder for conflicting rules, a rule to "implement the closest alternative" when a feature needs banned technology, and grep-style acceptance tests. Chapters 4 to 6 cover the right topics but contain many errors. The worst:

- a reversed Tailwind breakpoint example;
- `kind="subtitles"` used as captions;
- a "no JavaScript" prompt that loads the Tailwind Play CDN script;
- `cite` used for a person's name;
- an outdated search-landmark answer;
- WCAG 2.1 quoted as current;
- several prompts that ask for hover states and never for focus.

Its "verification" is mostly the model grading its own output. The Fitter already does better: a program measures, and the receipt keeps measured and judged apart. So the book adds a few concrete checks and prompt clauses, not a method.

## 3. Key concepts worth keeping

1. **Priority ladder plus conflict rules** (ch3, "Conflicts"). The book orders the rules (format, then technical bans, then structure, then content, then looks). When a feature needs banned technology, build the closest allowed alternative. When two rules still conflict, the higher or stricter one wins. *Here:* fit-build.md has only two pairwise rules (VISION.md beats the other files; a Floor beats mockup.html). A full ladder (Floor, then craft rule, then Decision, then the Mockup's look) plus the "closest alternative" rule would settle cases such as a design that seems to want a script-driven Overlay.
2. **Grep-style acceptance tests** (ch3, "No Verifiability"): scan for banned technology, check for exactly one h1, check "that required IDs exist with matching nav targets", and check the head tags. *Here:* the Fit check covers most of this. It does not check general in-page reference integrity (see rule 1 in section 7).
3. **Change only what you were asked to change** (ch3, "Overreach", step 5: "applying ONLY the approved fixes"; ch4, the audit prompt: "a minimal diff showing only corrected lines"). *Here:* this confirms fit-repair's "smallest change ... Change nothing else".
4. **Hidden state** (ch3): "Prior messages can bias the model". The cure is to restate the constraints word for word. *Here:* fit-repair already re-reads the receipt and the Floor requirement each round. Keep it that way.
5. **Build in stages: Scaffold, then Style, then Interact** (ch3, "Prompt Chaining Techniques"; ch1, "Chain prompts"). *Here:* fit-build gives no build order. One line could add one: first the structure from VISION.md and the Brief, then the tokens, then every state.
6. **Few short examples fix a house style** (ch3, "Few-Shot Prompting"). *Here:* mockup.html is the Fitter's one example. fit-build rightly limits it to "a reference for the design only".
7. **Non-requirements** (ch4, "Prompting for Core Page Elements"): say what you do not want. *Here:* fit-build lists only "Load nothing from another site". A short ban list would back up the Floors at the moment of building.
8. **Watch for invented attributes, nonstandard ARIA and other hallucinations** (ch4, "Validation"). *Here:* Floor A19 names axe rules for this (`aria-valid-attr`, `aria-roles`), but A19 is not in the Fit check's checked parts (`CHECKED_PART` in plugin/fit/src/floors.ts).
9. **Name the landmarks the page must have** (ch4, "Required Landmarks"): a skip link to `#main`, one `main`, one h1 inside main, h2 for sections, a label on each nav when there are several. *Here:* this matches Floors A10, A11 and Q7 (already written and partly checked).
10. **Data tables** (ch5, "Creating Structured Tables"): a caption, `th` with `scope`, `id`/`headers` only for complex tables, totals in `tfoot`, numbers right-aligned, "Show units only in the header cells". *Here:* this adds to craft rule `steady-numerals`, which already right-aligns price columns, and to reference 4.4.
11. **Media basics** (ch5, "Accessible Video/Audio Embedding"): a transcript beside the player, no sound that plays by itself, `width` and `height` on images. *Here:* Floor P4 already covers sizes. No Floor or reference text covers captions (I found no match for "captions" in the repository).
12. **The page must work without CSS** (ch5, "Encourage progressive enhancement"). *Here:* a cheap person check for a one-file page.
13. **AI defaults drift toward trendy looks** (ch1, "Quality, Bias, and Explainability"): neon, dark mode, headline-sized type. The book's fix is a "style card" of exact color, size and spacing ranges. *Here:* this supports reference 9.4 (why AI-built pages look alike) and the Vision's tokens.
14. **Invalid CSS fails silently** (ch1, "Tracing Broken Styles Back to the Model"; ch2, the DevTools checks). *Here:* the Fit check has no check for declarations the browser dropped. A typo in a token name or value goes unseen unless it changes a measured color.
15. **Treat generated HTML and CSS as a hypothesis** (ch2): render it, poke it, test it. *Here:* this is the Fitter's premise.
16. **Mobile-first breakpoints with tokens** (ch6, the grid prompt and the "traditional" marketing prompt): one column at the base, more columns at `min-width` steps, color tokens as custom properties, a `min(1100px, 92vw)` container. The sample palette passes contrast: #2563eb with white text 5.17:1; #475569 on #f8fafc 7.24:1.

## 4. Notable short quotes and numbers

1. "AI thrives better when you give it a box to work inside." (ch2, Architectural Guidance)
2. "always treat AI-generated HTML/CSS as a hypothesis and prove it fast." (ch2, Previewing, Testing AI-Generated HTML and CSS)
3. "If a human junior dev would need more details, your AI likely does, too." (ch3, Structure and Reliability, Note)
4. "If a requested feature requires banned tech, implement the closest HTML-only alternative." (ch3, Conflicts)
5. "If two rules still conflict, follow the higher priority above or the stricter constraint." (ch3, Conflicts)
6. "Prior messages can bias the model, causing drift from current constraints." (ch3, Hidden State)
7. "Regenerate the single-file HTML applying ONLY the approved fixes." (ch3, Overreach, Step 5)
8. "<title> up to 60 chars, meta description ~155 chars." (ch3, Vagueness; an SEO convention, not a standard)
9. "watch for invented attributes, nonstandard ARIA, and other hallucinations." (ch4, Points to Remember)
10. "Show units only in the header cells, not repeated in each row." (ch5, Creating Structured Tables for Data Presentation)
11. "These tools save time, but they should complement, and not replace, human oversight." (ch5, Embedding Media)
12. "On small screens → sm:grid-cols-1 (one column)" (ch6, Integrating Tailwind Responsiveness; wrong, see section 5)

## 5. Errors and risky advice

These are ordered by harm to Frontend Focus. "Memory" means I recalled the fact and did not check a primary source.

### Code that breaks the repository's hard rules

- **ch6, the Tailwind prompt:** "Tailwind via CDN, no JavaScript ... `<script src="https://cdn.tailwindcss.com"></script>` tag in `<head>`."
  - The Play CDN is a JavaScript file that builds CSS in the browser, so "no JavaScript" contradicts itself. Chapter 3's own "Conflicts" section warns against such clashes.
  - Tailwind's documentation calls the Play CDN a development tool, not for production (memory).
  - That address serves Tailwind v3; v4 (January 2025) has a different browser build (memory).
  - It breaks hard rule 7 and Floors S2 (another site), S5 (`script-src`) and P12 (a script in the head that blocks rendering).
- **ch1, "Integrating AI into Markup and Styles":** `<link rel="stylesheet" href="https://api.example.com/layout.css?prompt=..." onerror="this.disabled = true">` together with `<object type="text/html" data="https://api.example.com/...">`.
  - It breaks S2, S3 (an inline event handler) and rule 7.
  - The description is also wrong. `onerror` fires on a load failure, not when the CSS "contains errors"; CSS parse errors never fire an event. An `<object>` holding HTML is a separate document, so the page's stylesheet does not reach it. Its fallback shows only when loading fails, not when the HTML is "not valid", because HTML parsing never fails (memory).
- **ch5, "Embedding External Media":** a YouTube `<iframe>` with `title="YouTube video player"`, `frameborder="0"` and `allow="... autoplay ..."`.
  - It conflicts with rule 7 (YouTube's scripts and cookies) and the S2 requests measure.
  - The title is YouTube's generic default, although the text asks for a descriptive one.
  - `frameborder` is obsolete in the HTML standard; use CSS `border: 0` (memory).
  - `allow` grants autoplay two paragraphs after "avoid autoplay".
  - It has no `sandbox`, although the chapter's quiz (Q7) calls sandbox the safe choice.
  - The `padding-bottom: 56.25%` wrapper is outdated; CSS `aspect-ratio: 16 / 9` works in all current browsers (memory) and is what Floor P4 accepts.
- **ch1, "CSS3 ... integration with Google Fonts":** a commercial font service is not part of CSS, and remote fonts break rule 7 and Floor P9 ("from its own origin").

### Accessibility and HTML facts that are wrong

- **ch6, "Integrating Tailwind Responsiveness":** `<div class="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1">`, explained as "On large screens → grid-cols-3 ... On small screens → sm:grid-cols-1".
  - This is backwards. Tailwind is mobile-first: an unprefixed class applies at every width, `sm:` from 640 px up, `md:` from 768 px up.
  - The markup therefore gives 3 columns on phones, 1 column from 640 px, and 2 columns from 768 px.
  - Correct: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (Tailwind docs, "Responsive design"; grade A; memory). The chapter's own quiz Q9 says the opposite of its text.
- **ch5, the video sample:** `<track ... kind="subtitles">` is called captions "for users with hearing impairments".
  - In the HTML standard, `subtitles` is dialogue for people who can hear but do not know the language. `captions` adds sound effects and speaker names for deaf and hard-of-hearing users. WCAG 1.2.2 (Level A) needs captions.
  - The chapter's own quiz Q3 answers `kind="captions"`.
  - The section also leaves out audio description: WCAG 1.2.3 (A) and 1.2.5 (AA).
- **ch4, the testimonials sample:** `<blockquote>Testimonial 1</blockquote><cite>Rider 1</cite>`. The HTML standard says `cite` is the title of a work and must not mark a person's name (memory, grade A). Use `figure > blockquote + figcaption`.
- **ch4, the `<search>` element:** the text says to use ARIA "only when no semantic HTML element exists like role="search"", and quiz Q9 prefers `<form role="search">` over `<search>`. Both are out of date: the HTML standard added the `<search>` element in 2023, and current Chrome, Firefox and Safari support it (memory, not checked).
- **ch4, the header snippet:** `<form role="search"><input aria-label="Search" /></form>` has no visible label and no button. It fails the repository's Floor A3 ("visible text label") and lacks `type="search"`.
- **ch4, "Avoid Using tabindex> 0":** "... screen readers announcing elements in an incorrect order". This is wrong: `tabindex` changes the focus order only. A screen reader's reading order follows the DOM. The real harm is WCAG 2.4.3 Focus Order.
- **ch4, "Color and Contrast":** "WCAG 2.1 recommend a minimum contrast ratio of 4.5:1 ... 3:1 for large text (18pt or larger)". Four problems:
  - WCAG 2.2 (October 2023) is current.
  - 1.4.3 is a Level AA requirement, not a recommendation.
  - "Large" also includes 14 pt bold (Floor A1: 24 px, or 18.66 px bold).
  - Non-text contrast (1.4.11, 3:1 for borders, focus rings and icons; Floor A6) is missing.
- **ch4, nav labels:** "aria-label ... like 'Primary Navigation' and 'Footer Navigation'". A label that repeats the role makes screen readers say "Primary Navigation navigation". Label them "Primary" and "Footer" (APG and practitioner guidance, grade B, memory). The repository's Mockup already uses `aria-label="Main"`.
- **ch4, images:** `<img src="logo.png" alt="Company Logo">`. A logo's alt is the organization's name, not "Company Logo" (W3C WAI images tutorial, grade B).
- **ch4, forms:**
  - "use <label for> or aria-labelledby" can produce a label nobody sees, which fails A3's "visible".
  - The sample error `<span id="name-error">Please enter your full name.</span>` sits in the page from the start and is tied to the field, so a screen reader announces the error before any error happens.
  - The sample has no `aria-invalid`, no visible mark for required, and no `autocomplete="name"` (Floor A20).
- **ch6, the decorative art box:** "a decorative rectangle ... include role="img" and aria-label=...". Decoration must be ignorable (WCAG 1.1.1). Use `aria-hidden="true"`.
- **ch5, the table prompt:** "Wrap the table in a container ... with overflow-x: auto". A scrolling box also needs `tabindex="0"`, `role="region"` and a name, or keyboard users cannot scroll it (axe `scrollable-region-focusable`, which Floor A8's program lists; WCAG 2.1.1). Also, `scope="colgroup"` needs `<colgroup>` elements to define the group (WAI tables tutorial, memory).
- **ch5, the complex-image sample:** `aria-describedby` points at a `<p hidden>`. It works for screen readers but hides the description from sighted readers, and the sample description does not carry the chart's data (1.1.1 asks for an equivalent).

### CSS facts that are wrong or risky

- **ch6, the origin rule:** "Author CSS overrides user CSS ... regardless of browser's default or user defined CSS". This is wrong for `!important`: a user's `!important` beats everything the author writes. People with low vision rely on this (CSS Cascade, grade A).
- **ch6, specificity:** "Inline styles: 1000, ID 100, Class 10, Element 1".
  - A style attribute has no specificity; it wins in a separate step of the cascade, and an `!important` declaration in a stylesheet beats it.
  - Specificity compares (id, class, type) column by column. Eleven classes never beat one ID.
  - Two of the printed sample rules lack their `{`, so they are invalid CSS.
- **ch6, flexbox:** "justify-content: This aligns items horizontally ... align-items: ... vertically" (also quiz Q4). This holds only for a row in a horizontal writing mode; with `flex-direction: column` the two swap (CSS Flexbox, grade A).
- **ch6, reordering:** `order` and grid placement are taught with no warning that they change the visual order but not the focus or reading order. This breaks Floor A17 ("keeps the HTML order equal to the visual order"), WCAG 1.3.2 and 2.4.3, and the book's own ch4.
- **ch6, the typography prompt:** "text-align: justify, hyphens: auto ... for readability". This is unsupported. WCAG 1.4.8 (AAA) lists "not justified". The repository's knowledge base records "no reliable difference in reading speed" (docs/knowledge/03-research-of-2026-11-14.md, line 30).
- **ch4, the focus style:** `:focus { outline: 2px solid #007bff; }`. It measures 3.98:1 on white (computed), but it uses plain `:focus`, which conflicts with craft rule `focus-ring`.

### Prompts that lack focus states or contrast

- **Hover without focus** (ch6: the nav, both marketing prompts, `hover:ring-4`). No prompt asks for `:focus-visible`. A `ring` drawn with a box-shadow also vanishes in forced-colors mode (reference 4.1).
- **ch6, the Tailwind button:** `bg-blue-500 text-white`. White on v3 blue-500 (#3b82f6) measures 3.68:1 (computed), which fails Floor A1 at 16 px.
- **ch3, the "stronger prompt" in "Clarity in Prompts":** teal #00bfa5 with white text measures 2.33:1 (computed). The prompt does not ask for contrast.
- **ch3, few-shot Example 1:**
  - `<button class="btn">Click me</button>` has no `type` and a vague name (Floor A4).
  - The hover transform has no reduced-motion guard.
  - The white focus outline is invisible on a light page.
  - `text-decoration:none` removes the underline when `.btn` is used on links.
- **ch3, "Break in accessibility: Demonstrate ARIA attributes — focus-visible, semantic tags":** `:focus-visible` is CSS, not ARIA.

### Forms

- **"disable the submit button until all fields are valid"** (ch1). This contradicts reference 4.1's disabled contract: a disabled button leaves the tab order and does not say what is wrong. GOV.UK advises against it (memory).
- **"Include explicit Submit and Reset buttons"** (ch5; also the ch3 sample). A reset button invites lost work (NN/g, memory).
- **"Use native HTML validation only"** (ch5). The browser's validation bubbles vanish quickly and are announced inconsistently (GOV.UK uses `novalidate`; memory). On a page without script, show the rules as visible hints instead.
- **ch3, the contact form sample:**
  - The first- and last-name fields leave their error ids out of `aria-describedby`.
  - Every error carries `role="alert"`, so they all fire together.
  - `autocomplete="country-name"` sits on options whose values are codes; the token for a code is `country`.

### Claims about output, and unsourced stories

- **"Ensure WCAG 2.1 AA compliance"** (ch5), plus model self-checklists everywhere: "Brief checklist verifying ... a11y" (ch2), the "Verification layer" and the PASS/FAIL "Acceptance gate" (ch3). Each invites a model to claim conformance (hard rule 8) and treats its own judgment as a measurement.
- **The case studies** (ch1: "Michelle", 12% lift and 75% faster; "Mabel", 9% engagement; "Eleanor H. Brooks"; a "300% monthly cost spike") have no sources. Michelle and Mabel are the names of the author's daughters (About the Author). Grade D.

### Smaller errors

- **History** (ch1):
  - HTML 4 did not add forms or alt text; HTML 2.0 (1995) had both.
  - Mosaic was not the first graphical browser.
  - URL stands for Uniform Resource Locator.
  - The site is "HTMHell", not "HTMLHell".
  - "HTML5 ... finalized in 2014" ignores the WHATWG Living Standard (all from memory).
- **"<title> up to 60 chars, meta description ~155 chars"** (ch3) is SEO folklore. Floor Q8 rightly sets no length.
- **Setup files** (ch2):
  - The `.editorconfig` has no `[*]` section, so EditorConfig ignores its properties (memory).
  - `stylelint-config-standard` and `@playwright/test` are never installed.
  - The JSON samples contain curly quotes.
  - "Stylelint catches accessibility issues" overclaims; core Stylelint has no accessibility rules.
- **ch3, `<details>` as a modal:** "For 'accordion'/'modal'-style content, use <details>/<summary>". A disclosure is not a modal. A modal without script is now possible with `<dialog>` and invoker commands (`command="show-modal"`); support is from memory, not checked.
- **ch3, `alt=""` on placeholders:** this conflicts with the same chapter's "alt text for any images". Empty alt is for decoration only (Floor A2).
- **Drift between chapter openings and bodies:**
  - ch3 promises "C.R.A.F.T.E.D." and unified diffs but teaches R-G-C-S-A-O-V.
  - ch5 promises a sortable table and `<picture>`/`srcset`; neither appears.
  - ch6 promises inheritance and container queries; neither is taught.
  - ch3 quiz Q11's answer key gives a descending, desktop-first breakpoint list as "mobile-first".
- **ch6, "grid-gap":** a legacy alias; the property is `gap`.
- **ch6, the "Combining Flexbox and Grid" sample:** `1fr 3fr` with no media query is not "adapting seamlessly" at 320 px (Floor A14).
- **Tailwind v3 against v4:** `grid-cols-[1.2fr,1fr]` needs `_` in v4, and `bg-gradient-to-br` became `bg-linear-to-br` (memory of the v4 upgrade guide, not checked). The book never names its Tailwind version.

## 6. Conflicts with the repository

| Book says | The repository says |
|---|---|
| ch6: "with the `<script src="https://cdn.tailwindcss.com"></script>` tag in `<head>`" | CLAUDE.md rule 7: "No CDN scripts, no remote fonts, no analytics." fit-build.md: "Load nothing from another site: no font service, no script, no style sheet." Floor S2: "The page loads no script, stylesheet, or font from another site." |
| ch1: `<link ... href="https://api.example.com/layout.css?..." onerror="this.disabled = true">` | S2 (as above); S3: "The page has no inline event-handler attributes (`onclick` and the like)". |
| ch5: the YouTube `<iframe src="https://www.youtube.com/embed/...">` | Rule 7 ("no analytics"); the S2 checked part: "no request or reference goes to another site (the requests measure)". |
| ch1: "integration with Google Fonts" | Floor P9: "The page loads web fonts as WOFF2 only, from its own origin". |
| ch4: `:focus { outline: 2px solid #007bff; }` | Craft rule `focus-ring`: "Style `:focus-visible`, never plain `:focus`". |
| ch6: prompts for "hover effects for the links" and `hover:ring-4`, with no gate | Craft rule `hover-with-a-pointer`: "Put every `:hover` rule inside [the hover media gate]. Do not hide information or actions behind hover." |
| ch6: `order`, `grid-column`, `grid-template-areas`, with no warning | Floor A17: "the builder uses no positive `tabindex` and keeps the HTML order equal to the visual order." |
| ch3/ch5: "Ensure WCAG 2.1 AA compliance"; "Briefly explain how accessibility is achieved" | Hard rule 8 (never claim "accessible" or "WCAG compliant"). fit-build.md: "Do not say that the page meets any standard." |
| ch3: "WCAG AA contrast; 44px tap targets" | Reference 4.1: "About 44 px is a comfort target, not the minimum"; Floor A9: 24 by 24 CSS px (2.5.8 AA). |
| ch4: "3:1 for large text (18pt or larger)" | Floor A1: "3:1 if it is large (at least 24 px, or at least 18.66 px and bold)". |
| ch1: "disable the submit button until all fields are valid" | Reference 4.1: "Either way, say in text why the control is unavailable." |
| ch6: "decorative rectangle ... role="img" and aria-label" | Floor A2: "every purely decorative image has an empty `alt=""`". |
| ch3, Overreach step 3: "alt="" on placeholders" | Floor A2's person check: "whether an image is decorative or informative". |
| ch6: "text-align: justify ... for readability" | docs/knowledge/03-research-of-2026-11-14.md: "Justified text ... studies show no reliable difference in reading speed". |
| ch3: a model "Acceptance gate" that outputs PASS or FAIL | The Honest receipt separates "measured", "judged by the model" and "still needs a person". fit-build step 3 keeps judgments in `judged.txt`. |

A related observation, not a conflict. The Mockup template (packages/core/src/templates/smallBusiness.ts, line 568) uses `role="img" aria-label="Photo placeholder"`, the same pattern the book uses. In the Mockup it stands for a real photo still to come, so a name fits there. But if fit-build copies it into a built page, a screen reader will say "Photo placeholder, image". fit-build already calls the Mockup "a reference for the design only".

## 7. Candidate rules for the repository

Each rule gives where it would live, its evidence grade (A to D, as the brief defines them) and whether the repository already has it. I searched the repository with grep before each "no".

1. **Every in-page reference points at an id that exists, and every id is unique.** This covers `href="#x"`, `label for`, `aria-describedby`, `aria-labelledby` and `aria-controls`.
   - Where: a new Fit check fact under A3, A4, A11 and A19, plus one fit-build line.
   - Book: ch3, "No Verifiability".
   - Grade: A. The HTML standard requires unique ids; a broken reference fails 1.3.1 or 4.1.2.
   - Exists: partly. The skip-link target is checked (plugin/fit/src/floors.ts, line 129), and label and labelledby references count toward naming (lines 120 to 122). There is no general fragment check and no duplicate-id check (no match for "duplicate").
2. **The visual order of focusable content equals the DOM order.** No `order`, `*-reverse` or grid placement may reorder links, buttons or fields.
   - Where: a fit-build line, plus a measurement of A17 (A17's own program already describes comparing the Tab order with box positions).
   - Book: ch6, "Item Properties" (the risk) and ch4, "Logical DOM Order".
   - Grade: A (WCAG 1.3.2, 2.4.3).
   - Exists: as text in A17. Not measured: the checked part is only "no element has a tabindex above 0".
3. **Every `:hover` rule has a matching `:focus-visible` rule drawn with `outline`.**
   - Where: an extension of craft rule `focus-ring` or `hover-with-a-pointer`.
   - Book: ch6 (the omission).
   - Grade: A for a visible focus (2.4.7); C for the pairing.
   - Exists: both craft rules exist; the pairing does not.
4. **A scrolling container (a wide table) gets `tabindex="0"`, `role="region"` and a name.**
   - Where: a fit-build line, or the A8 text and reference 4.4.
   - Book: ch5, the table prompt (the omission).
   - Grade: B (axe rule; WCAG 2.1.1).
   - Exists: only in A8's program field, which the Vision does not print. Not in A8's text, not checked.
5. **Decorative graphics that are not `<img>` (CSS shapes, inline SVG, pattern boxes) carry `aria-hidden="true"`, never `role="img"` with a name.**
   - Where: a note on Floor A2.
   - Book: ch6 (the error).
   - Grade: A (1.1.1).
   - Exists: A2 covers `<img alt="">` only.
6. **A priority ladder in fit-build.** Floor requirement, then craft rule, then Decision, then the Mockup's look. If a Decision needs something a Floor bans, build the closest allowed alternative and write the substitution in `judged.txt`.
   - Where: plugin/commands/fit-build.md.
   - Book: ch3, "Conflicts".
   - Grade: C.
   - Exists: partly (two pairwise rules in step 2 and step 1).
7. **Video with speech carries `<track kind="captions">` (not `subtitles`) and a transcript; give audio description or a text alternative for visual content.**
   - Where: reference 4.4, or a new people Floor if Templates gain video.
   - Book: ch5 (the error).
   - Grade: A (WCAG 1.2.2, 1.2.3, 1.2.5).
   - Exists: no match for "captions".
8. **Site search uses `<search>` around a form with a visible label and a submit button; `role="search"` is the fallback.**
   - Where: reference 4.4.
   - Book: ch4 (outdated advice).
   - Grade: A (HTML standard; support from memory).
   - Exists: no.
9. **A landmark label does not repeat the role word: "Primary", not "Primary navigation".**
   - Where: reference 4.4.
   - Book: ch4 (the error).
   - Grade: B.
   - Exists: the Mockup follows it (`aria-label="Main"`); no rule states it.
10. **Quotations use `figure > blockquote + figcaption`, never `cite` for a person.**
    - Where: reference 4.4, or the Mockup template if testimonials are added.
    - Book: ch4 (the error).
    - Grade: A.
    - Exists: no testimonial markup in the templates.
11. **Tables: a caption, `scope` on headers, units in the header cells, totals in `tfoot`, right-aligned and tabular numbers.**
    - Where: reference 4.4; the dense operational Template.
    - Book: ch5, the table prompt.
    - Grade: B (WAI tables tutorial) for caption and scope; C for the units.
    - Exists: craft rule `steady-numerals` covers right alignment and tabular digits; the rest no.
12. **The Fit check reports CSS declarations that the browser dropped as invalid, as a line under "not measured" or "judged".**
    - Where: plugin/fit.
    - Book: ch1, "Tracing Broken Styles"; ch2, the DevTools parse-error check.
    - Grade: A (CSS Syntax: invalid declarations are ignored).
    - Exists: no (no match for "invalid" or "dropped" in plugin/fit/src beyond the `.invalid` hostname).
13. **If Tailwind is ever used, write mobile-first: unprefixed classes for phones, `sm:`/`md:`/`lg:` for wider screens; name the Tailwind major version.**
    - Where: a knowledge-base record (the Fitter builds one file without Tailwind).
    - Book: ch6 (the error).
    - Grade: A (Tailwind docs, memory).
    - Exists: no Tailwind guidance (only a mention in packages/core/src/catalog/steps.ts, line 336).

## 8. Prompting practice for the Fitter

**What the book recommends:**

- R-G-C-S-A-O-V: role, goal, context, specs, accessibility, output, verification.
- A six-question specification with explicit non-requirements (ch4).
- Constrain hard: "give it a box".
- State the output contract: one complete document, nothing else.
- A priority ladder with conflict rules.
- Chain the work: structure, then layout, then tokens, then interaction, then review.
- Few short examples to fix a house style.
- A constraint echo and a fresh start against hidden state.
- Acceptance checklists with grep-style tests and a PASS/FAIL gate.
- Minimal diffs that apply "ONLY the approved fixes".
- For debugging: minimal reproduction, ablation (strip a feature and see whether the fault stays), and restating the constraints.

**What fit-build.md and fit-repair.md already do better:**

- The specification is the Vision: seven files, with tokens used by name and VISION.md deciding conflicts.
- The output contract is explicit: one HTML file at a path, plus `judged.txt`.
- Injection is handled: quoted data is never an instruction.
- Remote loading is banned, and no standard may be claimed.
- Verification is a program, not the model, and the receipt separates measured from judged.
- Repair changes the smallest thing per deviation, re-reads the Floor requirement, runs three rounds at most, never hides anything from the check, and treats "not measured" as different from "no deviation".

The book's model-run acceptance gate is weaker than all of this. The Fitter should not adopt it.

**Gaps that the book exposes in fit-build.md:**

1. **No build order.** Add one sentence: build the structure first (landmarks, headings, the Brief's real texts in VISION.md's order), then apply the tokens, then draw every state (hover inside the gate, `:focus-visible`, active, disabled, as in reference 4.1). Book: ch3, Scaffold-Style-Interact.
2. **No full precedence ladder, and no rule for a design that needs banned technology.** See candidate rule 6. Book: ch3, "Conflicts".
3. **No ban list at build time.** One line could name the failures the model is most likely to write, each already a Floor: `div`/`span` click targets (A8), `role="menu"` for site navigation (reference 4.4), a positive `tabindex` (A17), `outline: none` without a replacement (A7), a placeholder as label (A3), ARIA where a native element exists (A19), visual reordering (A17), and a decorative graphic with a name (A2). The Floors are in VISION.md, but a short "never" list at the point of building is cheap. Book: ch4, "Non-Requirements".
4. **`judged.txt` is not tied to what the program cannot see.** fit-build asks for "one line for each thing that you judged by eye". It could add: for each requirement of VISION.md that the program does not check (outside CHECKED_PART, for example A6, A7, A9, A14, A16, A18, A19 and A20), state what you did and mark it "judged". This turns the book's self-review into honest receipt material instead of a fake PASS. Book: ch3, "No Verifiability" and "Verification layer".
5. **No mechanical self-check for reference integrity before the run.** See candidate rule 1. Until the Fit check covers it, fit-build can say: every `#fragment`, `for` and `aria-*` id reference must resolve, and ids must be unique.
6. **No line on placeholder copy.** Use the Brief's texts as written. Where a text is missing, write a plainly marked placeholder (not lorem ipsum, not `href="#"`) and list it in `judged.txt`. Book: ch3, the "no lorem ipsum" constraint; ch4, the outline. Whether VISION.md already says this I did not fully verify: vision.ts prints the Brief as quoted data, and I found no "lorem" or placeholder rule.
7. **fit-repair: no further gap of substance.** Its "smallest change" and "re-read the requirement" already cover the book's minimal-diff and hidden-state advice. One option: on round 2 or 3, restate in `judged.txt` which earlier change failed, to avoid a loop. Grade C.

**What not to take from the book:** self-explanations and model PASS/FAIL gates treated as evidence; "ensure WCAG compliance" clauses; role framing ("You are a senior frontend engineer") as a quality lever, for which the book offers no evidence; and any CDN, Google Fonts or embed suggestion.
