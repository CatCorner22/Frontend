# Review of D95 to D99 (2026-12-08): first-time-user

The owner approved this round (decision D100). The reviewer received the code and the running programs, not the builder's conclusions. Below the line stands its report, word for word, as it saved it to a file; what the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of D95 to D99".

---

# FTU2 report (confused first-time user), commits 425ad3f, ade36d3

FTU2-1 Major. "the look" means two things. The Fitter's program is called "the look" (plugin/README.md:8 "**The look** draws the page and saves pictures"), but the Studio uses "look" for the design's appearance: App.tsx:417 "“Warn me” and “Off” leave the look as it is", App.tsx:445 "Pick a Direction: a complete starting look", App.tsx:393 "Skin (the same look in other colors)", App.tsx:1555 "The Studio’s own look". A user who reads "the build and repair commands now also run the look" cannot tell a program from an appearance. Also, "the look" is not in the CLAUDE.md term table. Proposal: name the program "the Picture check" (pairs with "Fit check"), add it to the term table, and keep "look" for appearance only.

FTU2-2 Major. The setting's three option names do not say what they do to the Vision. The Floor part only shows in the help line: App.tsx:51 "Warn me: ... The Vision leaves out the requirements for people with disabilities". "Warn me" sounds stricter than "Off", but it drops the Floor just as "Off" does. A user who picks "Warn me" to be careful silently loses the Floor. Proposal: say it in the option, for example "Off (no Floor)", "Warn me (no Floor)", "Fix for me (Floor included)". Or keep the Floor as a separate yes/no choice.

FTU2-3 Minor. Direction cards count notes under a setting the user is not on. App.tsx:417 "Starts with N contrast notes under “Warn me”". New projects now start at "Fix for me", so the user sees a warning count for a mode they never chose. Proposal: "Under “Fix for me” the Studio adjusts N colors of this Direction: <pairs>. Under “Warn me” they stay and show as notes."

FTU2-4 Minor. The old name and the new name mix. The setting is "Use by people with disabilities", but its parts are still called "contrast notes"/"contrast checks": App.tsx:50 "Off: no contrast notes are shown"; packages/core/src/catalog/steps.ts:502-503 "The contrast checks do not measure text over a star". Trial records keep the old name: plugin/fit/trials/003/RECORD.md:9 "Contrast checks is “Fix for me”", and plugin/fit/trials/003/files/VISION.md:308 "Written only when Contrast checks is “Fix for me”". (The 003 record's header says it is an old draft, so that part is a historical record.) Proposal: in live screens use "contrast notes of the setting “Use by people with disabilities”", and in steps.ts write "The Studio's contrast notes do not measure ...".

FTU2-5 Minor. One status row appears twice in plugin/README.md: the "2 | The Fit check refused and wrote no receipt ..." row is in the Fit check status table two times in a row. Proposal: delete the second row.

FTU2-6 Minor. The fit-look row in plugin/README.md:50 runs to five clauses that partly cancel each other: "Nothing in the look is a deviation, and it changes no status of the Fit check; but a required text that it finds drawn nowhere ... withholds its own status 0". A first-time reader asks: does the look block or not? Proposal: "The look has its own status. It never changes the Fit check's status. It gives status 1 when a visitor cannot see the business name, the headline, or the primary action. fit-build and fit-repair end at status 0 only when both programs give status 0."

FTU2-7 Minor. Two names for one thing in one guide: "the receipt (in the project’s records: the Honest receipt)" (README.md:7). Also, LOOK.md says "(decision D95)", a decision number that the owner reading the report cannot look up from there. Proposal: drop decision numbers from LOOK.md, or name the file: "(DECISIONS.md, D95)".

FTU2-8 Minor. In LOOK.md, under "The three required texts", the column headed "Minimum" gives no unit or source until a long paragraph further down. Proposal: head the column "Lowest allowed contrast (WCAG 2.x, level AA)".

Positive: the real LOOK.md run (trial 001) ended at status 0. It gave a clear next step ("What prevents status 0: Nothing.") and kept judgment apart from what it measured. The Studio's default shows "Fix for me" with a one-line explanation.
