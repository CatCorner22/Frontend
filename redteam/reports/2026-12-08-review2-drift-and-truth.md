# Review of D95 to D99 (2026-12-08): drift-and-truth

The owner approved this round (decision D100). The reviewer received the code and the running programs, not the builder's conclusions. Below the line stands its report, word for word, as it saved it to a file; what the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of D95 to D99".

---

# Drift and truth audit (review 2) of 425ad3f and ade36d3, 2026-12-08

No Blocker. No Major. Five Minor findings.

Run: `npm run check` exit 0. 17 test files, 383 of 383 tests passed, which matches both commits' "383 unit tests". e2e was not run (by instruction).

Verified as true: 13 changed Floor records (A1 A3 A4 A7 A10 A11 A15 A16 Q2 P1 P2 P7 P13). Each has a source, `evidence: "convention"` and `reviewed: "2026-12-08"`. FLOORS_EDITION=4. A11 now has `standard: false` and A4 keeps `standard: true`. fit.ts:616 and look.ts:419 use 56/3 for 18 2/3. engine.ts:78 sets `a11y: 'enforce'`. No "Contrast checks" remains in apps/studio/src or packages/core/src. D95–D100 match the code. Every named test exists: floors.test.ts "Floor edition 4" has 7 tests, the fit.e2e 14-point test, the engine D96 test, the look.e2e D95/D99 block (5 tests) and 2 CLI tests, and look.e2e has 40 `it`s (claim "40 of 40"). Guarantees changelog v1.34–1.36 is in order and the header reads 1.36. §66.15 test names match. No "accessible"/"compliant" claim about output was found.

TRU2-1 Minor: trial RECORD.md files (001, 002, 003, "The setting's name") and PROGRESS (Floor edition 4 entry) say the renamed setting line is in "section 2" of the stored VISION.md. It is in section 1 "The project" (line 28; section 2 starts at line 30). Repair: change "section 2" to "section 1" in the 3 RECORDs and in PROGRESS.
TRU2-2 Minor: PROGRESS says the trial receipts changed in "only the file hash and the Contrast note". Trial 003's RECEIPT.md and receipt.json also changed the "Not checked" note ("reads edition 3" became "edition 4"). Trial 003's RECORD omits this too. Repair: add "and, in trial 003, the edition named in the Not checked note" to both.
TRU2-3 Minor: SW-A2-04 (which holds A2-16) still says "Open (A2-16 needs the owner)". D97 batched A2-16, and 425ad3f made the passives active, with the test "writes the requirements in the active voice (A2-16)". The brief's "SW-A2-16" row does not exist. Repair: update SW-A2-04's status for the A2-16 part (fixed in edition 4, D97) and keep any other parts open.
TRU2-4 Minor: SW-A2-14's row title also covers "S7 and Q2 say more than their sources; 'long-standing convention'" (with A3-05, A3-11, A3-09), but its status "Fixed" names only A1's 18 2/3. vision.ts:239 still prints "long-standing convention". Repair: say which merged parts are fixed and where, or split the rest out as Open.
TRU2-5 Minor: the test name at plugin/fit/e2e/fit.e2e.ts:818 still describes current behavior as "large text (24 pixels, or 18.66 pixels and bold)". It contradicts edition 4 and the test at :828. Repair: rename it to "18⅔ pixels and bold". Names only, so no weakening.
Note (no action): trial 003 files/VISION.md section 7 still says "Contrast checks" and "18.66 px". The RECORD states that section 7 is the historical first draft on purpose. The "gives each row its minimum" look test covers 24 px vs normal text but not the bold 18 2/3 boundary in look.ts. That gap is test coverage, not a false claim.
