## Round 3 Arbiter ruling: "Frontend Focus", tier T2

### Summary

**Result.** I checked all 70 Round 1 findings against the repository (A1 14, A2 22, A3 12, A4 5, A5 17). They come down to 15 root causes plus 8 standalone findings.

| Severity | Count | Findings |
|---|---|---|
| Critical | 0 | none |
| High | 7 | A3-01, A4-01, A5-03, A5-10, A1-01, A5-02, A5-01 |
| Medium | 25 | see the final list |
| Low | 20 | see the final list |

- **Rejected:** 3 (A2-09, A2-11, A2-21).
- **Merged:** 13 findings folded into another finding as duplicates or symptoms.
- **Partly defeated:** 1 (A5-06).
- **Readiness:** I do not declare the artifact ready.

**Main ruling.** The three most serious defects (A3-01, A4-01, A4-05) share one root cause.
- The Fit check judges whether a person can see a text from its CSS styles, and never from the rendered pixels.
- The pixel reader that the plugin already has (the look) catches both High cases. I ran it on both.
- None of the three loop commands (fit-build, fit-check, fit-repair) runs the look, so status 0 is issued without it.

**The repository moved during this round.** Another actor committed `e0bc8e3` ("Ingest two books on prompting… (D93)") after `7d72f4a`. That commit changes `plugin/commands/fit-build.md` and `fit-repair.md`, plus DECISIONS, PROGRESS and the knowledge base. So the orchestrator's premise that "no code or existing file changed" no longer holds at HEAD.
- I made no write in `/home/user/Frontend`. `git status` is clean, and every run wrote only to the session's scratch folder (not kept).
- I checked the rulings against both commits. Only R7 is affected, as described there.

### Method

- **Verification.** I re-checked each finding by reading the cited code, grepping the records, or running the reproduction.
- **Reproductions I ran myself:**
  - A1-01: a standalone copy of the plugin crashes.
  - A3-01: a page that declares a dark color scheme gets a dark canvas, which the Fit check ignores.
  - A4-01: outline and text-stroke cover-ups pass the Fit check.
  - A4-02: a meta refresh written without `url=` passes.
  - Two runs of the look, on the A3-01 page and the A4-01 outline page.
  - One live fetch of a public W3C page, for A3-07. Only the public URL left the session.
- **Defender (D13).** No separate Defender agent was available. I simulated the Defender myself, in the same context, and reset my assumptions before each High finding.
- **Rebuttal (D9).** No separate finder rebuttal was available. I tested each defense against the finder's own evidence, which stands in for the rebuttal.

---

## Part 1. High findings: full format and the T2 defense check

### R1. The Fit check reads styles, not pixels, and the pixel look is outside the loop
Members: A3-01, A4-01, A4-05, and new finding ARB-01.

**A3-01**
- **Fields:** A3 | PRESENT | **High** (UPHELD) | confidence high.
- **Location:** `plugin/fit/src/fit.ts:76` (`WHITE`) and `:503-513` (`contrastOf`); `collect.ts` (the background walk).
- **My reproduction.**
  - I took `plugin/fit/trials/reference-floors/mockup.html` and changed two things: the light `<meta name="color-scheme">` became `content="dark"`, and every background became transparent.
  - Chromium 1243 paints that page's canvas `[18,18,18]`; the light twin paints `[255,255,255]`.
  - The Fit check gave both pages **identical** Contrast sections: "required by Floor A1", 6 deviations, 27 not measured.
  - The dark text `#09111c` measures 1.01:1 against `#121212`, and 18.94:1 against the white that the program assumes. The receipt lists the headline and body text as passing.
- **A worse result the finder did not report.** On the dark page, the 6 deviations are false alarms. The receipt quotes "Book a visit" and "Send my request" at 1.03:1, but the look measures the primary action at 17.00–17.18:1 on screen. A `fit-repair` round would darken those light texts and make them unreadable on the dark canvas.
- **The look catches the real problem.** `LOOK.md` reports "The headline | drawn | 1.01 to 1".
- **Consequence:** the Honest receipt asserts that text people cannot see passes the binding Floor A1. Floor A1 serves people with disabilities.
- **Reversibility:** cheap.
- **Fix:** in `collect`, when the walk reaches the root with no opaque layer and the used `color-scheme` can be dark, mark the reading "not measured", or sample the canvas pixel.
- **Verify:** an e2e pair of pages. The dark-scheme page must give status 1 or "not measured"; the light twin must stay unchanged.
- **Owner decision:** no.

**A4-01**
- **Fields:** A4 | PRESENT | **High** (UPHELD) | confidence high.
- **Location:** `collect.ts` (`shownLines`, `texts`); `fit.ts` `measures()`, the Content measure.
- **My reruns.** I diffed A4's pages against `plugin/fit/trials/001/files/mockup.html`: each adds one style rule. I reran two of them.
  - `c-outline.html` gives "No deviation… Status 0", with Content "0 deviations; 0 not measured".
  - `c-stroke.html` gives the same.
  - A4's screenshot `rt-a4/outline.png` shows the headline gone.
- **The look catches it:** `LOOK.md` says "The headline | … | not drawn: hiding its letters changed nothing in the picture".
- **Consequence:** the title "Content: the three required texts of the Brief are where a person can read them" stands over a page with no visible headline. A repair round can reach status 0 this way.
- **Reversibility:** cheap.
- **Fix:** run the look's "not drawn" test inside the Fit check's Content measure (see ARB-01). A4's style heuristics are a fallback.
- **Owner decision:** no; but see A5-15.

**ARB-01 (new, D12)**
- **Fields:** Arbiter | PRESENT | part of R1's High.
- **Evidence:** fit-build, fit-check and fit-repair never mention the look (grep of `plugin/commands/*.md` at both commits). `fit-look.md:17` admits: "The Fit check can pass such a page, because it reads the styles and not the picture."
- **Consequence:** the only control that I verified against A3-01 and A4-01 depends on a person remembering to run `/fit-look`.
- **Fix:** before reporting status 0, fit-build and fit-repair run `look-cli.ts`. Any "not drawn" row, or any pixel ratio below the limit, turns status 0 into "a person must look" (or status 1).
- **Verify:** rerun `c-outline.html` and the dark page through `/fit-build`; neither may end at status 0.
- **Owner decision:** yes. The status semantics change.

**A4-05**
- **Fields:** A4 | PRESENT | **Low** | merged into R1.
- **Why it stays Low:** the receipt already states the limit: "Shadows, gradients, images… The program did not compare them with the Vision" (`receipt.ts` line 75). D81 (6) also records the owner's acceptance of the stated page-wide color limits.
- **What remains:** only the head count "0 not measured" over a red page.

**T2 defense check on R1**
- **Strongest counter-argument:**
  - The receipt discloses "reads the page in light mode" and "Contrast against what lies under a text on screen".
  - `fit-repair` rule 3 forbids hiding things from the check.
  - The look catches both cases.
  - The page's author is the owner's own Claude, not an attacker.
- **Test against D4–D7:**
  - The disclosure is about the reader's light-mode setting and about text over another box. It does not cover a dark canvas that the page itself declares (MISREAD fails).
  - Rule 3 is an instruction, not a control.
  - The look is verified, but it sits outside the loop. That makes it a fragile mitigation (D6), so it earns no downgrade and became ARB-01.
  - "The author is not hostile" is a probability argument (D5). It also conflicts with the artifact's stated threat model (`fit.ts:3`: "The page is untrusted").
  - The harm reaches people (D7).
- **Result:** UPHELD at High.

### R2. A1-01: the standalone plugin lacks axe-core
- **Fields:** A1 | PRESENT | **High** (UPHELD) | confidence high.
- **Location:** `plugin/package.json` (it lists only `playwright` 1.65.0); `plugin/fit/src/fit.ts:15`; `plugin/README.md:30`.
- **My reproduction:** a `mktemp -d` copy of `plugin/fit` and `plugin/package.json`, with only Playwright linked in. `node fit/src/cli.ts` stops with `Error: Cannot find module 'axe-core/axe.min.js'`, exit 1.
- **Consequence:** the Fit check and the look crash before they measure anything. The commands read exit 1 as "deviations". `fit-repair` could then act on a stale `receipt.json`.
- **Reversibility:** cheap.
- **Fix:** add `"axe-core": "4.14.0"` to the plugin's dependencies, and update the README.
- **Verify:** `npm install` in a fresh copy of `plugin/`, then the CLI prints its usage line.
- **Owner decision:** no.
- **T2 counter-argument:** inside the repository, Node finds axe-core in the root `node_modules`.
- **Test:** `plugin/package.json`'s own description says it is "for a machine where this folder stands alone". No written scope limits the plugin to the repository.
- **Result:** UPHELD.

### R3. A5-01: the workflow has never run end to end
- **Fields:** A5 | FUTURE | **High** (UPHELD) | confidence high.
- **Merged into it:** A5's SPECULATION about `${CLAUDE_PLUGIN_ROOT}`, an untested assumption of the same kind.
- **Location:** PROGRESS.md:916 ("the owner has not opened the page yet"); PROGRESS.md:937 (G-T08 open); PROGRESS.md:42 (current milestone M5, M8 not started).
- **Consequence:** the tool's central claim rests on three single trial runs. A1-01 is exactly the kind of crash that a first real run would hit.
- **Trigger:** E1/M8, within 3 months.
- **Reversibility:** costly; the sunk work grows every week.
- **Fix:** one owner-run E1 now: the Studio, then `/fit-build`, `/fit-check`, `/fit-repair`, with every friction point logged.
- **Verify:** a dated E1 record with a receipt.
- **Owner decision:** yes.
- **T2 counter-argument:** D81 (9) records the owner's choice to run E1 "after these repairs".
- **Test:** that decision sets the order; it does not accept open-ended delay. Since D81, more hardening (D86–D92) has gone in, and E1 still has not run.
- **Result:** UPHELD.

### R4. A5-03: the owner's data lives in browser storage that the project calls clearable
- **Fields:** A5 | PRESENT | **High** (REFRAMED) | confidence high.
- **Location:** `apps/studio/src/platform.ts:79-80` (a `use('db')` that times out becomes `null`, and that result is cached for the session); `:350-353` (kept copies live in `localStorage` only); `store.ts:705` (the only "cannot save" notice needs both stores to fail); `saving-table.md:99`.
- **Reframed scope.**
  - Own Directions stored in the browser is an owner decision: D57 (2026-11-15) chose this, with a downloadable file as the safeguard.
  - Three gaps remain, with no decision behind them:
    1. A page database that is slow to answer at opening silently drops to browser-only saving for the whole session. The only cue is the save label "Saved in this browser, on this computer" (`App.tsx:43`).
    2. Kept copies live only in clearable storage.
    3. The M8 host move has no "download everything" step.
- **Consequence:** the owner can lose work or kept copies without warning.
- **Reversibility:** irreversible for lost data.
- **Fix:**
  - Show a notice when the claude.ai runtime is present but `use('db')` timed out.
  - Retry `use('db')` instead of caching `null`.
  - Add one "Download everything" file.
  - Make downloading everything the first step of the M8 host move.
- **Owner decision:** yes, for the host-move procedure.
- **T2 counter-argument:** D57, plus the save label.
- **Test:** D57 is a valid accepted tradeoff for own Directions only. The label is a cue, not a control. For data loss, D7 needs a control that stops the harm path, and none does.
- **Result:** High stands for the reframed scope.

### R5. A5-10 and A2-15: the Floor for people with disabilities is off by default, behind a contrast label
- **Fields:** A5 and A2 | FUTURE and PRESENT | **High** | OWNER DECISION.
- **Location:** `packages/core/src/engine.ts:78` (`a11y: 'advise'`); `App.tsx:194` (the label reads "Contrast checks").
- **Evidence:** no decision records the default. D13 allows Advise for client sites, but it says nothing about which setting a new project starts with. The option text under the switch (`App.tsx:50-52`) does say that the Vision leaves the requirements out.
- **Consequence:** a client's public site gets a Vision without the 20 requirements for people with disabilities, unless the owner changes a switch that is labelled as a contrast setting. The legal exposure is unconfirmed: [X: law to confirm].
- **Reversibility:** costly for each site already delivered.
- **Fix:** ask "Is this a public site for someone else?" at project start, and if yes default to "Fix for me". Relabel the switch.
- **Owner decision:** yes.
- **T2 counter-argument:** D13 is the owner's written acceptance of Advise for client sites.
- **Test:** D13 covers the choice, not the default or the label. The harm reaches third parties and may touch law, which D7 and D10 bar from downgrade on probability.
- **Result:** OWNER DECISION at High.

### R6. A5-02: the Fitter assumes one static, script-free page with no outside service
- **Fields:** A5 | FUTURE | **High** | OWNER DECISION.
- **Evidence I checked:**
  - No allow-list of approved outside services exists in `plugin/fit/src` (grep).
  - No decision in PLAN, SPEC or DECISIONS covers outside services such as maps or booking (grep).
  - D13 fixes the security Floor ("The security floor stays fixed").
- **Trigger:** the first client who needs an outside service (M8, within 3 months); Template 2 (M9, within 12 months).
- **Fix:** one decision record on "approved outside services" and on whether the Fitter will ever target more than one page.
- **Owner decision:** yes.
- **T2 counter-argument:** OUT OF SCOPE for the current milestone, plus D13.
- **Test:** no written exclusion addresses client services. D13 names no rejected alternative for this consequence. TRIGGER IMPLAUSIBLE needs evidence about the owner's actual plans, and none was offered.
- **Result:** OWNER DECISION.

### High findings downgraded at the T2 check
- **A1-02: High to Medium** (merged into R9).
  - The defense is a verified EXISTING MITIGATION. At the point of use, the receipt marks see-through text "not measured" and gives the reason. My own run's receipt says "27 because the text or a box around it is drawn partly transparent".
  - The second block of §66.01 states the correct rule.
  - The defect is a stale reference document, not a false measurement.
- **A2-01: High to Medium** (merged with A3-04 into R7).
  - The defense is a verified EXISTING MITIGATION: the Fit check's PAINT set (`plugin/fit/src/floors.ts:146`) allows `color`, `background-color` and `border-color`. So the status never penalizes a builder who follows craft rule 4.6.
  - What remains is a contradictory order to the builder.
  - Note on `e0bc8e3`: the new `fit-build.md` says "a Floor requirement decides first". A literal builder will now drop the color transitions.
- **A5-04: High to Medium** (merged with A2-18 into R8).
  - Valid TRIGGER evidence: no client Vision has been delivered yet (M8 not started).
  - The Studio already offers a separate project-file download (`App.tsx:1400`).
  - It stays FUTURE with an owner decision.
- **A5-05: High to Medium** (R10).
  - EVIDENCE INSUFFICIENT for the causal link: A5 itself labels the link from record size to D86 and D90 as inference.
  - The size and the contradictions are verified: PROGRESS.md 202 KB and 993 lines; SPEC.md 110 KB with two §2.23 headings (lines 373 and 554); PLAN.md:19 says "33"; SPEC.md:569 puts "M5 and later" out of scope.

### Defender calibration (D13)
- **Answered:** 11 High findings.
- **Outcomes:** UPHELD 4 (A1-01, A3-01, A4-01, A5-01); DOWNGRADED 4 (A1-02, A2-01, A5-04, A5-05); REFRAMED 1 (A5-03); OWNER DECISION 2 (A5-02, A5-10); DEFEATED 0.
- **Audit thresholds:** neither fired. The Defender defeated none of the 11 (not more than half), and it did lower 4 (so the "none defeated or downgraded" check does not apply).
- **Self-check:** each downgrade above rests on a control or record that I read or ran. None rests on probability alone.

---

## Part 2. Medium and Low findings: rulings by root cause

### R7. Floor text, its source, and the Fit check disagree
All edits here change Floor wording, so they need one batched FLOORS_EDITION bump (see R8). Owner decision: yes.

| Finding | Severity | Ruling and evidence |
|---|---|---|
| A2-01 with A3-04 | Medium | P13 says "use only `transform` and `opacity`" (`catalog/floors.ts:110`); craft rule 4.6 asks for `background-color` and `color` transitions (`craftRules.ts:186`). |
| A3-02 | Medium | A11 carries `standard: true`, but research record 12a:111 calls the skip link "a convention, not text of the standard". A4's quotation is cut to "from the link text alone". |
| A3-03 | Medium | Q7 cites a Google page that does not state one `h1` or heading order; 12c:69 records Google's counter-evidence. |
| A2-02 | Medium | P1 and P2 say "Aim for", yet the Fit check turns them into deviation lines (`plugin/fit/src/floors.ts` lines 462-463). |
| A2-03 | Medium | Q2's exception "unless the owner chose to hide the page" cannot be reached: no Studio control records that choice (grep). |
| A2-14 with A3-05 | Low | The large-text rule says "18.66 px and bold"; the code uses `weight >= 700` and `18.66` (`fit.ts:614`). |
| A3-11 | Low | S7 does not say that `noopener` is now implied; Q2 also fails `nosnippet`. |
| A3-09 | Low | `FLOOR_EVIDENCE` prints "long-standing convention" (`vision.ts:237`), even for criteria added in 2023. |

### Other Medium root causes

- **R8 (Medium, FUTURE, owner decision): A5-04 with A2-18.**
  - Evidence: `FLOORS_EDITION = 3` is defined twice. With any other edition, the Fit check clears every Floor line (`fit.ts` lines 671-673). `VISION_FILES` holds no project file (`vision.ts:36`).
  - Fix: batch every Floor wording fix into one edition. Add the project JSON to the archive. Let the Fit check read the previous edition.
- **R9 (Medium): `guarantees.md` and the planning records drift, and the Health block does not catch it.**
  - Members: A1-02, A1-03, A1-04, A1-10, A2-22, and PLAN.md:19 "33".
  - Verified:
    - lines 3 and 4 give two version lines (1.26 and 1.30);
    - line 881 still names `PRESCRIPTION.md`;
    - lines 967 and 985 both use the ID §66.10;
    - the folder `plugin/fit/exit` does not exist;
    - line 145 is a dead contents entry;
    - the guarantees say "33 of the 56", while `CHECKED_PART` holds 38 (I counted by running the module);
    - line 971 says only `fit-look` is read-only, while `fit-check.md` also allows `Read` only;
    - Health (line 1554) says "No findings".
  - Fix: delete the stale blocks, then regenerate the file. Add a test for duplicate IDs and dead anchors.
- **R10 (Medium): A5-05, session records too large and contradictory** (the verified facts are in Part 1). Fix: archive old build-log entries, renumber SPEC, and add a test for duplicate headings.
- **R11 (Medium): the security-Floor parsers implement only part of each standard.**
  - A4-02: the meta-refresh regex requires `url=` (`collect.ts:148`). I reran it: `content="30; https://evil.example/steal"` gives Status 0, while the `url=` control page gives Status 1.
  - A4-03: S5 reads only `script-src` (`plugin/fit/src/floors.ts` lines 433-434), so `script-src-elem 'unsafe-inline'` passes. I verified this by inspection; A4 ran it.
  - Owner decision: no; but see A5-15.
- **R12 (Medium, owner decision): A4-04, a refusal erases the round count.**
  - `cli.ts:137` runs `rmSync` on the receipts before the files are read and the browser starts. `fit-repair.md` step 1 then restarts from fit-check at round 0.
  - D81 (6) accepts that the model counts the rounds. It does not accept that the program deletes the record the model counts from.
- **R13 (Medium, owner decision): Catalog provenance fields overstate review and grade.**
  - Members: A3-06, A5-16, A3-08.
  - `App.tsx:715` shows "Reviewed on {step.reviewed}". In `directions.ts:50-52`, `REVIEWED = '2026-11-13'` sits beside "No outside source was consulted". The rule `size-step` is graded `expert-opinion`, although its own note says the figure is an AI estimate.
- **R14 (Medium, owner decision): no tool enforces "one building session at a time" or the full-check gate.**
  - Members: A5-13, and what remains of A5-06.
  - New evidence: commit `e0bc8e3` landed during this review round.
  - On A5-06: D81 (7) and (8) record the owner's acceptance of GitHub's run in place of a local full run, and of the hook timeout, so those parts are defeated. What remains: nothing verified enforces CI before a merge.
  - Fix: branch protection that requires the "check" job.

### Style root cause R15 (A2-17 and its symptoms)

- **Root, A2-17 (Medium, FUTURE):** no test guards active voice or one term per concept in VISION.md, RECEIPT.md, or the commands. `VAGUE_PHRASES` (`words.ts:24`) lacks "reference page".
- **Medium symptoms:**
  - A2-04: status-table rows of 119 to 151 words (`plugin/README.md` lines 58, 62 and 69).
  - A2-06: the Mockup goes by four names, for example `App.tsx:1160` and `vision.ts:329` "reference page".
  - A2-07: receipt titles state the requirement as a fact (`fit.ts` lines 696-702).
  - A2-08: passives in the receipt.
  - A2-16: passives and vague thresholds in VISION.md.
  - A1-05: "Floor A1" names a requirement, not one of the five Floors.
- **Low symptoms:**
  - A2-05: "one line" is never defined. Lowered from Medium: the context partly explains it.
  - A2-10: Studio passives.
  - A2-12: six names for the contrast minimum; "the usual least" appears 8 times.
  - A2-13: "the second one twice" is ambiguous (`receipt.ts:142`).
  - A1-06: the directions book points to the wrong screen for the download (`directionsBook.ts:55`).
  - A1-07: grammar slips (`App.tsx` lines 763, 1202 and 1400; `store.ts:676-678`).
  - A1-08: "backup" on a button (`store.ts:689`).
  - A1-09 (with A2-19): fit-look's "below 4.5 to 1" ignores 3:1 for large text.
  - A1-11: polish in the exported Vision; I verified "A person must still judge" and "recognise".
  - A1-12: "the 7 files", although the Fit check reads 4.
  - A1-13: "prescription" in the reference volume.
  - A1-14: README gaps, and the comment "35 Directions".
  - A3-07: "the one study". I fetched the live Understanding page for 2.5.5, which lists two studies.
  - A3-10 (with A2-20): README's "much closer to careful human work" has no evidence behind it.
  - A3-12: stale comments (`vision.ts:2`; `fit.ts:885-886`).

### Standalone findings
- **A5-08 (Medium, FUTURE, owner decision):** no re-run detects a change of model. The trial records do not name the model (001 line 9, 003 line 13).
- **A5-09 (Medium):** the receipt does not record the browser version (grep), and `dependabot.yml` has no entry for `/plugin`.
- **A5-11 (Medium, FUTURE, owner decision):** no privacy Floor exists; S9 is the only Floor that mentions personal data. [X: law to confirm].
- **A5-12 (Medium, owner decision):** every recorded approval took the builder's "(Recommended)" option (D55, D81, D84, D92).
- **A5-14 (Medium):** the private page is Version 26, "nobody has republished it since" (PROGRESS.md:13).
- **A5-15 (Medium, owner decision):** the threat model of the Fit check is not written down. The owner's answer decides whether A4-01, A4-02 and A4-03 stay at their present severity.
- **A5-07 (Low, FUTURE):** lowered from Medium; the fix (splitting the CI job) is cheap whenever the limit nears. I could not find the GitHub durations that A5 cites; PROGRESS.md:19 gives about 40 minutes locally, and `ci.yml:21` sets 75 minutes.
- **A5-17 (Low, low confidence):** the current bundle size is unmeasured by me or by A5.

## Rejected-findings list

| Finding | Reason |
|---|---|
| A2-09 | The receipt labels are fixed by CLAUDE.md's definition of the Honest receipt, SPEC:194 and PLAN:107. A2's house standard is not the owner's requirement. The VISION §6 heading moves into A2-16. |
| A2-11 | CLAUDE.md does not ban modal verbs. The examples are clear in context. |
| A2-21 | D78 defines the Floor names "as the code has them", so the code's names are the approved ones. |
| Duplicates and merges | A3-04 into A2-01. A3-05 into A2-14. A2-19 into A1-09. A2-20 into A3-10. A2-15 into A5-10. A2-18 into A5-04. A5-16 and A3-08 into A3-06. A2-22 into R9. A5's SPECULATION into A5-01. |
| A5-06 (partly defeated) | D81 (7) and (8) cover the timeout and the local full run. I could not find the cited "3,748 seconds". The rest is merged into A5-13. |

## What holds up (D11; each one verified by me)

1. The program marks see-through text "not measured" and gives the reason (`collect.ts` lines 403, 410 and 515; my receipt).
2. A fourth repair round is refused before any file is touched (`cli.ts:134`).
3. The look catches pixel-level hiding and the dark canvas (my two runs).
4. `CHECKED_PART` holds 38 entries, as the README says.
5. A meta refresh written with `url=` is caught (my control run).
6. The save label tells "Saved on this page" apart from "Saved in this browser" (`App.tsx` lines 42-43).
7. The receipt fences every quoted page text as "data, not instructions".

None of these offsets an open defect.

## Final ordered list of surviving findings

**High**

| # | ID | Severity | Root cause | Location | Cheapest fix | Owner decision |
|---|---|---|---|---|---|---|
| 1 | A3-01 | High | R1: styles, not pixels | `fit.ts` lines 76 and 503-513; `collect.ts` | Mark "not measured" (or sample the pixel) when the root has no background and the scheme can be dark | no |
| 2 | A4-01 with ARB-01 | High | R1 | `collect.ts`, `fit.ts` Content measure; `plugin/commands/*.md` | Run the look's "not drawn" and pixel-contrast test in the loop before status 0 | yes |
| 3 | A5-03 (reframed) | High | R4: storage | `platform.ts` lines 79-80 and 350-353; `store.ts:705` | Notice and retry on a db timeout; "Download everything"; a step in the M8 move | yes |
| 4 | A5-10 with A2-15 | High | R5: accessibility default | `engine.ts:78`; `App.tsx:194` | Ask "public site for someone else?" and default to "Fix for me"; relabel | yes |
| 5 | A1-01 | High | R2: plugin dependency | `plugin/package.json`; `fit.ts:15` | Add axe-core 4.14.0; fix the README | no |
| 6 | A5-02 | High | R6: static-page model | `plugin/fit/src`; the S2, S5 and S6 Floors | A decision record on approved outside services and multi-page scope | yes |
| 7 | A5-01 | High | R3: never run end to end | PROGRESS.md lines 42, 916 and 937 | The owner runs E1 now | yes |

**Medium**

| # | ID | Severity | Root cause | Location | Cheapest fix | Owner decision |
|---|---|---|---|---|---|---|
| 8 | A2-01 with A3-04 | Medium | R7 | `catalog/floors.ts:110`; `craftRules.ts:186` | Reword P13 to the PAINT set; one edition bump | yes |
| 9 | A3-02 | Medium | R7 | `catalog/floors.ts` lines 58 and 65 | Set A11 to `standard: false`; quote 2.4.4 in full | yes |
| 10 | A3-03 | Medium | R7 | `catalog/floors.ts:94`; 12c:114 | Cite MDN; note Google's counter-evidence | no |
| 11 | A2-02 | Medium | R7 | `catalog/floors.ts` lines 101-102; plugin `floors.ts` lines 462-463 | Make P1 and P2 a lab duty, or information only | yes |
| 12 | A2-03 | Medium | R7 | `catalog/floors.ts:91` | Delete the "unless" clause | yes |
| 13 | A5-04 with A2-18 | Medium | R8 | both `FLOORS_EDITION`; `vision.ts:36` | Batch one edition; project JSON in the archive | yes |
| 14 | A1-02, A1-03, A1-04, A1-10, A2-22 | Medium | R9 | `guarantees.md` lines 3, 145, 835, 881, 961, 971, 985 and 1554; SPEC:455 | Delete the stale blocks; regenerate; ID and anchor test | no |
| 15 | A5-05 | Medium | R10 | PROGRESS, SPEC and PLAN | Archive the log; renumber; duplicate-heading test | no |
| 16 | A4-02 | Medium | R11 | `collect.ts:148` | Parse the refresh content as the standard does | no |
| 17 | A4-03 | Medium | R11 | plugin `floors.ts` lines 433-434 | Also test `script-src-elem` and `-attr`, and `default-src` | no |
| 18 | A4-04 | Medium | R12 | `cli.ts:137`; `fit-repair.md` step 1 | Keep a `rounds.json` that only rises | yes |
| 19 | A3-06 with A5-16 and A3-08 | Medium | R13 | `App.tsx:715`; `directions.ts` lines 50-52; `researchRules.ts` lines 131-134 | Split into `written` and `reviewed: null`; grade AI estimates honestly | yes |
| 20 | A5-13 (with the rest of A5-06) | Medium | R14 | GitHub settings; D72 | Branch protection that requires "check" | yes |
| 21 | A2-17 | Medium | R15 root | `words.ts`; tests | A voice and term test on the generated VISION.md and receipt | no |
| 22 | A2-04, A2-06, A2-07, A2-08, A2-16, A1-05 | Medium | R15 | README, receipt, VISION.md, `App.tsx` | Apply the rewrites; batch the Floor text with R8 | A2-16 yes (Floor text) |
| 23 | A5-08 | Medium | model drift | trial RECORDs | A re-run per model change | yes |
| 24 | A5-09 | Medium | browser version | `cli.ts:157`; `dependabot.yml` | Record the version; test that the pins match | no |
| 25 | A5-11 | Medium | privacy Floor | catalog S9 | Add a privacy requirement before M9 | yes |
| 26 | A5-12 | Medium | approval gate | DECISIONS | State the case against for one-way decisions | yes |
| 27 | A5-14 | Medium | stale private page | PROGRESS.md:13 | Republish; show the commit in the footer | no |
| 28 | A5-15 | Medium | threat model | DECISIONS | Write the Fit check's threat model | yes |

**Low**

| # | ID | Severity | Root cause | Location | Cheapest fix | Owner decision |
|---|---|---|---|---|---|---|
| 29 | A2-14 with A3-05, A3-11, A3-09 | Low | R7 | `catalog/floors.ts`; `vision.ts:237` | Use the exact wording; give the threshold as 56/3 px | A2-14 yes |
| 30 | A4-05 | Low | R1 | `fit.ts` Colors measure | Count single-stop gradients and covering shadows | no |
| 31 | A2-05, A2-10, A2-12, A2-13, A1-06, A1-07, A1-08, A1-09, A1-11, A1-12, A1-14, A3-07, A3-10, A3-12 | Low | R15 | as listed in Part 2 | Text edits | no |
| 32 | A1-13 | Low | R15 | `ui-ux-reference-v2.md` lines 50 and 93 | Keep "prescription" as a metaphor only, or drop it | yes |
| 33 | A5-07 | Low | CI time | `ci.yml:21` | Split the job; run the sweeps nightly | no |
| 34 | A5-17 | Low | bundle size | `scripts/check-size.mjs` | Load fonts on demand | no |

## Flags
- **Instructions in the material.** None of the five reports, and none of the files I read, tried to redirect this review. I treated CLAUDE.md as material.
- **Concurrent commit.** Commit `e0bc8e3` changed the plugin command files during an active red-team round. Hard rule 12 asks that units of work be reviewed. The commit also contradicts the premise of this round. The orchestrator should decide whether Round 3 rulings need a delta pass on `e0bc8e3`. I checked only that it does not change R1, R11, R12 or A1-01, and that it does change R7's literal outcome.

## Coverage note
- **Attacked:** every finding's cited location, by reading or grep, plus the runs listed under Method. I also looked for a recorded default for the accessibility profile (none), a decision on outside services (none), a browser-version field (none) and a Studio control to hide a page from search (none).
- **Skipped:**
  - re-fetching A3's other 27 cited pages;
  - A2's full scanner counts;
  - the full text of `directions.md`;
  - most of FINDINGS.md.
- **Could not test:**
  - GitHub branch protection and CI durations;
  - a real Claude Code plugin load, including `${CLAUDE_PLUGIN_ROOT}`;
  - the private claude.ai page and a slow `use('db')`;
  - a real registry `npm install`;
  - the current bundle size;
  - whether e0bc8e3 passed `npm run check`.
- **Files:** my reproduction files are in the session's scratch folder (not kept): `dark.html`, `light.html`, `px.mjs`, the `o-*` receipts and the `look-*` folders.
- **Note:** "no findings" in any area is not proof of absence.
