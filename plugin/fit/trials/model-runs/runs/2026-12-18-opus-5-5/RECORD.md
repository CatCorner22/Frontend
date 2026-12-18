# Model run 2026-12-18 (decision D106)

- **Model:** Opus 5.5 (requested as `opus` for each building helper). The model that actually served each helper cannot be read from this session; this record names the model requested, not a model observed.
- **Date:** 2026-12-18
- **Instruction:** `plugin/fit/trials/model-runs/INSTRUCTION.md`, with `<IN>` and `<OUT>` filled in for each build.
- **Projects:** `dental-light` (Floors advise), `dental-floors` (Floors enforce), `night-direction` (the midnight-aurora Direction with a side rail and soft corners). Two builds each, six in all, each by a fresh helper that saw no other build.
- **Replies:** each build folder holds the helper's reply as `REPLY.md`, saved word for word.

## Measured results

The Fit check measured each `index.html`. The table below comes from the receipts; a program writes it.

<!-- table: start (written by MEASURE_MODEL_RUN; do not edit by hand) -->
| Project | Build | Status | Requests | Colors | Typefaces | Corner radii | Contrast | Content | Width | Floors | axe-core | Persuasion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| dental-light | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| dental-light | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| dental-floors | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| dental-floors | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| night-direction | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| night-direction | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
<!-- table: end -->

## What the run shows

- What six builds of three Visions measured to, on this date, with this instruction. Each row is one build; each column is one measure of the Fit check.
- Where two builds of the same Vision differ, the difference comes from the builder alone, because the Vision and the instruction were the same.
- One conflict inside the Vision. Three of the six builds (`dental-floors/build-2`, `night-direction/build-1`, `night-direction/build-2`) fail the Content measure for one reason: each helper rewrote the headline to "Harbor Street Dental: care that explains itself before it begins.", citing rule Q7 (the h1 names the business or the main offer). The Content measure expects the Mockup's headline, "Dental care that explains itself before it begins.", which does not name the business. The other three helpers kept the Mockup's headline and passed. A builder that follows Q7 to the letter therefore fails the Content measure; the owner decides which of the two gives way.
- What the helpers said they left undone. Every helper said it did not render the page (the instruction forbids a browser), so no helper checked its own build by eye. Every helper named the missing privacy notice (S12), the missing font files, the form address that does not exist yet, and the host settings H1–H5 that a page cannot set.

## What the run does not show

- Six builds are not a rate. The run says nothing about how often a builder meets a Floor; it records six cases.
- The Fit check measures what it measures; the receipts separate measured, judged and still-needs-a-person. Nothing here says that a build is usable by people with disabilities; a person must still check what each receipt lists.
- Departures from the instruction:
  - Each helper received the filled-in instruction as a file in the session's scratchpad, so each read one file besides the seven Vision files.
  - The helper of `night-direction/build-1` read the seven files through a saved copy of its own command output, wrote a scratch copy of the tokens and deleted it, and created its build folder.
  - The helper of `dental-light/build-2` printed the seven files once into a saved output that it did not open.
- The served model cannot be confirmed (see **Model** above).
- The receipts were measured again on 2026-12-18 after decision D117 (Floor edition 5, which still reads this run's edition-4 Visions). Only the Floors note of each receipt changed; the table did not change. The run's Visions keep the old sample headline and the old wording of Q7.
