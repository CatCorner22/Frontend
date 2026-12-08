# Adedeji, "Prompting HTML and CSS for Frontend Development" (2026)

- **Source**: e-book supplied by the owner on 2026-12-08 (EPUB). Not kept in the repository (copyright). Full title: *Prompting HTML and CSS for Frontend Development: Build Responsive Websites, Semantic Layouts, Accessible Interfaces, and Modern UI Components Faster with AI Prompt Engineering*.
- **Type**: book
- **Author/Origin**: Olatunde Adedeji; Orange Education Pvt Ltd, AVA.
- **Published**: May 2026. ISBN 978-93-49887-45-9 (paperback), 978-93-49887-74-9 (e-book).
- **Ingested**: 2026-12-08 (two research helpers read chapters 1–6 and 7–13 in full; the builder checked the facts listed below; decision D93)
- **Tags**: prompting, html, css, ai-assisted-coding, review, accessibility, forms

## Summary

A book on writing prompts that work as small specifications: role, goal, context, specifications, accessibility, output and verification (chapter 3), a component template that ends in an acceptance checklist (chapter 8), and a loop that turns every human correction into a rule for the next draft (chapter 12). Chapter 12's list of mistakes that models make in HTML and CSS (invented elements and attributes, duplicate ids, a button inside a link, classes of a framework the page does not load, unknown properties, `var()` with no declaration) is the most useful part for the Fitter, because a program can measure every item. The book's own samples contain real errors: it lazy-loads every image, calls native CSS nesting invalid, draws a white focus ring on a white page, traps focus in a navigation menu, explains Tailwind breakpoints backwards, and claims "WCAG AA" output from screenshots. It also lets the model grade its own work with PASS or FAIL, which the Honest receipt keeps apart from measurement.

## Key concepts

- The prompt is a contract that ends in an acceptance checklist (ch. 8 "Building Components with Prompt Templates").
- An order of priority for rules that conflict, and "implement the closest ... alternative" when a request needs banned technology (ch. 3 "Conflicts").
- Build in small, reversible passes: structure, content, widths, style, states (ch. 10 "Improving Prompt Flow").
- A taxonomy of invalid markup and CSS that models produce, all measurable (ch. 12 "Structural Hallucinations"; "Styling and Layout Hallucinations").
- A self-check must quote what it found ("List the <h1> and <h2> texts you found"), because models "may exhibit overconfidence ... or drift in their reporting format" (ch. 12 "Improving Reliability with Self-Checks").
- Fix at the token level: "list failures and token-level fixes" (ch. 8).
- Turn each human edit into a rule (ch. 12, "Points to Remember").

## Notable quotes and data

- "models learn patterns, not implementation status." (ch. 12)
- "Models may exhibit overconfidence in their assessments or drift in their reporting format." (ch. 12)
- "Audit these variants for contrast, focus visibility, and hit-target sizes; list failures and token-level fixes." (ch. 8)
- "All images must declare width and height and loading="lazy"" (ch. 12; wrong for the first screen, see below)
- Contrast recomputed by the builder with the WCAG 2 formula: white on `#00bfa5` (the chapter 3 "stronger prompt") 2.33 to 1; white on `#5bc0de` (chapter 7 gradient) 2.09 to 1.

## Checked by the builder (2026-12-08)

- web.dev, "Browser-level image lazy loading for the web" (read 2026-12-08): "Don't lazy-load images that are likely to be in-viewport when the page loads, especially LCP images." The book's rule is wrong for the first screen; Floor P5 is right.
- W3C, Selectors Level 4 (read 2026-12-08): ":user-invalid and the :user-valid pseudo-classes represent an element with incorrect or correct input, respectively, but only after the user has significantly interacted with it." This is the native way to avoid showing an error before anyone types.
- The CSS Nesting Module Level 1 is a published W3C document (the page loads from w3.org). Browser support for native nesting was not checked; the helpers' statement that all current major browsers support it is from memory.
- The HTML standard's sentences on unique ids, `<cite>`, and the `<search>` element were not checked: html.spec.whatwg.org is blocked by this environment's network rules.

## Relationships

- Records: `docs/knowledge/kb-prompting-books.json`.
- Agrees with: Floors A3, A10, A11, A17, Q7; reference volume 4.2 (error timing) and 4.3 (native `<dialog>` with `showModal()`); the Honest receipt.
- Contradicts: Floor P5 (lazy first image); craft rules `focus-ring`, `short-moves`, `hover-with-a-pointer`; Floor A9 and reference 4.1 (it treats 44 px as the WCAG AA minimum; AA is 24 by 24); hard rule 8 ("adheres to WCAG AA accessibility standards"); hard rule 7 (the Play CDN in chapter 6, a YouTube frame in chapter 5); reference volume 9.3 (its fintech prompt asks for SOC 2 badges, testimonials and partner logos the owner never supplied).
- Analyses: `docs/research/13-prompting-books/html-css-ch01-06.md`, `html-css-ch07-13.md`.
