# Confused first-time user: review of the four book features (F041 to F044), 2026-12-18

The reviewer's final report, stored word for word except that paths to the scratch folder are shortened. The reviewer received the code and the running app, not the builder's conclusions. The builder's responses are rows BK-* in `redteam/FINDINGS.md`.

Confused first-time user review of PR 48's new parts. I built the page with `npm run build:page` and opened local-test.html in Chromium at 1280x800 and 375x800, on the Step "Menu (navigation)" after "Start from Soft Daylight" and on #summary. I edited no repository file.

Screenshots: (scratch folder, not kept)/ftu/top-375.png, (scratch folder, not kept)/ftu/top-1280.png, (scratch folder, not kept)/ftu/load-375.png, (scratch folder, not kept)/ftu/load-1280.png

Findings

1. **High.** Evidence bar on the Step (apps/studio/src/App.tsx:1700-1712; top-375.png). I read "1 of 3: search snippet · 1 of 3: your own file · 1 of 3: assistant's judgment" with no idea what "3" counts (3 Options? 3 Steps?). The only explanation is a `title` tooltip and an aria-label, and neither shows on a phone. Its spot above the question makes it look like a status. "Search snippet" is also jargon. Repair: add a visible lead-in such as "Sources of this guidance (3):" and link it to "What changes on this Step, and where this guidance comes from". Use the full words ("seen only as a search snippet").

2. **Medium.** Evidence bar at 375 pixels (top-375.png). The three parts wrap onto two lines and push the question below them. The colored left edges look like tags or buttons, but tapping does nothing. Repair: put it on one line ("Sources: 1 read as a snippet, 1 your file, 1 assistant's judgment"), or place it under the question.

3. **Medium.** Load section, every line (App.tsx:1727-1760; load-1280.png). No line says what to do. The "Does not hold: … at most 2 areas of strong color. Measured: 4" line names no areas, gives no next action, and names no Step that changes this. Repair: add a "What you can do" sentence to each rule, naming the Step that affects it (for example "Step 7 Colors: use the accent color on fewer areas"). Name what was counted where possible ("the button, the banner, …").

4. **Medium.** "Areas of strong color" and "filled button" are undefined (load section). I can't tell what makes a color "strong" or a button "filled". Repair: define each once in the "Why" line, for example "an area of saturated color larger than X".

5. **Low.** Phone versus the counting window (load-375.png). On a phone the text says the count uses a 1280 by 800 window. That is correct, but I wondered whether the phone first screen is ever checked. Repair: add "The phone's first screen is not counted."

6. **Low.** Repeated source line (load-375.png). All six lines carry the same long citation and "no person has reviewed it yet", which turns into a wall of text on a phone. Repair: state the source once in the intro paragraph and keep only the "Why" line in each item.

7. **Low.** "Holds" at the exact budget. "Measured: 4 (budget 4)" reads as "Holds", which is right, but "budget" sounds like a target to spend. Repair: "Measured: 4; the most allowed is 4."

8. **Low.** plugin/fit/src/look.ts:1216-1227, "### Line length". "A limit set in `ch` counts the digit 0…" is unclear to a newcomer: what is `ch`, and which limit? Also "level AAA, which the Floors do not require" leaves the reader unsure whether to act. Repair: explain `ch` ("a width unit based on the digit 0") and add "a long line is advice; nothing fails."

9. **Low.** plugin/fit/src/look.ts:1105, "Look at these" line. It says "narrow the text block, for example with the Vision's `--measure`". `--measure` is not explained anywhere I saw. Repair: say what it is and where it goes.

10. **Low.** plugin/fit/src/fit.ts:17, PERSUASION_NOTE. It is clear on its limits. But "Each line is for a person to look at" doesn't say what to do with a line. The label "(information)" also differs from "Lines for a person to look at" at fit.ts:712. Repair: add "If a line is a real trick, remove or reword it; if it is true (for example real scarcity), keep it." Use one label for both.

What was clear
- The intro of the load section is honest: it names the window size, calls each line advice, and says none of them changes the design.
- The "Why the budget exists" lines are plain and short.
- "Counting…" never stayed. Every line had appeared within about 4 seconds at both widths, though I did not time it exactly.
- "Does not hold" lines have a dark left edge that sets them apart.
- The line-length table in LOOK.md is easy to read. It compares the build with the Mockup and says how text is counted (without buttons, fields, and pictures).
- PERSUASION_NOTE says what is checked, what cannot be checked, and that an empty list proves nothing.

No blockers.
