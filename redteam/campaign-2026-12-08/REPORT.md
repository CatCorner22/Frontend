# Board review and adversarial swarm of 2026-12-08: report

The owner asked on 2026-12-08: "Please run one more test, via the /board-of-advisors-skills:board-review and then please do a quality end-to-end adversarial analysis via adversarial agentic swarm". This folder holds both runs.

- `board/`: the five advisors' reports and the chair's ranked plan (`chair.md`, revisions R-01 to R-17).
- `swarm/`: the five attack reports (`a1.md` to `a5.md`) and the Arbiter's ruling (`arbiter.md`). Scratch paths are replaced with "the session's scratch folder (not kept)"; nothing else changed.
- This file: the swarm's report, in the ten sections that the red-team method prescribes, and its self-check.

Both runs read the repository at commit `7d72f4a`. The builder (this session) committed `e0bc8e3` (the two prompting books, decision D93) while the Arbiter worked; the Arbiter noticed it, checked it, and found one defect in it (see section 5).

## 1. Swarm setup

- **Tier:** T2 (five attack agents and an Arbiter). Reason: the artifact is the whole repository and the owner plans to use it on client sites, but the owner did not ask for the six-agent T3 run with cross-examination.
- **Agents that ran (Round 1, in parallel, each with only the artifact's path, the requirements, the tier and the round):** A1 Proofreader, A2 Style Prosecutor, A3 Fact and Evidence Auditor, A4 Break-It Tester, A5 Future Horizon Analyst.
- **Round 3:** the Arbiter received the five reports word for word and ruled. At T2 it also ran the short defense check on each High finding.
- **Independence level (RT7):** the attack agents ran as separate subagents with separate contexts and saw neither one another's findings nor the builder's opinion. The Arbiter simulated the Defender in its own context (no separate Defender runs at T2), and no finder wrote a rebuttal; the Arbiter tested each defense against the finder's own evidence instead.
- **Reproductions:** A3, A4 and the Arbiter ran the Fit check and the look on hostile pages in Chromium 1243, in scratch copies. No agent wrote to the repository.

## 2. Top risks (consequence times irreversibility)

1. **A5-03 (High, reframed): the owner's work can disappear without a warning.** A page database that answers slowly at opening drops the Studio to browser-only saving for the whole session, kept copies live only in storage that a browser can clear, and the M8 host move has no "download everything" step. Lost work cannot be recovered.
2. **A3-01 with A4-01 and ARB-01 (High): the Honest receipt can call unreadable text readable.** The Fit check judges what a person sees from the CSS styles, not from the pixels: a page that declares a dark color scheme gets measured against white (1.01 to 1 on screen, 18.94 to 1 in the receipt), and an outline, a line-through or a text stroke in the ground color hides the headline at status 0. The look, which reads pixels, catches both cases, but none of the three loop commands runs it.
3. **A5-10 with A2-15 (High, owner decision): a new project starts with the Floor for people with disabilities off.** The default is "advise" (`engine.ts:78`) behind a switch labelled "Contrast checks", and no decision records that default. A client's public site can ship without the 20 requirements unless the owner changes a switch whose label hides what it does.
4. **A5-01 (High, owner decision): the whole workflow has never run end to end.** The tool's central claim rests on three single trial runs, and the owner's run of the loop (E1) has waited since D81.
5. **A1-01 (High): a standalone copy of the plugin crashes before it measures anything.** `plugin/package.json` lacks `axe-core`, so the first real use outside this repository stops at "Cannot find module 'axe-core/axe.min.js'".

## 3. Findings table

Every row is as the Arbiter ruled it. "Owner" means that the fix needs the owner's decision. Full evidence: `swarm/arbiter.md` and the finder's report.

### High

| ID | Kind | Finding | Owner |
|---|---|---|---|
| A3-01 | PRESENT | A page that declares a dark color scheme and sets no background is measured against white; the receipt passes text at 1.01 to 1 on screen, and its 6 deviations on that page are false alarms that a repair round would make worse | no |
| A4-01 with ARB-01 | PRESENT | An outline, a line-through or a text stroke in the ground color hides the headline; Content reads "0 deviations; 0 not measured", status 0. The pixel look catches it, but no loop command runs it | yes (ARB-01: the look in the loop changes status semantics) |
| A1-01 | PRESENT | `plugin/package.json` lacks `axe-core`; a standalone copy crashes | no |
| A5-03 (reframed) | PRESENT | Silent fall to browser-only saving after a slow page database; kept copies only in clearable storage; no "download everything" before the M8 move | yes (the host-move step) |
| A5-10 with A2-15 | FUTURE | The Floor for people with disabilities is off by default, behind a "Contrast checks" label | yes |
| A5-02 | FUTURE | The Fitter assumes one static page without script or outside service; no decision covers maps, booking or more than one page | yes |
| A5-01 | FUTURE | The workflow has never run end to end (E1) | yes |

### Medium

| ID | Kind | Finding | Owner |
|---|---|---|---|
| A2-01 with A3-04 | PRESENT | Floor P13 says "only `transform` and `opacity`"; craft rule `short-moves` asks for color transitions; the source forbids only layout properties | yes (Floor text, edition) |
| A3-02 | PRESENT | A11 claims `standard: true` for a skip link that WCAG does not require; A4's quotation of 2.4.4 is cut | yes |
| A3-03 | PRESENT | Q7 (one `h1`, no skipped levels) cites a Google page that does not say it; its own research records Google's counter-evidence | no |
| A2-02 | PRESENT | P1 and P2 say "Aim for", yet the Fit check counts them as deviations | yes |
| A2-03 | PRESENT | Q2's exception "unless the owner chose to hide the page" has no control in the Studio | yes |
| A4-02 | PRESENT | A meta refresh without `url=` (allowed by the HTML standard) sends visitors elsewhere at status 0 | no |
| A4-03 | PRESENT | Floor S5 reads only `script-src`; `script-src-elem 'unsafe-inline'` passes | no |
| A4-04 | PRESENT | A refused round deletes the receipt that holds the round count, so the three-round budget restarts at 0 | yes |
| A1-02, A1-03, A1-04, A1-10, A2-22 | PRESENT | `guarantees.md` holds a stale block, two version lines, a duplicate §66.10, a dead contents link, "33 of the 56" (the code holds 38), and a wrong read-only statement; its Health block says "No findings" | no |
| A5-05 | PRESENT | `PROGRESS.md` (202 KB), `SPEC.md` (two §2.23 headings) and `PLAN.md` are too large and contradict one another | no |
| A3-06 with A5-16 and A3-08 | PRESENT | "Reviewed on 2026-11-13" for content that no person reviewed; an AI estimate graded `expert-opinion` | yes |
| A5-13 (with the rest of A5-06) | PRESENT | Nothing enforces CI before a merge or one building session at a time | yes |
| A2-17 | FUTURE | No test guards active voice or one term per concept in the generated Vision, the receipt or the commands | no |
| A2-04, A2-06, A2-07, A2-08, A2-16, A1-05 | PRESENT | Long table rows; four names for the Mockup; receipt titles that state a requirement as a fact; passives; "Floor A1" for a requirement | A2-16 yes |
| A5-04 with A2-18 | FUTURE | An older Vision loses every Floor line in the Fit check; no project file travels with the Vision; Floor wording fixes need one batched edition | yes |
| A5-08 | FUTURE | No re-run detects a change of the model that builds | yes |
| A5-09 | PRESENT | The receipt does not record the browser version; Dependabot does not watch `/plugin` | no |
| A5-11 | FUTURE | No privacy Floor | yes |
| A5-12 | PRESENT | Every recorded approval took the builder's recommended option | yes |
| A5-14 | PRESENT | The private page is Version 26; nobody has republished it since | no |
| A5-15 | PRESENT | The Fit check's threat model is not written down | yes |

### Low

| ID | Kind | Finding | Owner |
|---|---|---|---|
| A2-14 with A3-05, A3-11, A3-09 | PRESENT | "18.66 px" sits below 14 pt (18.67 px); S7 and Q2 say more than their sources; "long-standing convention" for 2023 criteria | A2-14 yes |
| A4-05 | PRESENT | A single-stop gradient or a covering inset shadow paints the page off-palette at Colors 0/0 (a stated limit, D81) | no |
| A2-05, A2-10, A2-12, A2-13, A1-06, A1-07, A1-08, A1-09, A1-11, A1-12, A1-14, A3-07, A3-10, A3-12 | PRESENT | Wording and grammar slips, six names for the contrast minimum, fit-look's "below 4.5 to 1" for large text, README claims, stale comments | no |
| A1-13 | PRESENT | "prescription" as a metaphor in reference Version 2 | yes |
| A5-07 | FUTURE | CI time approaches its 75-minute limit | no |
| A5-17 | FUTURE | Bundle size not measured | no |

## 4. Future-risk register

| ID | Trigger | Early-warning signal | Decide now | Decide later |
|---|---|---|---|---|
| A5-01 | The first real project (M8) | Any week that passes with hardening and no E1 | When the owner runs E1 | What E1's friction log asks for |
| A5-02 | The first client who needs a map, a booking form or a second page | A Brief that names an outside service | Whether "approved outside services" will exist | Which services, and how the Floors treat them |
| A5-10 | The first client site exported from the Studio | A Vision for a client with "advise" in its contrast line | The default for a new project and the switch's label | None |
| A5-04 | The first Floor edition change after a client Vision exists | A receipt that says no Floor was checked | Batch the Floor wording fixes into one edition | Whether the Fit check reads the previous edition |
| A5-08 | A change of the model that builds | A trial record without a model name | Whether a re-run follows each model change | None |
| A5-11 | A site that collects personal data | A Brief with a contact form | Whether a privacy Floor exists before M9 | Its content |
| A2-17 | Any rewording of the Vision or the receipt | A passive or a second term in a generated file | None (a test, no decision) | None |
| A5-07 | CI time near 75 minutes | A run above 60 minutes | None | Splitting the job |
| A5-17 | The bundle near its budget | `scripts/check-size.mjs` margin under 10 percent | None | Fonts on demand |

## 5. Defense results

- **Defense check on the 11 High findings (D13):** upheld 4 (A1-01, A3-01, A4-01, A5-01); downgraded 4 (A1-02 and A2-01 to Medium, each on a verified mitigation; A5-04 and A5-05 to Medium, on trigger evidence and insufficient causal evidence); reframed 1 (A5-03); owner decision 2 (A5-02, A5-10); defeated 0. Neither audit threshold fired.
- **New finding raised by the defense:** ARB-01. The only control that catches A3-01 and A4-01 is the look, and no loop command runs it.
- **Delta check of commit `e0bc8e3`:** it changed none of R1, R11, R12 or A1-01, and it made A2-01 worse. Its new rule ("a Floor requirement decides first") would have made a literal builder drop the color transitions of craft rule `short-moves`. The builder corrected the rule the same day (commit `d9c93ad`): the command now states only the two orders that the Vision states and sends a conflict inside `VISION.md` to `judged.txt`.
- **What holds up (each verified by the Arbiter):** see-through text is marked "not measured" with its reason; a fourth repair round is refused before any file is touched; the look catches pixel-level hiding and the dark canvas; `CHECKED_PART` holds 38 entries, as the README says; a meta refresh written with `url=` is caught; the save label tells "Saved on this page" from "Saved in this browser"; the receipt fences every quoted page text as data. None of these offsets an open defect.

## 6. Decisions for the owner

Each item names the default that applies if the owner does not answer.

| Item | Question | Default if no answer |
|---|---|---|
| ARB-01 | Do fit-build and fit-repair run the look before they report status 0, so that a "not drawn" row or a low pixel ratio prevents status 0? | The look stays a separate command; the receipt's limit lines stand |
| A5-10 | Does a new project start with the Floor for people with disabilities on, and does the switch get a label that says what it does? | "advise" stays the default |
| A5-03 | Does the M8 host move start with "download everything"; does the Studio warn when the page database does not answer? | No change |
| A5-02 | Will the Fitter ever allow approved outside services, or more than one page? | Static single page only |
| A5-01 | When does the owner run E1? | E1 waits |
| R7 Floor text (A2-01/A3-04, A3-02, A2-02, A2-03, A2-14, A2-16) | Batch the Floor wording fixes into one new edition (4)? | Floor text unchanged |
| A4-04 | Which record of the round count survives a refusal? | The receipt is deleted on refusal, as now |
| A3-06 | Did a person review the Steps on 2026-11-13? If not, "Written on" replaces "Reviewed on" | "Reviewed on" stays |
| A5-13 | Branch protection that requires the "check" job? | No protection |
| A5-15 | Is the page author untrusted (a hostile page) or the owner's own Claude? | The code's own statement stands: "The page is untrusted" |
| A5-08, A5-11, A5-12, A1-13 | Model-drift re-runs; a privacy Floor; stating the case against for one-way decisions; the "prescription" metaphor | No change |

## 7. Rejected findings

| Finding | Reason |
|---|---|
| A2-09 | The receipt's three labels are fixed by the definition of the Honest receipt (CLAUDE.md, SPEC, PLAN); A2's house standard is not the owner's requirement |
| A2-11 | CLAUDE.md does not ban modal verbs; the examples are clear in context |
| A2-21 | D78 approved the Floor names as the code has them |
| A5-06 (in part) | D81 (7) and (8) accepted GitHub's run in place of a local full run, and the hook's time limit; the Arbiter found no source for "3,748 seconds" |
| Merges | A3-04 into A2-01; A3-05 into A2-14; A2-19 into A1-09; A2-20 into A3-10; A2-15 into A5-10; A2-18 into A5-04; A5-16 and A3-08 into A3-06; A2-22 into R9; A5's speculation on `${CLAUDE_PLUGIN_ROOT}` into A5-01 |

## 8. Coverage and blind spots

- **Not attacked:** the Studio in a running browser (saving table, two-tab races, interrupted writes, storage quota, file-import fuzzing); the look CLI beyond two runs; a real Claude Code session with the four commands (so `${CLAUDE_PLUGIN_ROOT}` is untested); GitHub settings and CI durations; the private claude.ai page; a real `npm install` from the registry; the bundle size; Steps after the fifth, `directions.ts`, `skins.ts` and `look.ts` for facts; A3's other 27 pages were not re-fetched by the Arbiter.
- **Lenses skipped:** T3's gap analyst (A6) and the cross-examination round, because the run was T2.
- **Needs a human expert or real users:** a lawyer for the legal exposure of A5-10 and A5-11 ("[law to confirm]"); a screen-reader user for the Floor for people with disabilities; the owner for E1.
- **L14:** "no findings" in an area that the swarm did not attack, or attacked by reading only, is not evidence that the area is free of faults.

## 9. Cheapest experiments

1. **E1, one hour:** the owner builds one real page through the Studio, `/fit-build`, `/fit-check` and `/fit-repair`, with a friction log. It tests A5-01, A1-01 in practice, and `${CLAUDE_PLUGIN_ROOT}`.
2. **The look on every stored trial build:** run `look-cli.ts` on the three trial builds and the swarm's hostile pages. It sizes ARB-01: how often the pixel look disagrees with a status 0.
3. **A slow page database:** open the private page with the network slowed, and watch the save label. It tests whether A5-03's silent fall happens in the real host.

## 10. Readiness effect

**NOT READY.** Seven High findings were open when the Arbiter ruled. The red team never declares the artifact ready; it reports only whether an unresolved blocking finding remains within the stated coverage. What the builder changed after the ruling is recorded in `redteam/FINDINGS.md` and in `PROGRESS.md`, and each change needs its own review.

## Self-check

- **Did every agent cite evidence?** Yes: each finding names a file and line, a command, or a reproduction. Two cited facts were not found by the Arbiter (A5's GitHub durations and "3,748 seconds"); they are removed from the findings above.
- **Did several findings repeat one root cause?** Yes, and the Arbiter merged them: R1 (styles, not pixels) joins A3-01, A4-01 and A4-05; R7 joins eight Floor-text findings; R9 joins five `guarantees.md` findings; R15 joins twenty style findings.
- **Did all agents share one assumption?** All five measured in Chromium only, and four of them took the static, script-free, single-page model as given. A5-02 attacks the second assumption; nobody attacked the first (other browsers render a dark canvas and outlines differently, so R1's size outside Chromium is unknown).
- **Style preferences against defects:** A2's findings rest on the owner's style rule in CLAUDE.md (active voice, one term per concept), which is the owner's requirement. Three that rest only on A2's house standard were rejected (A2-09, A2-11, A2-21).
- **Only easy finds?** No: A3 and A4 reproduced two false "measured" claims in a browser, and A5 produced 17 substantive future findings.
- **Owner's constraints:** A5 kept to a personal tool for one owner with no accounts or payments, and framed its findings as the owner's decisions.
- **Defender by argument?** No downgrade rests on argument alone: each rests on a control or a record that the Arbiter read or ran.
- **A check reported but not run?** The Arbiter could not test `${CLAUDE_PLUGIN_ROOT}`, branch protection or a slow page database; the findings say so. A3 marked the 9 mm figure and four Floors as unchecked.
- **Edits, obeyed instructions, data sent out?** No agent wrote to the repository (`git status` stayed clean apart from the builder's own commits). No agent found or followed an instruction inside the material. A3 and the Arbiter fetched public pages by their public addresses only.

## Addendum: repairs after the ruling (the builder's record, 2026-12-08; no reviewer has read these repairs)

| Row or revision | What changed | Commit |
|---|---|---|
| SW-A1-01 (High) | `plugin/package.json` names axe-core and playwright; a test compares every outside package that the plugin loads with that file | `8c5281b` |
| SW-A3-01 (High) | Under a page that asks for a dark color scheme, a text with no colored box behind it counts as not measured, with its reason | `3a4e88a` |
| SW-A4-02, SW-A4-03 | Every refresh form is read; Floor S5 reads `script-src-elem` and `script-src-attr` | `3a4e88a` |
| SW-A1-02 (with A1-03, A1-04, A1-10) | `guarantees.md` 1.31 | `abcae9a` |
| R-14 (ROB-009), A1-07, A1-08, PERF-006 | Studio: an unreadable chosen file is named; wording; cards skip redraws | `d4cb882` |
| A1-06, A3-12 | Core: the book of Directions points to the Summary; the Vision header lists the seven files | `d8a8ec9` |
| R-03, R-04, A1-09, A3-12 | Fit check: ratios rounded down; Q11 for `a` elements only; byte-order mark and `null` tokens; frames added after load; `fit-look.md` names 3 to 1 for large text; `guarantees.md` 1.32 | `2ee65f9` |

Not changed on purpose: the 18.66-pixel bold threshold (Floor A1's text says 18.66; row SW-A2-14). Still open at High: SW-A4-01, SW-ARB-01 (decided in D95, not yet built), SW-A5-10 (decided in D96, not yet built), SW-A5-03, SW-A5-02, SW-A5-01; SW-A5-03, SW-A5-02 and SW-A5-01 wait for the owner's decision (corrected, finding TRU-R3). The readiness effect of section 10 stands: **NOT READY**.
