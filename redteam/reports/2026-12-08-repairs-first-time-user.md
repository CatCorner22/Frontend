# Review of the repairs of 2026-12-08: Confused first-time user

The owner approved this round of four reviewers (decision D98): the security attacker, the confused first-time user, the drift and truth auditor, and the reviewer subagent, which compares changes with `SPEC.md`. Each reviewer received the code and the running programs, not the builder's conclusions. Each handed its report back as text; this file holds that text word for word, below the line. The scratch folders it names lasted only for the session. What the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of the repairs of 2026-12-08".

---

## Confused first-time user review: repairs of 2026-12-08 (8c5281b to 2ee65f9)

**What I did.** I read the diff for every text the owner sees in that range. I drove the built Studio (apps/studio/dist/artifact/local-test.html, built at 05:47, after the last commit in the range) with Playwright in Chromium:
- I opened damaged, newer-version, non-project and non-JSON files.
- I planted four kinds of unreadable saved copy before the Studio started.
- I forced the browser's file reader to fail for both file inputs (the project file and the own Directions file).

I also read the receipt and LOOK.md that an earlier attempt produced with the current Fit check code. That run used a copy of trial 002 whose build asks for dark mode only (`<meta name="color-scheme" content="dark">`). I re-checked those files on disk and did not re-run them.

I did not test a Vision that writes Floor A1 against the dark-mode build. I read the code for that path (fit.ts around line 690, cli.ts around line 176) but did not run it. I changed nothing in the repository.

Scripts, logs and screenshots are in /tmp/claude-0/-home-user-Frontend/05f1e85c-2c2a-5e1e-823f-634a3377d480/scratchpad/review-ftu/. This run's files are in its run3 folder; the earlier files are in the top folder and in run2.

## Findings

**FTU-R1 (major): the receipt's dark-mode reason names a cause but no consequence and no next step**
- **Where:** Fit check receipt, section "Contrast" (plugin/fit/src/collect.ts, `DARK_CANVAS`). The earlier run's receipt shows it: …/review-ftu/run2/dark-out/RECEIPT.md.
- **The owner sees:** "171 readings of 19 texts could not be measured … The reasons, by reading: 171 because the page asks for a dark color scheme, and no box behind the text sets a color." Then: "Texts whose contrast the program could not read. A person must judge these by eye:" and a list of 18 texts, among them the business name and the headline.
- **Why it confuses:**
  - "Color scheme", "box" and "sets a color" are technical terms the receipt never explains.
  - The receipt does not say the likely result. In a visitor's browser the page's background becomes a dark color the browser chooses, while the text keeps its own dark color. In this build that is dark ink on a dark page, which may be unreadable.
  - The receipt does not say the one-line fix.
  - The same receipt also says, under "Still needs a person": "The program reads the page in light mode". So the owner sees "dark color scheme" and "light mode" side by side with no link between them. That is two terms for one idea.
  - When the Vision writes Floor A1, these texts now set status 1, so the owner must act, but nothing says how.
- **Proposed reason:** "the page tells the browser to use dark mode only (its color-scheme), and no box behind the text has a background color of its own, so the browser chooses the background. In a dark-mode browser that background is dark gray, and dark text on it can be unreadable."
- **Proposed added line** under the list (or in the repair command): "To make these texts measurable, give the page's `body` a background color from the Vision, or remove the dark-only color scheme, then check again."
- **Wording:** use "dark mode" in both places, or explain "color scheme" once.

**FTU-R2 (major): the new message for an unreadable file says too little, and "could not be read" now means two different things**
- **Where:** apps/studio/src/App.tsx, line 1389 (project file) and line 1288 (own Directions file). The store notices are in apps/studio/src/store.ts, lines 676–689.
- **The owner sees:**
  - Under "Open a project file": "That file could not be read. Your open project is unchanged." (screenshot: …/review-ftu/run3/project-onerror.png)
  - Under own Directions: "That file could not be read. Your own Directions are unchanged."
- **Why it confuses:**
  1. The project message does not name the file. The own Directions section does ("The file you chose last: “genuine.json”."), so the owner sees the two inputs behave differently.
  2. It gives no cause and no next step. The usual causes are: the file was moved, renamed or deleted after it was chosen; the file is still downloading from a cloud drive; the computer does not allow access to it.
  3. The startup notice says "Your saved project could not be read." That case means the content is damaged or in the wrong format, which is a different problem. In the file input, a wrong-format file gets "That file was not opened." So "could not be read" means "the browser could not get at the file" in one place and "the content is wrong" in another. The owner cannot tell which problem they have.
- **Proposed message:** "Your browser could not open “{name}”. The file may have been moved, renamed or deleted after you chose it, or it may still be downloading. Your open project is unchanged. Check that the file is in its folder, then choose it again with “Open a project file”." Use the same wording, naming the own Directions button, for the second input.

**FTU-R3 (minor): the notice about a browser-saved copy calls it "the file" and gives no next step**
- **Where:** store.ts, line 685, combined with the reason text from core. Screenshot: …/review-ftu/s3-saved-damaged.png.
- **The owner sees:**
  - "Your saved project could not be read. The file does not match the project format. The problem is in the part that holds the design values. The Studio has not changed it and is not saving over it."
  - For a copy from a newer Studio: "A newer version of the Studio made this file, and this version cannot read it."
- **Why it confuses:**
  - The saved copy lives in the browser and is not a file, so the owner may search their folders for a file.
  - "The part that holds the design values" gives the owner nothing to act on.
  - The newer-version message does not say how to get the newer Studio.
  - The downloaded copy is named `unreadable-frontend-focus-project.txt`, and nothing says what to do with it.
- **Proposed wording:**
  - Use "the copy saved in this browser" instead of "the file" when the reason belongs to a saved copy.
  - Add a next step:
    - For a damaged copy: "If you have a project file you downloaded earlier, open it on the Summary with “Open a project file”."
    - For a newer copy: "Open the newest Studio file you have and open the project there."
    - For the downloaded copy: "Keep the downloaded copy; the Studio cannot open it, but nothing in it is lost."

**FTU-R4 (minor): "the kept copies" is not a name the owner can find on screen**
- **Where:** store.ts, line 689 (button label), plus the two notices about own Directions at lines 268–270.
- **The owner sees:** "Start a new project (the unreadable copy stays among the kept copies)".
- **Why it confuses:** The Summary's heading for this list is "Copies the Studio kept for you". The button does not say where the list is. Also, once the copy is kept there, its line reads only "A saved copy that could not be read. Kept on …", so the reason shown in the notice is lost.
- **Proposed button:** "Start a new project (the Studio keeps the unreadable copy on the Summary, under “Copies the Studio kept for you”)".
- **Proposed kept-copy line:** include the reason, for example "A saved copy that could not be read: the saved copy is cut off or damaged."

**FTU-R5 (minor): "the usual least" is unclear English, and the minimum has three names**
- **Where:**
  - plugin/fit/src/fit.ts, line 619, and plugin/fit/trials/002/RECEIPT.md
  - LOOK.md (look.ts, line 1141)
  - cli.ts, line 176
- **The owner sees:**
  - Receipt: "1.23 to 1, where 4.5 to 1 is the usual least, on p.promise …"
  - LOOK.md: "the usual least is 4.5 to 1, and 3 to 1 for large text"
  - Command line: "below the least contrast" and "below the usual contrast"
- **Why it confuses:** "least" used as a noun reads like a typo. The same idea has three names, and "usual" is never explained (it is the WCAG 2.x level AA minimum).
- **Proposed wording:** "1.23 to 1, below the usual minimum of 4.5 to 1, on …". Use "minimum" everywhere, and explain once: "the minimum that the WCAG 2.x rules ask for: 4.5 to 1 for ordinary text, 3 to 1 for large text".

**FTU-R6 (minor): the ratio changed from 1.24 to 1.23 on the same build, and nothing says why**
- **Where:** trial 002 receipt; hundredthsDown in color.ts.
- **The owner sees:** The build's SHA-256 is unchanged (f50b23e8…), but the ratio drops from 1.24 to 1.23.
- **Why it confuses:** An owner who compares receipts will think the page got worse. The receipt never says that ratios are cut down rather than rounded.
- **Proposed change:** add one sentence to the Contrast paragraph: "Ratios are cut to two decimals, never rounded up, so a ratio just under the minimum never prints as the minimum."

**FTU-R7 (minor): the look command asks the model to judge "large text", but LOOK.md gives no text size**
- **Where:** plugin/commands/fit-look.md, step 6.
- **The text says:** "every ratio below 4.5 to 1, or below 3 to 1 for large text (at least 24 pixels, or at least 18.66 pixels and bold, as Floor A1 says)".
- **Why it confuses:**
  - LOOK.md's table prints only the ratio or the range ("between 1.43 and 1.91 to 1"). It prints neither the text's size nor which minimum applies, although look.ts works out sizes. So the model must guess pixel sizes from a picture.
  - "As Floor A1 says" sends the reader to a Floor that the owner may have switched off for this project (D13).
  - For a range, the command does not say whether the lower or the higher number counts.
- **Proposed change:**
  - Have LOOK.md print the minimum for each row, for example "between 1.43 and 1.91 to 1 (minimum 3 to 1: large text)".
  - Change the command to: "every row whose lower number is below the minimum that LOOK.md names beside it".
  - Drop "as Floor A1 says", or write "as the WCAG 2.x rules define large text".

**FTU-R8 (minor): the Summary's list of Floors in VISION.md section 7 leaves one out**
- **Where:** apps/studio/src/App.tsx, line 1221 (the Vision section of the Summary).
- **The owner sees:** "VISION.md carries the Floors in its section 7: requirements on security, on being found by search, and on speed, each with its source, and, when Contrast checks is “Fix for me”, requirements for people with disabilities."
- **Why it misleads:** The Catalog has five Floor families, and section 7 also carries the five requirements on the host's settings (`floor: "host"`). vision.ts tells the AI coding tool to write these down for the owner as settings to make at the host. The owner is never told that such a list is coming, and it is the one Floor that is the owner's own job.
- **Proposed wording:** "…requirements on security, on the host's settings (a list of settings that you or your host must make; the page cannot set them), on being found by search, and on speed…".

**FTU-R9 (minor): the book of Directions does not say the download button appears only after you keep a Direction**
- **Where:** docs/reference/directions.md, introduction (written by packages/core/src/directionsBook.ts).
- **The owner reads:** "press “Download my own Directions” in the Studio (it shows on the Summary, under “Your own Directions as a file”)".
- **Why it confuses:**
  - The button appears only when at least one own Direction exists (App.tsx, line 1313), and its label carries a count: "Download my own Directions (2)". With none kept, the owner finds only "Open a file of own Directions" there.
  - The heading sits inside the section "Keep this design as a Direction of your own", far down the Summary.
  - The paragraph before it speaks of "the owner" in the third person, while this one says "you".
- **Proposed wording:** "…press “Download my own Directions” (it appears on the Summary once you have kept at least one, in the section “Keep this design as a Direction of your own”, under “Your own Directions as a file”)…".

**FTU-R10 (minor): the Summary's instructions say "seven files" but the button gives one archive**
- **Where:** the Vision section of the Summary.
- **The owner sees:** "put the seven files into one folder, open that folder with your AI coding tool…" Next to it is the button "Download all seven files as one file".
- **Why it confuses:** Only the message after the download explains that the "one file" is an archive to unpack. Before pressing, the owner cannot tell how one file becomes seven.
- **Proposed change:** Rename the button "Download all seven files as one archive (.zip)". Add to the hint: "or download them as one archive and unpack it into a folder."

**Seen in passing, outside the range (minor):**
- The receipt's axe-core section begins "0 deviations; 0 not measured" and then lists "color-contrast (1): .promise". The reason is real (axe findings are information only), but the count line reads like a contradiction. Proposed: "1 finding (information; findings are never deviations)."
- The heading "Contrast: measured, not required" sits above "171 readings … not measured".

## What worked well
- **Opening the wrong file in the Studio:** every message keeps the reason, ends with "Your open project is unchanged.", and reads as whole sentences. The old run-on text in brackets ("could not be read (reason)") is gone. The four planted saved copies each gave a distinct, true reason: cut off or damaged, not a Frontend Focus project file, made by a newer Studio, wrong format.
- **The notice about an unreadable saved copy:** it stops saving and says so in two places ("Not saving: see the notice at the top of the page"). It offers a download and a choice to start a new project that keeps the copy. The unreadable copy really does appear on the Summary under "Copies the Studio kept for you".
- **Text fixes in d4cb882:** "Text is usually easy to read from 4.5 to 1 upward" and the lower-case "put the seven files…" read cleanly. The list of the seven files, each with one plain sentence, is clear.
- **Messages after a download:** they say where the file went and how to bring it back.
- **The receipt keeps measured and judged findings apart:** a ratio below the minimum is plainly marked "information: not counted as deviations" when the Vision does not write Floor A1. The look command now covers large text, and the README now names axe-core and says its findings never change the status.
- **Text sizes in the Studio:** a Direction card no longer redraws while the owner types the project's name. That keeps the screen calm, though I did not measure it.
