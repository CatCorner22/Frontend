# Review of D95 to D99 (2026-12-08): security

The owner approved this round (decision D100). The reviewer received the code and the running programs, not the builder's conclusions. Below the line stands its report, word for word, as it saved it to a file; what the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of D95 to D99".

---

# Security red-team review 2 (425ad3f, ade36d3)

## SEC2-1 (Major): fit-repair trusts a stale look/look.json; a hidden headline passes silently
- plugin/commands/fit-repair.md step 1 (diff line +51): "Read look/look.json ...; if it is not there, run the look first". It never compares look.json's `build.sha256` with the current page, and fit-check.md never runs the look nor removes the old look folder (plugin/fit/src/cli.ts leaves `look/` in place).
- Repro: look on trial 001 index.html -> blocking [] (sha addd1abe...). Hide the headline (`<h1 style="clip-path: inset(50%)">`), run `cli.ts --round 0` into a copy of that result folder: receipt status 1, "No deviation". The folder's look.json still says blocking [] with sha addd1abe... (page sha is 860e41c6...). fit-repair step 1/2(b) then reads: status 1, no deviation, no blocking line -> "do not start a repair round ... stop". A fresh look on the same page exits 1 with 3 blocking lines ("The headline ... not drawn"). Same path with a receipt of status 0 makes fit-repair report "the look found every required text drawn".
- Repair: in fit-repair step 1 always run the look first (as step 5 does), or have look.json carry the build sha and tell the command to rerun when it differs from the page; or have cli.ts delete `look/` when it writes a new receipt.

## SEC2-2 (Major; within owner decision D99, raise to owner): a decoy copy makes a hidden required text pass the look at status 0
- plugin/fit/src/look.ts verdictOf (diff +231..250): only state 'not drawn'/'not found' blocks; one drawn place out of many, at any contrast and any size, gives state 'drawn'.
- Repro: v2 above (headline clipped away) plus `<p style="font-size:3px;color:#f4f4f4">` copy of the headline before </body>. look-cli exit 0, blocking []. look.json headline: state drawn, places 2, drawn 1, contrast 1.02, minimum 4.5. Only lookAt lines ("drawn in 1 of 2 places", "1.02 to 1 below 4.5"). This re-opens SW-A4-01/SW-ARB-01, which D95 meant to close.
- Repair (needs owner): count a place as drawn for the blocking rule only when its ratio is at least a low bar (e.g. 1.5 to 1, far below any smoothing loss measured in D99) or block when the first place in page order (the one the Mockup shows) is not drawn.

## Attacks that held
- Injection into LOOK.md / look.json: blocking/lookAt sentences use only REQUIRED_TEXTS names, numbers, and fixed WHY sentences; no page text is copied.
- `large` read from computed fontSize/fontWeight only selects the minimum, which feeds lookAt only; faking it (transform: scale, weight) cannot change status. Computed fontWeight is numeric; NaN -> not large (the stricter side).
- Making a visible text read "not drawn": the look hides only its own located ranges; a page cannot write into the program's comparison page (unchanged code). Not found in time box.
- Command steering: fit-build/fit-repair read only fixed-schema fields; refusal lines are quoted and not acted upon.
- D96: createProject defaults to 'enforce'; the project file schema requires `a11y` (engine.ts:755) and parse copies `data.a11y` (engine.ts:930), so a saved project keeps its own setting.
