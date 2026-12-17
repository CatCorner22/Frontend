# Knowledge Base Index

Each source below links to its file in `docs/knowledge/sources/`. Entry format:
`- **[<Title>](sources/<slug>.md)** — <one-line summary>. Tags: <tags>. Ingested: <date>.`

How to read an entry: a source filed as a "search summary" means that only the search engine's summary of the listed pages was seen. Nobody read the pages themselves. The Catalog marks such a source as "seen only as a search snippet".

## Looks and styles

- **[Search summary: the American West look in graphic design](sources/american-west-graphic-style.md)** — Wood-type and slab-serif poster lettering, dense centered layouts, and a sun-faded palette of rust, tan, cream, black, and faded blue. Tags: look, american-west, lettering, palette. Ingested: 2026-11-13.
- **[Search summary: the futuristic screen look (film and game interfaces)](sources/futuristic-screen-look.md)** — Dark screens with one neon color, grids and technical read-outs, typewriter-style lettering, and glow; one source warns that the look must stay usable. Tags: look, futuristic, dark-page, palette. Ingested: 2026-11-13.
- **[Search summary: the gothic look on the web](sources/gothic-web-look.md)** — Near-black pages with deep red and purple, ornate or blackletter headings, and a warning that dark pages fail when the text blurs into the background. Tags: look, gothic, dark-page, palette. Ingested: 2026-11-13.

## Working method

- **[The owner's skill "verified-build-loop"](sources/verified-build-loop-skill.md)** — A build loop in five layers; only the hooks are enforced by Claude Code, and they block a turn that ends on a failing check or a changed protected file. Tags: method, checks, hooks. Ingested: 2026-11-15.

## Browser behavior and test methods

- **[Measurements: browser storage across a reload, with and without a script that reads storage at the start of the load](sources/browser-storage-across-reload-measurements.md)** — A plain write and a full storage both survive a reload (0 losses in 410 trials); a test script that reads storage at the first instant of a load sometimes sees an empty storage and then destroys earlier writes (11 losses in 52 trials). Tags: browser-storage, test-method, measurement. Ingested: 2026-11-13.

- **[Measurements: what one slider step costs on the Step "Main color", before and after three changes](sources/slider-step-cost-measurements.md)** — One slider step cost about 70 milliseconds of main-thread work; a memory of built documents, shared colors, and lower-priority pictures brought it to about 56; the rest is the two previews that must be redrawn. Tags: measurement, speed, test-method. Ingested: 2026-11-13.

- **[Measurements: how long each kind of action in the Studio takes until its result is drawn](sources/studio-action-delay-measurements.md)** — Every action is drawn within 24 to 72 milliseconds; a change of the preview width took 152 and now takes 48; memory stays level over a long session. Tags: measurement, speed, test-method. Ingested: 2026-11-14.

## Earlier chapters (written before this index; not in the source format)

Two chapters, each with a data file, came first. Research helpers (AI assistants given one research task each) wrote them on 2026-11-13; nobody has reviewed them. They summarize many sources at once, so they have no entry in the format above.

- **[01 · Perception and cognition](01-perception-and-cognition.md)**, with its records in `kb-perception-cognition.json`.
- **[02 · Aesthetics, satisfaction, and intuitiveness](02-aesthetics-satisfaction-intuitiveness.md)**, with its records in `kb-aesthetics-satisfaction.json`.

## Research of 2026-11-14 (four data files; not in the source format)

Four AI assistants wrote 76 records on 2026-11-14, one research task each (decision D52); nobody has reviewed them. Nearly every study was seen only as a search summary: the network blocked most research sites. The overview, with one table per file and the count of how each file's sources were seen, is **[03 · Research of 2026-11-14](03-research-of-2026-11-14.md)**.

- `kb-language-reading.json`: 20 records on reading (sentences, familiar words, headings, line length, letter size, error messages, reading speed). Tags: reading, language.
- `kb-mathematics.json`: 20 records on the arithmetic of design (size scales, spacing, balance, color arithmetic, the contrast formula, pointing and choice). Tags: mathematics, measurement.
- `kb-eye-and-beauty.json`: 20 records on where people look and what they prefer, and on what brain studies do not show. Tags: eye-tracking, preference.
- `kb-japanese-design.json`: 16 records on Japanese design (the ideas behind the minimal look, where the popular lists come from, the counter-evidence of dense Japanese web pages). Tags: look, japanese-design.

Ingested: 2026-11-14.

## Review of a reference volume (2026-12-07)

- **[Kimi's volume "The Complete Frontend UI/UX Reference & North Star Manual"](sources/kimi-reference-volume.md)** — A 260-page reference written by an AI model; about a third serves Frontend Focus, and it carries errors in standards facts, CSS facts and research citations, each corrected in `docs/reference/ui-ux-reference-v2.md`. Tags: reference, accessibility, css, components, research-claims, review. Ingested: 2026-12-07.
- `kb-reference-review.json`: 14 records drawn from the review (decision D92). Six research helpers proposed them; the builder merged duplicates (four records on `aria-disabled` became one, two on automated checks became one) and re-read the key sentences of the W3C sources. Eleven rest on pages read in full; two (`alert-fatigue-override`, `disclosed-defaults-still-work`) rest only on search summaries, as their sources say; one source of `design-tokens-format-2025-10` was not opened. Each record carries a review date (`reviewBy`, 2027-12-07), a field the older data files lack. `alert-fatigue-override` uses the evidence kind `peer-reviewed-observational`, which the older files do not use. The review also added two sources, two design moves and one caveat to the existing record `color-not-alone`. Tags: states, css, overlays, verification, storage, cognitive-accessibility.

The owner's two schedules that the volume reproduced are in `docs/sources/` as text: `2026-12-07-anvil-roadmap.md` and `2026-12-07-audit-rubric.md`. They are the owner's source files, not knowledge-base records; Version 2, chapter 12, says what it uses from them and what it rejects.

## Two books on prompting a model to write front-end code (2026-12-08)

- **[Ribeiro, "Prompting Tailwind CSS for Frontend Development" (2026)](sources/prompting-tailwind-css-ribeiro-2026.md)** — A sound method (context, constraints, stages, review; never trust the model's account of its own code) wrapped in code that breaks hard rule 7 and teaches Tailwind version 3 habits under a version 4 title; its own samples show the model meeting listed constraints and dropping unlisted ones. Tags: prompting, tailwind, ai-assisted-coding, review, accessibility, css. Ingested: 2026-12-08.
- **[Adedeji, "Prompting HTML and CSS for Frontend Development" (2026)](sources/prompting-html-css-adedeji-2026.md)** — Prompts as small specifications with an acceptance checklist, an order of priority for conflicting rules, and a list of measurable mistakes that models make in HTML and CSS; its samples lazy-load the first image and claim "WCAG AA" from screenshots. Tags: prompting, html, css, ai-assisted-coding, review, accessibility, forms. Ingested: 2026-12-08.
- `kb-prompting-books.json`: 10 records drawn from both books (decision D93). Four research helpers read the books in full; the builder checked the facts the records rely on: the W3C Selectors Level 4 draft and the Custom Properties specification, web.dev's page on lazy loading, Tailwind's published package 4.3.5, and the contrast ratios (recomputed with the WCAG 2 formula). Five records rest on the books alone and take grade C. Each carries a review date (`reviewBy`, 2027-12-08). The four analyses are in `docs/research/13-prompting-books/`. Tags: prompting, verification, states, forms, color, css, copy.
- **Full notes on both books, first page to last (`books/`)**, ingested 2026-12-08 at the owner's request ("All of the books from the first page to the last… please just ingest the content for future use"; decision D102). Four research helpers each read one part in order, every line, and wrote paraphrased notes with source line ranges and at most two short quotes per section; the files are notes, not copies. Each file flags where the book breaks this repository's rules (CDN scripts, remote fonts, analytics) and where the book errs; those flags rest on the helpers' own knowledge unless the file says otherwise, and nobody has reviewed them yet.
  - `books/tailwind-part1.md`: Ribeiro, front matter and chapters 1 to 5 (source lines 1 to 8489).
  - `books/tailwind-part2.md`: Ribeiro, chapters 6 to 10 and the index (source lines 8490 to 15704, the end).
  - `books/html-css-part1.md`: Adedeji, front matter and chapters 1 to 5 (source lines 1 to 5257).
  - `books/html-css-part2.md`: Adedeji, chapters 6 to 13 and the index (source lines 5258 to 11495, the end).
