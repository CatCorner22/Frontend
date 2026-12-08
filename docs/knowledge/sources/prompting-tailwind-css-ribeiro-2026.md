# Ribeiro, "Prompting Tailwind CSS for Frontend Development" (2026)

- **Source**: e-book supplied by the owner on 2026-12-08 (EPUB). Not kept in the repository (copyright). Full title: *Prompting Tailwind CSS for Frontend Development: Build Responsive Tailwind CSS Interfaces, shadcn/ui Components, Modern Dashboards, and Production Frontends Faster with AI Prompt Engineering*.
- **Type**: book
- **Author/Origin**: Charles Reis Ribeiro; Orange Education Pvt Ltd, AVA. Technical reviewers Kartik Bhat and Mahdieh Karimi.
- **Published**: July 2026. ISBN 978-81-69646-35-2 (paperback), 978-81-69646-36-9 (e-book).
- **Ingested**: 2026-12-08 (two research helpers read chapters 1–5 and 6–10 in full; the builder checked the facts listed below; decision D93)
- **Tags**: prompting, tailwind, ai-assisted-coding, review, accessibility, css

## Summary

A book on getting a model (ChatGPT, Copilot, Cursor, Claude Code) to write Tailwind CSS. Its method is sound and matches the Fitter's design: give the model context and constraints, build in stages, review every output, and never take the model's own account of its work on trust (chapter 9). Its code is not usable here: nearly every runnable sample loads Tailwind, Alpine.js or React from a content delivery network (hard rule 7), and many samples remove focus outlines, use color pairs that fail 4.5 to 1, or use `role="menu"` for site links. It promises Tailwind version 4 but teaches much version 3 syntax. Its most useful lesson for Frontend Focus is one it shows without meaning to: across about 20 generated samples, the model met the constraints the prompt listed, dropped the ones it did not list, and three times claimed a behavior the code did not provide (a focus trap without its plugin, TypeScript types that never appear).

## Key concepts

- A prompt carries the code, the symptom, the goal and the output format (ch. 1 "Prompt as Interface"; ch. 7 "Crafting Prompts for Error Analysis").
- The model meets listed constraints and drops unlisted ones (ch. 5, tabs against show/hide). Supports writing every Floor requirement as an explicit sentence in the Vision.
- The model's explanation of its code is a separate, untrusted output (ch. 9 "The 'Hallucination' Problem"). Supports the Honest receipt.
- Style a state from the attribute that announces it (`aria-expanded`, `aria-current`) (ch. 4 "Dynamic State Styling", Table 4.1).
- A name that does not exist fails silently: a mistyped Tailwind class does nothing, as an undeclared `var(--name)` does (ch. 3).
- Tokens over one-off values; automated gates against "rogue" hard-coded values (ch. 4 "Authoring Custom Plugins"; ch. 9 Table 9.1).
- Plan, generate, review, refine; the person is the last quality gate (ch. 8).

## Notable quotes and data

- "An AI with no context is like a programmer with no requirements." (ch. 2, "A Quick Note on Context")
- "Inside the <head>, include the script tag for the Tailwind CSS Play CDN." (ch. 2, "The Verification Prompt"; against hard rule 7)
- "focus:outline-none removes the outline when an element is focused." (ch. 3; taught with no replacement)
- "The same attribute that communicates the component's state to a screen reader also drives its visual styling." (ch. 4)
- Contrast of the book's own button colors, recomputed by the builder with the WCAG 2 formula: white on blue-500 (`#3b82f6`) 3.68 to 1; yellow-600 (`#ca8a04`) on white 2.94 to 1, offered in chapter 7 as a fix.

## Checked by the builder (2026-12-08)

The documentation site tailwindcss.com is blocked by this environment's network rules, so the builder read Tailwind's own published package (`tailwindcss@4.3.5` from the npm registry, the latest version on 2026-12-08) instead:

- `theme.css` sets `--spacing: 0.25rem` (so `p-4` is 1 rem, 16 px; the book says 4 px) and `--breakpoint-lg: 64rem` (a `lg:` class applies from 64 rem upward; the book says it "stops taking effect above 1279px").
- `preflight.css` does not remove the browser's focus outline; its only outline rule restores Firefox's focus ring.
- `outline-none` sets only `outline-style: none`; `outline-hidden` also draws a 2 px outline in forced-colors mode. No `bg-opacity-*` or `ring-opacity-*` utility exists in version 4.
- The compiler handles `@config`, `@utility`, `@custom-variant`, `@plugin` and `@container`; "Cannot apply unknown utility class" is an `@apply` error, so an unknown class in markup produces no error.
- `@tailwindcss/postcss` 4.3.5 exists on npm and carries no deprecation mark (the book calls it deprecated).
- Not checked: the Play CDN's "not for production" wording (the documentation is blocked and the browser package has no readme).

## Relationships

- Records: `docs/knowledge/kb-prompting-books.json`.
- Agrees with: the Honest receipt (measured, judged by the model, still needs a person); decision D91 (axe-core is information only); the record `automated-checks-assist-only`.
- Contradicts: hard rule 7 and Floor S2 (CDN scripts and Google Fonts); Floor S3 and S5 (Alpine.js's standard build evaluates expressions at run time, from the helpers' memory, not checked); craft rule `focus-ring`; reference volume 4.4 (`role="menu"` for site links); hard rule 8 ("A high accessibility score translates to an inclusive product").
- Analyses: `docs/research/13-prompting-books/tailwind-ch01-05.md`, `tailwind-ch06-10.md`.
