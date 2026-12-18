# Notes on "Frontend Everything", ninth edition (the owner's book)

> Research record, 2026-12-12; rewritten on 2026-12-17. The book is the owner's artifact (claude.ai artifact BFjRMBaoZrVRgerMgeAqD8). The owner exported it as a PDF and shared it on 2026-12-12; the builder read its text in full from the artifact's `book.json`. The first notes were lost with the machine on which they were written, so the builder rewrote these from the session's own record on 2026-12-17 and did not re-read the book. The book is copyrighted: these are notes in the builder's words, not copies. Basis in the Catalog: `owner-file`. Evidence grade: `expert-opinion` for every budget, because the author calls the budgets a proposal.

## Why this record exists

Decision D112 brings four enhancements from the book into milestone M5, and decision D113 narrows the paragraph limit. This record holds the claims that those decisions rest on, so that a later reader can check each claim against the book.

## Chapter 9b: line length

- The unit `ch` is the width of the digit 0 in the current letter style. The digit 0 is wider than an average letter, so a column of 65ch holds about 80 to 85 characters of running text, not 65.
- By the book's arithmetic, a column of 53ch holds about 64 to 68 characters.
- WCAG 2.x success criterion 1.4.8 (level AAA) sets a width of at most 80 characters (40 for Chinese, Japanese, and Korean text).
- The book gives a rule of thumb: an average letter is about 0.8 of the width of the digit 0.
- What the builder measured in this repository (not in the book): at 65ch the Mockup drew lines of up to 86 characters at 768 pixels while the research rule "line-length" said "Holds". With the real letter styles, 56ch drew up to 83 characters and 50ch at most 74. Decision D113 records the measurement.

## Chapters 3b and V9a: cognitive-load budgets for the first screen

- The book proposes budgets for what the first screen of a page asks of a visitor: the number of links, buttons, and fields; filled buttons; words; text colors; text sizes; and strong color fills.
- The budgets that the Catalog records (`packages/core/src/catalog/loadRules.ts`): links, buttons, and fields 12; filled buttons 1; words 120; text colors 4; text sizes 4; strong color fills 2. This record does not say which of the two chapters states which number; the builder did not note that split when reading the book (drift-audit finding, 2026-12-18).
- The author calls these budgets a proposal, not a research finding. The book's own example of a calm page uses five colors, more than its own budget of four.
- The Studio uses the budgets as advice on the Summary ("Holds" or "Does not hold"), never as a Floor.

## Chapter 25c: dark patterns

- The book cites a meta-analysis of "nudges" (Mertens and colleagues, 2022) with an average effect of d = 0.43, and the correction for publication bias (Maier and colleagues, 2022), after which the average effect is about 0. The builder has not read either paper; the figures rest on the book.
- The book quotes the United States Federal Trade Commission's account of dark patterns as designs that trick or manipulate people into choices they would not otherwise make.
- The book names six patterns that a program can find in a page. The session record keeps the four that the Fit check scans for: a box checked in advance, urgency or scarcity wording, wording that shames a visitor who declines, and an accept control much larger than the decline control beside it. The record does not keep the other two; a reader must check them in the book.
- The book names blind spots: a program cannot tell whether a stated scarcity is true, and cannot see a pattern that spans several pages. An empty scan proves nothing.

## What the builder did not check

- The builder did not check the book's citations against their originals.
- The budgets rest on the author's judgment alone.
