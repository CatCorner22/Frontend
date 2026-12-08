# Kimi's volume "The Complete Frontend UI/UX Reference & North Star Manual"

- **Source**: `frontend-ui-ux-complete-reference.pdf` (260 pages, about 96,000 words), uploaded by the owner on 2026-12-07. The repository does not keep the PDF; Version 2 replaces it (`docs/reference/ui-ux-reference-v2.md`).
- **Type**: other (a reference book written by an AI model)
- **Author/Origin**: Kimi, an AI model, at the owner's request. Parts VII.A and VII.B reproduce two schedules that the owner supplied (both now in `docs/sources/`).
- **Published**: not stated; the audit rubric inside it is dated 2026-12-07
- **Ingested**: 2026-12-07 (six research helpers read every page and checked claims against primary sources; the builder re-checked the most consequential findings on w3.org and by computation; decision D92)
- **Tags**: reference, accessibility, css, components, research-claims, review

## Summary

A long reference that mixes four products under the name "Focus" or near it: this repository (Frontend Focus), a separate project `focus-studio` / `focus-north-star` (with a character "Reverie", Supabase, and a plan to sell it), an imagined tool "Craftline", and the "Anvil" workbench of the owner's first schedule. About a third of it serves Frontend Focus. It holds sound material on component states, CSS mechanics, saving, honest receipts and cognitive accessibility, and a set of errors in standards facts, CSS facts and research citations. It cites mostly through hidden links that do not print, and many of its sources are bare labels.

## Key concepts

- What it gets right and Version 2 keeps: a state matrix for every control; one primary action per view; native HTML first; "never say Saved before it is true"; separate what a program measured from what a person must check; COGA as supplemental guidance; a corrected process from Brief to an accepted page.
- What it gets wrong (each with its correction in Version 2, Appendix A): a WCAG criterion "2.3.4" that does not exist; the levels of 2.4.11 and 2.4.12; `var()` inside `@media`; `border-radius: 50%` as a pill; a `box-shadow` focus ring (it vanishes in forced colors); a design-token dimension written as the string `"16px"`; a worked example whose button text measures 3.16:1 against its own 4.5:1 rule; `aria-busy` on a button; misquoted or misdated research (Lindgaard, the "17 ms" figure, banner blindness, MIL-STD-1472, alarm fatigue, Cialdini's "unity", SAMHSA's principles, the FTC's click-to-cancel rule).
- What does not belong to this repository: the sales plan, the other products' file paths and scripts, a Node version (`>=22.12.0`) that this repository does not use, analytics and payments advice for the tool itself, and APCA (hard rule 9).

## Notable quotes and data

- Counts the volume states for this repository and that hold on 2026-12-07: 38 Directions, 23 Steps, 6 Overlays. Its knowledge-base count (138) was stale; the knowledge base held 214 records before this ingestion.
- 7 of the 10 links into the W3C note on cognitive accessibility (COGA) point to anchors that do not exist in the note (checked by the builder against the note's element ids on 2026-12-07).
- Worked example A: white text on `#2aa198` measures 3.16:1; `#f3f6fb` on `#f7fafc` measures 1.03:1 (recomputed with the WCAG 2 formula).

## Relationships

- Records added from this review: `docs/knowledge/kb-reference-review.json` (14 records) and an amendment to `color-not-alone` in `kb-perception-cognition.json`.
- Agrees with: `CLAUDE.md` hard rule 8 (its chapter on understanding is careful about claims); decision D91 (axe-core findings are information only); `docs/reference/saving-table.md` (honest save messages).
- Contradicts or strains: hard rule 9 (the Anvil schedule's APCA gate); the "owner alone" rule (sales, analytics, payments); the defined terms Overlay, Direction, Brief, Taste ledger and Step, which the volume uses for other things in places.
