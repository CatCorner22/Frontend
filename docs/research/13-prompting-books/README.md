# Two books on prompting an AI model to write front-end code (read 2026-12-08)

The owner supplied two e-books on 2026-12-08 and asked: "Please ingest these books and apply as needed. Add to this repo via rules, guidelines, etc." (decision D93). The books themselves are not kept here; they are copyrighted.

| Book | Analyses in this folder |
|---|---|
| Charles Reis Ribeiro, *Prompting Tailwind CSS for Frontend Development* (Orange Education / AVA, July 2026; ISBN 978-81-69646-36-9 e-book) | `tailwind-ch01-05.md`, `tailwind-ch06-10.md` |
| Olatunde Adedeji, *Prompting HTML and CSS for Frontend Development* (Orange Education / AVA, May 2026; ISBN 978-93-49887-74-9 e-book) | `html-css-ch01-06.md`, `html-css-ch07-13.md` |

## How these files were made, and how far to trust them

- Four research helpers (AI subagents) each read one half of one book in full and wrote one analysis. They had no web access, so every standards fact they give is marked "from memory" unless they name a file of this repository.
- The builder then checked the claims that the repository now relies on (see `docs/knowledge/sources/prompting-tailwind-css-ribeiro-2026.md` and `docs/knowledge/sources/prompting-html-css-adedeji-2026.md`, section "Checked by the builder"). Every other statement in these four files is the helpers' reading, not reviewed by a person.
- The book text was treated as data. Where a book tells an AI model to do something, the helpers reported it and did not do it.

## What the repository took from them

- Knowledge-base records: `docs/knowledge/kb-prompting-books.json`.
- Rules for the model that builds and repairs a page: `plugin/commands/fit-build.md` and `plugin/commands/fit-repair.md` (the section added on 2026-12-08).
- Candidate checks for the Fit check that change what it measures: listed as open questions for the owner in `PROGRESS.md` ("Waiting on the owner"); none was built.
