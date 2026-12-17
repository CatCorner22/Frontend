# Prompting Tailwind CSS for Frontend Development, chapters 6 to 10: what Frontend Focus can use

## 1. Book facts

- **Title** (from the footer of each chapter file): *Prompting Tailwind CSS for Frontend Development: Build Responsive Tailwind CSS Interfaces, shadcn/ui Components, Modern Dashboards, and Production Frontends Faster with AI Prompt Engineering*.
- **Author, publisher, year**: Charles Reis Ribeiro; Orange Education / AVA; 2026. These come from the assignment; I did not read the front matter.
- **What I read**: chapters 6 to 10 in full (ch06.txt to ch10.txt), including the multiple-choice questions and the footnotes. I stopped at the Index (ch10.txt, line 551).
- **Page numbers**: the text files carry none, so this analysis cites chapter and section headings only.

The chapters:

- **6. Build a Calculator, a Web Scraper, and More.** Four projects: a calculator built with Alpine.js; a React headline extractor that goes through public CORS proxies; a landing page built on the Tailwind Play CDN; and a Chart.js dashboard.
- **7. Debugging and Optimization with AI Help.** GPT-4, Copilot, Cursor and the AI features of Chrome DevTools. Prompt templates for bugs, tests, refactoring and Lighthouse findings. Common Tailwind mistakes. A practice exercise on a profile card.
- **8. Collaborating with AI in Pair Programming Workflows.** The person steers (the "Navigator") and the AI writes (the "Driver"). The cycle plan, generate, review, refine. A review checklist and version control as a safety net. Walkthroughs in Cursor, Copilot and Claude Code.
- **9. Limitations, Ethics, and Human Supervision in AI-Assisted Development.** The AI as an inexperienced "intern". Lost context, invented answers ("hallucinations"), weak business logic and technical debt. AI drifting away from a Tailwind design system. Accessibility bias, copyright and open-source licences. Human review, security, and "managerial" prompts.
- **10. Continuous Learning in AI Frontend.** Generator tools such as v0 and Meku. shadcn/ui and owning the code it gives you. Libraries that supply behaviour without styling ("headless" libraries). TypeScript as a contract that constrains the AI. A prompt template with Goal, Constraints, Inputs, Output Format and Non-Goals. Communities and principles of responsible AI.

## 2. Summary

These chapters teach a working method more than Tailwind. Give the AI context, the result you expect and the evidence. Work in stages. Let the AI draft and let a measurement or a person decide. Never trust the AI's own account of what it did.

That method agrees with the Fitter's design: measure first, keep "measured" apart from "judged by the model", and repair within a fixed budget. Chapter 9 gives that design useful outside support.

The book's code is unreliable. It loads scripts from CDNs, uses `eval()`, removes the focus outline and draws a ring in its place (`focus:outline-none focus:ring-*`), has icon buttons with no name, uses colour pairs that fail contrast, and mixes version 3 and version 4 Tailwind syntax. It also contains several plainly wrong statements about breakpoints, spacing and packages (section 5).

For Frontend Focus, the value is about a dozen process ideas. The code is useful only as a list of the bad defaults an AI produces, which the Fitter must guard against.

## 3. Key concepts worth keeping

1. **Measure first, then let the AI interpret the measurement.**
   - Book: ch 7, "Chrome DevTools and Lighthouse"; footnote 4 ("rely on DevTools' standard diagnostic data as your primary source of truth").
   - Use here: confirms that `fit-check` runs before `fit-repair`. It argues for putting the measured value and the expected value in every deviation line that `fit-repair` reads.
2. **The AI's explanation of its code is a separate, untrusted output.**
   - Book: ch 9, "The 'Hallucination' Problem".
   - Use here: supports the Honest receipt and the rule that every repair round is measured again. The book's stated cause is wrong (5.4); the conclusion stands.
3. **AI-written interface code fails accessibility unless asked.** The CodeA11y study found that, without explicit prompting, the assistant rarely produced accessible code, and developers could not check what it produced.
   - Book: ch 9, "Algorithmic Bias and the Accessibility Blindspot".
   - Use here: supports writing every Floor into `VISION.md` in plain words, and keeping the "still needs a person" column.
4. **A bug report to an AI has three parts: what happens, what should happen, and the evidence.**
   - Book: ch 7, "Crafting Prompts for Error Analysis"; Table 9.3.
   - Use here: the input to `fit-repair`.
5. **Tell the AI what it must not change** ("do not change existing behavior").
   - Book: ch 8, "The Art of Strategic Prompting", Tip; Table 9.3.
   - Use here: `fit-repair` already says "Change nothing else."
6. **Plan, generate, review, refine.**
   - Book: ch 8, "The 'Plan-Generate-Review-Refine' Cycle".
   - Use here: `fit-build` has no planning step (section 8).
7. **Do not ask for everything at once; each prompt narrows the last.**
   - Book: ch 6, Project 3, the "Remember:" box.
   - Use here: `fit-build` asks for every Decision, craft rule and Floor in one step.
8. **Structure a prompt as Goal, Constraints, Inputs, Output Format, Non-Goals.**
   - Book: ch 10, "Role-Based Prompting".
   - Use here: a frame for `fit-build`. Its missing part is the list of Non-Goals.
9. **Say what to do, not only what not to do.**
   - Book: ch 10, "Chain-of-Thought and Iterative Feedback Loops".
   - Use here: `fit-build`'s rules are mostly prohibitions.
10. **Ask for every state: the main action, errors, empty results, loading, and feedback.**
    - Book: ch 10, "Defining Visual Principles and Accessibility".
    - Use here: the component contracts (chapter 4 of the reference volume) and open question 11.
11. **The AI answers only what you ask; it volunteers nothing.**
    - Book: ch 7, Table 7.1.
    - Use here: argues for written checklists (the Floors and craft rules) over free prompting.
12. **Stray raw values erode a design system. Block them with a program, not only with the prompt.**
    - Book: ch 9, the text after Table 9.1; ch 10, "Token Integrity".
    - Use here: the Fit check already flags any colour that is not one of the Vision's colours. Spacing has no such check (rule 7.6).
13. **Use one class per CSS property on each element.** When two classes conflict, the order of the rules in the stylesheet decides, not the order of the classes in the HTML.
    - Book: ch 7, "Redundant or Conflicting Utility Classes".
14. **Pair every hover effect with a focus effect, and never remove an outline without a replacement.**
    - Book: ch 7, "Accessibility and Contrast Issues".
    - Use here: the craft rules `focus-ring` and `hover-with-a-pointer` already go further.
15. **Check the contrast of the dark-mode colour pairs separately.**
    - Book: ch 7, same section.
    - Use here: the Fit check reads each width with motion reduced and with motion allowed, but not in a light and a dark colour scheme. Confirm whether a dark Direction is measured.
16. **Test widths between the breakpoints, not only phone and desktop.**
    - Book: ch 7, "Layout Breakpoints".
    - Use here: the Fit check reads 375, 768 and 1280 px.
17. **Use complete class names.** Tailwind finds classes by scanning the source text, so a class name assembled from strings never gets its CSS.
    - Book: ch 7, "Edge-Case: JIT Mode Issues".
18. **Check the AI's output against the type scale, the spacing tokens and the component states to prevent "style drift".**
    - Book: ch 8, footnote 2.
    - Use here: this is what the Fit check does.
19. **Use a behaviour library (such as Radix) for modals, dropdowns and tabs; use plain HTML for cards and layout.**
    - Book: ch 10, "Utilizing Headless and Accessible Libraries".
    - Use here: agrees with sections 4.3 and 4.4 of the reference volume. Relevant to Templates 3 and 4.
20. **Make a copy before each AI change; review changes in small pieces.**
    - Book: ch 8, "Essential Safeguards".
    - Use here: open question 5 (a copy before each repair round).
21. **Review the prompt, not only the code; label what the AI wrote.**
    - Book: ch 9, "The Art of Validation".
    - Use here: the Vision plus `fit-build.md` is the prompt, and the receipt records a checksum of each Vision file.
22. **Watch for invented package names.** An attacker can later publish a package under a name the AI made up.
    - Book: ch 8, the review checklist.
    - Use here: hard rule 7 already requires recording a package check.

## 4. Notable short quotes and numbers

1. "deferring deep optimizations or accessibility audits to later chapters." (ch 6, Introduction)
2. "When using any tool such as GitHub Copilot or ChatGPT, do not ask for everything at once." (ch 6, Project 3, "Remember:")
3. "use DevTools to verify the actual data, such as which styles are truly applied or why an element is failing a contrast check, before inviting an AI to interpret the situation." (ch 7, "Chrome DevTools and Lighthouse")
4. "A high accessibility score translates to an inclusive product" (ch 7, same section). This is wrong; see 5.2.
5. "it answers what you ask, so if you forget to ask about a certain aspect, it will not volunteer it unprompted." (ch 7, Table 7.1)
6. "If you only used lg:grid-cols-2, that stops taking effect above 1279px" (ch 7, "Layout Breakpoints"). This is wrong; see 5.2.
7. "Explicitly adding a constraint such as “do not change existing behavior” or “maintain existing state logic”" (ch 8, "The Art of Strategic Prompting", Tip)
8. "The AI's natural language explanation of its code must be treated as a separate, unrelated, and equally untrustworthy output." (ch 9, "The 'Hallucination' Problem")
9. "found that 96.3% of home pages had detected WCAG 2 failures." (ch 9, "Algorithmic Bias"; the 2023 WebAIM Million survey, cited through a third party's PDF)
10. "Without explicit prompting, the AI assistant rarely produced accessibility-compliant code" (ch 9, same section; the CodeA11y study, which I did not check)
11. "referencing deprecated packages (such as @tailwindcss/postcss)" (ch 9, "Tailwind-Specific Failures"). This is wrong; see 5.4.
12. "Providing instructions on what to do instead of what not to do also increases accuracy." (ch 10, "Chain-of-Thought and Iterative Feedback Loops")

## 5. Errors and risky advice

I had no web access, so every item is marked by how I know it.

- **"computed"** means I calculated the contrast ratio with the WCAG 2.x formula, using Tailwind's version 3 colour values. Version 4 defines its colours differently (in OKLCH), so its ratios differ slightly.
- **"from memory"** means I did not check a primary source.

### 5.1 Chapter 6

**Scripts loaded from CDNs, against hard rule 7 and Floor S2.**
- Alpine.js from jsDelivr with the version written as "3.x.x". That is a placeholder, not a real version.
- Alpine.js from unpkg with no version at all.
- `https://cdn.tailwindcss.com`, the version 3 "Play CDN". Tailwind says it is not for production (from memory).
- Chart.js from jsDelivr.

**"Refresher: Setting up a Tailwind + Alpine.js Project."**
- It runs `npx tailwindcss init`. Version 4 has no `init` command and no `tailwind.config.js` file.
- The same section then uses version 4's `@import "tailwindcss"`, so the steps mix two versions (from memory).

**Calculator.**
- `eval()` runs whatever the display holds. Floor S3 forbids `eval`, and chapter 9 later calls this exact use a remote-code-execution flaw.
- The display field has no label (Floor A3).
- `focus:outline-none` removes its focus indicator with nothing in its place (Floor A7).
- The operator buttons show bare symbols ("*", "/") with no name a screen reader can say.
- The prose does not match the code. It promises a "Basic Calculator" title, a display that starts at "0" and buttons that "wrap appropriately". The code has no title, an empty display, and a four-column grid that never wraps.

**Scraper.**
- `focus:ring-opacity-50` is version 3 syntax that version 4 removed (from memory).
- `outline-none` with a `ring` is presented as good accessibility. In version 4, `outline-none` really removes the outline, and the ring (a box shadow) disappears when Windows high-contrast mode forces its own colours. Version 4's `outline-hidden` keeps an outline in that mode (from memory). The reference volume (4.1) grades this behaviour A.
- `transition-all` breaks the craft rule `short-moves`.
- The URL field is `type="text"` rather than `type="url"`.
- The code is broken: `const = useState();` and `aconst text`.
- It sends every request twice: once to AllOrigins, whose result it ignores, then through five public proxies.
- `role="alert"` is attached to a box that appears together with its message, so screen readers may not announce it (reference 4.3).
- It tells a version 4 project to keep a `tailwind.config.js`.

**Landing page.**
- The menu button is an icon only: no name, no `aria-expanded`, and `focus:outline-none` (Floors A4, A7, A19).
- It has two navigation regions, neither with a label.
- The hero image loads from `images.unsplash.com` without `width` and `height` (Floor P4, and a request to another site).
- The prompt asks for a "responsible menu" (sic), and one prompt is missing from the text ("A prompt such as `` will guide").
- The footer's grey on dark grey (`text-gray-500` on `bg-gray-800`) measures 3.04:1, below 4.5:1 (computed).

**Dashboard.**
- White on `#10b981` measures 2.54:1 (computed), and `hover:opacity-80` makes it fainter.
- The `<select>` removes its outline and names a ring colour but sets no ring width. Without the `@tailwindcss/forms` plugin it shows no focus indicator and no border. The snippet looks copied from Tailwind UI without that plugin.
- The charts are drawn in `<canvas>` with no text alternative (WCAG 1.1.1).
- The theme colours sit in a `<style type="text/tailwindcss">` block next to a compiled `output.css`. Only the browser build of Tailwind reads that block, so the colours come back empty (from memory).

### 5.2 Chapter 7

**"Layout Breakpoints."**
- Claim: `lg:grid-cols-2` "stops taking effect above 1279px". Wrong: `lg:` means "1024 px and wider" and applies at every larger width.
- Claim: `p-4 sm:p-2 md:p-8` means "4px ... 2px ... 8px". Wrong: they are 16 px, 8 px and 32 px.
- It uses `@screen` and "custom screens in config", which are version 3 features.
- It calls container queries "emerging". Version 4 has them built in (from memory).

**"Crafting Prompts for Error Analysis."**
- The sample error message "TailwindCSS class not found: bg-prple-500" does not exist. Tailwind silently ignores an unknown class in markup; only `@apply` with an unknown class fails (from memory).
- `bg-blue-500:active` is treated as a real class that was not generated. It is not valid syntax.

**"Accessibility and Contrast Issues."**
- The AI's suggested fix "text-yellow-600 or text-yellow-700" for yellow on white is only half right. yellow-600 measures 2.94:1 and fails; yellow-700 measures 4.92:1 and passes (computed). This shows why an AI's contrast advice must be measured.
- Claim: Lighthouse flags colour used as the only signal ("required fields in red"). Wrong: automated tools cannot detect that in general (from memory).

**"Chrome DevTools and Lighthouse."**
- "A high accessibility score translates to an inclusive product" is false. Automated tools "can not determine accessibility" (W3C, quoted in chapter 5 of the reference volume). It also breaks hard rule 8.

**Lighthouse page-size limits.**
- The chapter contradicts itself: "~1,500" elements in one place, "~800/~1,400" in another. My memory, unchecked: Lighthouse warns above 800 elements and fails above 1,400.

**"Performance Tuning Prompts."**
- PurgeCSS, "enabling JIT mode", trimming the palette, and "5.5 MB of CSS down to 3.5 KB" are advice from Tailwind version 2. Since version 3, Tailwind generates only the classes a page uses.
- "Using CDN for the Tailwind CSS file" is wrong, and it breaks rule 7.
- "Collapse classes to only render certain elements" is wrong: `collapse` sets `visibility: collapse`, and the element still renders (from memory).

**"Redundant or Conflicting Utility Classes."**
- The chapter says `w-1/2` may win over `w-full` by "specificity". Both have equal specificity; the order of the rules decides.
- The library `tailwind-merge` keeps the last of two conflicting classes, not the most "specific" one (from memory).

**"Prompting AI to Generate Tests."**
- Its tests assert that a class name is present. That is brittle: a class can be present and still not apply. Test what the person sees and does instead.

**Practice exercise.**
- The solution text promises a focus ring, but the solution code has none.
- Its button, white on `bg-blue-500`, measures 3.68:1 and fails (computed), while the exercise asks the reader to confirm that contrast "passes standards".

**Overclaims and editing errors.**
- "Copilot often will not suggest" a class that does not exist; the book's own code contains removed classes.
- Cursor's "near 100% pass rates" is the vendor's marketing.
- "3-5x faster" has no source.
- Footnotes 5 and 6 are identical.

### 5.3 Chapter 8

**Claude Code facts that were already old.**
- The book calls the model "comparable to 'Claude 2'", gives a context of "up to 100k tokens", and says the VS Code extension is "in beta". For 2026 these are out of date: the models take 200k tokens or more, and the extension is generally available (from memory).
- It installs with `npm install -g`. Anthropic now recommends its native installer (from memory).

**CLAUDE.md.**
- The book says CLAUDE.md is "remember[ed] ... in all interactions". In fact it is loaded into the model's context once, at the start of a session, and it guides rather than enforces. That is why this repository adds hooks (decision D56).

**Cursor.**
- The comparison table says Cursor is "Not designed to run arbitrary shell commands". Cursor's agent does run terminal commands, with approval.
- The book's `.cursorrules` file is Cursor's older format (from memory).

**Walkthroughs.**
- The main button, white on `bg-blue-500`, measures 3.68:1 (computed).
- The card grows on hover (`hover:scale-105`) and the menu slides down, both with no setting for people who ask for less motion.
- The dark-mode toggle gets a label (`aria-label`) but no `aria-pressed`, so a screen reader cannot tell whether it is on (WAI-ARIA 1.2, from memory).

### 5.4 Chapter 9

**"The 'Hallucination' Problem."**
- The book says the AI's "code-generation model and its text-generation (explanation) model are not logically bound". Wrong: one model writes both the code and the explanation. Its explanations are still unreliable, so the advice to verify the code stands.

**"Tailwind-Specific Failures."**
- It calls `@tailwindcss/postcss` a deprecated package. Wrong: it is the current, official version 4 plugin for PostCSS (from memory).
- "The tailwind.config.js file is the project's design system". Out of date: version 4 keeps tokens in CSS, under `@theme`.
- "AI tools ... cannot read a user's local tailwind.config.js". Chapter 8 shows Cursor and Claude Code reading it.
- "Will never ... use @apply". Chapter 7 shows an AI suggesting it.
- AI is "functionally ignorant" of container queries, subgrid and `:has()`. Overstated: these shipped in 2022 and 2023.

**"Context Window Collapse."**
- The context window is "functionally non-existent" here, but "huge" in chapter 8.
- The figure "99% per decision, 200 decisions, 13% chance of no error" is arithmetically right (0.134). It holds only if decisions are independent and nothing catches the errors, so it is not "a mathematical certainty".

**"GPL Contamination."**
- "Forced to open-source its entire project" is overstated. A GPL breach is usually settled by damages, a court order to stop, or removing the code (from memory; not legal advice).
- The "35%" figure comes from a vendor's blog.

**"Does v. GitHub."**
- The book says the claims were "not just for copyright infringement". My memory, unchecked: the case did not claim copyright infringement directly; it rested on the DMCA and on breach of the licences.

**"HITL Framework."**
- EU AI Act Article 14 applies to high-risk AI systems. A coding assistant is not one, and a commit message is not "a legal document demonstrating compliance" (from memory).

**Citations.**
- The claim credited to "NYU researchers" (footnote 5) points to the same Veracode blog as footnotes 4 and 6.

**Wording against hard rule 8.**
- The book asks for audits "for WCAG and ARIA compliance".

**Contradiction across chapters.**
- Chapter 9 lists `eval` on a maths string as a flaw; chapter 6 ships exactly that.

### 5.5 Chapter 10

- **Outdated performance advice.** It tells the reader to prompt the AI for "purging and tree-shaking" and to review for it. That is version 2 advice: the build tool does it, not the AI.
- **Wrong library labels.** It calls Chakra UI and Ant Design "Headless and Accessible Libraries". Both come with their own styling; Headless UI and Radix are the libraries without styling.
- **Wording against hard rule 8.** "Must achieve WCAG AA compliance", and tools that "implement compliant fixes". No tool can establish conformance.
- **Tokens in two places.** "Token Integrity" puts tokens in `tailwind.config.js`, while the chapter's own introduction describes version 4, which keeps them in CSS.
- **Unsourced or stale claims.** A "50% improvement" for Gemini 3, with no source. Hyper-personalisation predicted to be "the norm by 2025", stale in a 2026 book.
- **Wrong self-reference.** The chapter calls itself "Additional Resources and Communities...", which is not its title.

## 6. Conflicts with the repository

1. **Scripts from other sites.**
   - Book: `<script src="https://cdn.tailwindcss.com"></script>` (ch 6, "Initial Setup"; ch 7, both DevTools examples).
   - Repository: CLAUDE.md rule 7: "No CDN scripts, no remote fonts, no analytics." Floor S2: "The page loads no script, stylesheet, or font from another site."
2. **eval.**
   - Book: `this.display = eval(this.display).toString()` and "using eval() on a controlled input may be acceptable" (ch 6).
   - Repository: Floor S3: "no `eval`, `new Function`, or string-argument `setTimeout`/`setInterval`."
3. **Focus indicator.**
   - Book: `focus:outline-none focus:ring-2 focus:ring-blue-500`, presented as accessibility (ch 6, scraper).
   - Repository: reference 4.1: "A `box-shadow` ring with `outline: none` vanishes in forced-colors mode." Craft rule `focus-ring`: "Style `:focus-visible`, never plain `:focus`, with a solid outline ... Never remove an outline without a replacement."
4. **Transitions and motion.**
   - Book: `transition-all` (ch 6); a card that grows on hover, `hover:scale-105` (ch 8).
   - Repository: craft rule `short-moves`: "never write `transition: all`". Craft rule `less-motion`: stop movement when the device asks for less motion (`prefers-reduced-motion: reduce`). Craft rule `hover-with-a-pointer`: put every `:hover` rule inside a test for a fine pointer that can hover. Version 4's `hover:` reportedly applies only on devices that can hover (from memory). That is close to the craft rule but not the same test.
5. **Claims about output.**
   - Book: "A high accessibility score translates to an inclusive product" (ch 7); "must achieve WCAG AA compliance" (ch 10).
   - Repository: hard rule 8 ("Never write ... 'accessible' as a claim about output"); reference chapter 5: "An automated scan assists; it does not decide."
6. **Announced messages.**
   - Book: `{error && (<div ... role="alert">...)}` (ch 6), so the alert box appears together with its message.
   - Repository: reference 4.3: the message sits in an element "that exists before the text changes (WCAG 4.1.3 ...)".
7. **Disabled buttons.**
   - Book: `disabled:bg-slate-400 disabled:cursor-not-allowed` "provid[es] clear feedback" (ch 6). That is a grey colour and a cursor, with no reason in words; white on slate-400 measures 2.56:1 (computed).
   - Repository: reference 4.1: "say in text why the control is unavailable ... a dim control alone may be unreadable."
8. **Images from other sites.**
   - Book: the hero image loads from `images.unsplash.com` (ch 6).
   - Repository: the Fit check's requests measure (S2) counts any request to another site as a deviation.
9. **When accessibility is handled.**
   - Book: "deferring ... accessibility audits to later chapters" (ch 6).
   - Repository: the Floors are written into the Vision before anything is built (decisions D13, D69).
10. **What CLAUDE.md can do.**
    - Book: CLAUDE.md is remembered "in all interactions" (ch 8).
    - Repository: CLAUDE.md: "Hooks (small programs that Claude Code runs by itself) enforce the checks; these lines say how to work."
11. **Tracking visitors.**
    - Book: personalising pages from "scroll speed and click behavior" (ch 10).
    - Repository: CLAUDE.md: "Do not add accounts, payments, analytics, or marketing features."

## 7. Candidate rules and guidelines for the repository

Grades follow the brief:

| Grade | Meaning |
|---|---|
| A | A published standard states it. |
| B | Large practitioner or standards-body guidance. |
| C | One practitioner (this book). |
| D | Folklore. |

I searched the repository (with grep) before deciding whether each rule exists.

**7.1. Style the page by hand, with the token names.**
- Rule: write the page's CSS in the page itself, using the names in `tokens.css`. Use no CSS framework that needs a script or a build step (not the Tailwind Play CDN, not Alpine.js). Write every class name in full.
- Where: `fit-build.md`, Rules. It would add a "do this instead" to "Load nothing from another site".
- Book: ch 6 (all four projects); ch 7, "JIT Mode Issues".
- Grade: B (OWASP guidance, through Floor S2), plus hard rule 7.
- In the repository: partly. Floor S2, rule 7, the requests measure, and `fit-build`'s prohibition all exist. Nothing names the Play CDN or says how to style instead.

**7.2. The Fit check measures part of Floor A7 (visible focus).**
- Rule: when a control has keyboard focus, its outline is not `none`, or the token's focus style applies.
- Where: `plugin/fit/src/floors.ts`. Needs the owner's approval.
- Book: ch 6 (three projects remove the outline); ch 7.
- Grade: A (WCAG 2.4.7).
- In the repository: the rule exists (Floor A7, the `focus-ring` craft rule, reference 4.1), but no program measures it. A7 is missing from the list of checked Floors.

**7.3. Every state uses a measured token colour pair.**
- Rule: every colour pair a state uses (hover, focus, pressed, disabled, error, dark scheme) is a token pair that has been measured. Any new pair goes into `judged.txt`.
- Where: `fit-build.md` step 3; a note in reference 4.1.
- Book: ch 7 (dark mode; the yellow-600 advice); ch 8.
- Grade: A (WCAG 1.4.3 and 1.4.11 apply in every state).
- In the repository: partly. The Fit check flags colours that are not in the Vision, but it measures contrast in the default state only. Reference 4.1 marks hover contrast as not checked.

**7.4. Build the error, empty, loading and success states.**
- Rule: give each with words, and place them in a region that announces changes.
- Where: craft rules for Templates 2 to 4; `fit-build`.
- Book: ch 10, "Defining Visual Principles"; ch 6.
- Grade: C; B for the announcement part (WCAG 4.1.3).
- In the repository: open question 11; the contracts in reference 4.1 and 4.3. Not in `fit-build`.

**7.5. Toggles report their state.**
- Rule: a menu button carries `aria-expanded` and `aria-controls`. An on/off toggle carries `aria-pressed`, or is a native checkbox.
- Where: reference 4.4; `fit-build` when the Vision has a folding menu.
- Book: ch 6 (landing-page menu); ch 8 (Claude Code navigation bar).
- Grade: A (WAI-ARIA 1.2, from memory).
- In the repository: partly. Floor A19's "person" text mentions `aria-expanded`; `aria-pressed` appears nowhere.

**7.6. The Fit check flags spacing that is not a token.**
- Rule: flag any margin, padding or gap that is not one of `--space-1` to `--space-32`.
- Where: `plugin/fit/src/fit.ts`, a new measure. Needs the owner's approval.
- Book: ch 9, the text after Table 9.1; ch 10, "Token Integrity" (`p-[17px]`).
- Grade: C.
- In the repository: `VISION.md` already says "use no spacing that is not one of them", but no program measures spacing.

**7.7. Copy the page before each repair round.**
- Rule: save a copy, for example `build.round-N.html`, before each round.
- Where: `fit-repair.md`, before step 2.
- Book: ch 8, "Essential Safeguards".
- Grade: C.
- In the repository: only as open question 5.

**7.8. Each repair round lists its changes.**
- Rule: one line per deviation that says what was changed.
- Where: `fit-repair.md` step 4.
- Book: ch 7, the refactoring template; ch 9, "Rule 4: Label Everything".
- Grade: C.
- In the repository: partly. `judged.txt` records judgments, not a list of changes.

**7.9. A fix counts only when the new receipt shows it.**
- Rule: Claude's own report that it fixed something is not a measurement. A deviation is gone only when the next receipt no longer lists it.
- Where: `fit-repair.md`, Rules.
- Book: ch 9, "Hallucination".
- Grade: C.
- In the repository: in substance (step 5 re-runs the check). The sentence itself is missing.

**7.10. Charts carry a text alternative and do not rely on colour alone.**
- Rule: a chart carries a text alternative (a data table, or a name and a description). Its series differ by more than colour, and each series stands at 3:1 or more against its neighbours.
- Where: a craft rule or a Floor note for Template 3.
- Book: ch 6, Project 4.
- Grade: A (WCAG 1.1.1, 1.4.1, 1.4.11).
- In the repository: partly, in the "person" texts of Floors A6 and A16, and in the chart palette that `vision.ts` writes.

**7.11. Read the page at more widths.**
- Rule: add one width between the breakpoints (for example 1024 px) and 320 px.
- Where: the list of widths in `fit.ts`. Needs the owner's approval.
- Book: ch 7, "Layout Breakpoints".
- Grade: A for 320 px (WCAG 1.4.10); C for the width in between.
- In the repository: 320 px is open question 8.

**7.12. Record Tailwind version 4's changes in the knowledge base.**
- Rule: one knowledge-base record of version 4's changes: `@tailwindcss/postcss` is current; `outline-none` versus `outline-hidden`; `ring-opacity` is gone; tokens live in `@theme`.
- Where: `docs/knowledge/`.
- Book: the code in ch 6 and 7; ch 9, "Outdated Knowledge".
- Grade: B (Tailwind's own upgrade guide). Re-read it before recording; I cited it from memory.
- In the repository: no. grep finds no such record.

## 8. Prompting practice for the Fitter

**What the book advises** (chapters 6 to 10):
- Specific context: what happens, what should happen, and the evidence.
- Prompts in narrowing stages.
- Plan before generating.
- Say what must not change.
- Supply tokens and examples.
- Goal, Constraints, Inputs, Output Format, Non-Goals.
- Positive instructions, not only prohibitions.
- Every state of every part.
- Distrust the model's own explanations.
- Copies before changes.
- Ask the model to explain what it changed.
- A fresh session for each task.
- Role prompts such as "Act as a senior developer". The evidence for these is weak, and I do not recommend them.

**What `fit-build.md` and `fit-repair.md` already do well:**
- The goal, the inputs (seven named files) and the output (one HTML file plus `judged.txt`) are explicit.
- They say which file wins when files disagree.
- The Mockup serves as the worked example.
- A program measures, and "not measured" is never "no deviation".
- The receipt keeps measured, judged and still-needs-a-person apart.
- Repair is bounded: "the smallest change ... Change nothing else", at most three rounds, and nothing may be hidden from the check.
- Text from the owner and from the receipt is treated as data, never as instructions. The book never mentions this risk.

The book recommends much of this; the Fitter enforces it in code.

**Gaps:**

1. **No planning step** (ch 8). Add a step 1b to `fit-build`: list the page's sections and, for each, the Floor ids and craft rules it must meet. This also answers the warning that the AI "will not volunteer" what nobody asked (ch 7).
2. **The page is built in one pass** (ch 6). A staged order would be:
   1. semantic HTML and the real texts (Floors A and Q);
   2. styles from the tokens;
   3. states and Overlays;
   4. the security tags in `<head>` (S5 to S8);
   5. a comparison with `mockup.html`. `VISION.md` point 5 asks for this; `fit-build` does not.
3. **No Non-Goals** (ch 10). Name what not to add:
   - a framework, a build step, or the Play CDN;
   - a second page;
   - prices, testimonials or claims the Brief does not contain (open question 7);
   - analytics;
   - script the Vision does not need.
4. **Prohibitions without replacements** (ch 10). After "Load nothing from another site", say what to do instead: put the CSS in a `<style>` element with the token names; serve the fonts from the page's own site in WOFF2 format, as `FONTS.md` says (Floor P9); keep images beside the page, with `width` and `height`.
5. **States are not requested** (ch 10). Neither command asks for the hover, focus, pressed, disabled, error, empty, loading and success states, or for their colour pairs to be token pairs (rules 7.3 and 7.4). The book's own solved exercise shows a model leaving them out: it has no focus style.
6. **No list of changes per round, and no copy before a round** (ch 7, 8, 9; rules 7.7 and 7.8).
7. **No explicit statement that self-reports do not count** (ch 9; rule 7.9).
8. **The repair prompt does not state the expected value** (ch 7). `fit-repair` should have the model read the measured value against the expected one (for example "3.68:1, needs 4.5:1") before editing. After the change, it should check the element's other states. Widths the Fit check never reads can break silently (rule 7.11).
9. **Fresh context per round** (ch 9). All three repair rounds run in one session. The receipt carries the state between rounds, so this is acceptable, but the choice should be recorded as deliberate.

**One observation outside the book.** All four command files declare narrow tools: `fit-build` and `fit-repair` list `Read, Write, Edit`; `fit-check` and `fit-look` list `Read`. Yet each one runs `node`. Because all four share the pattern, this is probably deliberate: those tools run without asking, and `node` asks for permission. I did not verify how Claude Code treats this field in a plugin command. It is worth one test.
