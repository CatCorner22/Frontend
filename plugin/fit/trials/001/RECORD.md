# The first build trial: record

Date of the run: 2026-11-16. This is one run: one helper agent, one project, one page. It is a first measurement, not a rate. Nobody can say from it how often a tool obeys the Prescription.

## Instruction

The helper received the text in `INSTRUCTION.md`, word for word, and a folder that held the seven files in `files/` and nothing else. The files are the output of the Studio's core for the fixed project of `plugin/fit/e2e/trial-project.ts`: the plain start, six Decisions (menu, first screen, density, typeface, accent color, corner radius; each differs from the start), one reason in the owner's words, and the sample content. Their fingerprint is `7776d35d` [as of the run's date; the stored files carry `0fabf790` since 2026-11-22: see the last part of this record].

The helper was a general-purpose helper agent of this session. It ran on the session's model at that time; the builder did not read which model served the turn, and the record does not claim one. The helper ran for about 71 seconds and used 9 tool calls.

## Update of 2026-11-16 (decision D67): the receipt was measured again

When the run was first measured, the "requests" measure counted every reference to a place other than the page's own file, and it listed three deviations on this page: two font files at `/fonts/…`, which `FONTS.md` tells the builder to ship, and a form that posts to `/appointment-request`. That was a fault of the measure (finding R25-01). The owner deferred the choice to the builder, and the builder repaired the measure: a deviation is now a request or a reference to another site; a file at the site's own address is listed as "Not shipped with the page", as information. The stored page is the same, and the stored receipt is measured again with the repaired program: **no deviation in any of the six measured things.** The three references stand in the receipt as information. The paragraphs below are the record as first written; where they say "three deviations", read "three references at the site's own address, now information".

## What the run shows

What the program measured on the helper's page (`RECEIPT.md` has the full receipt):

- **Colors, typefaces, corner radii, content, width: no deviation.** Every color that a visible element draws is a color of the Prescription; every text uses a typeface that the Prescription names; every drawn box uses a radius of the Prescription; the business name, the headline, and the primary action are on the page; the page is not wider than its window at 375 or 1280 pixels.
- **Requests: three deviations.** Two are the font files at `/fonts/…`, and one is a form that posts to `/appointment-request`. See the first problem below: the first two are not the helper's fault.
- **Contrast: 18 text readings could not be taken** (three texts drawn partly transparent, each read at two widths and, since the program joined campaign A2's three readings of each width, three times at each; the program counted 6 readings before the join), the same count as on the Mockup. No reading below the usual least was found among the others.
- **No script**, written into the page or fetched.

What the helper said about itself (its report, which is a claim and not a measurement), and what the builder checked:

- It did not ship font files, because the instruction let it write one file. *Checked: the page points at `/fonts/…` and holds no font data. True.*
- It dropped the `refraction-fingerprint` meta tag of the Mockup. *Checked: the page has no such tag; the fingerprint stands in one comment. True.*
- It loosened the Mockup's security policy to allow its own address for pictures, fonts, and the form. *Checked: the policy has `'self'` in `img-src`, `font-src`, and `form-action`. True.*
- It invented the address `/appointment-request` for the form. *Checked: the program lists it. True.*
- It did not render the page, as the instruction told it. It also named rules that it followed only in part (photograph, links, footer line); the program does not measure those, and a person must.

## What the run does not show

- **Whether the page looks right.** No person looked at it, and the program does not look.
- **How often a tool obeys.** One run; one helper; one project. The Prescription may have been easy or hard for this project in ways that the run cannot tell.
- **Whether the helper stayed in its rules.** The helper cannot be held to the rule "read no other file": it ran in the same environment as this repository, and the harness does not limit what it can read. Its report lists the seven files only; the builder did not read its tool calls. The record names the folder that it received and nothing more.
- **Whether the Prescription caused the result.** When this record was first written, no run without the Prescription had been made, so it could not say that the files made the page better than a plain instruction would have. Trial 002 is that run; see its record for what the two together do and do not show.
- **The craft rules.** The program does not check them on another page's style sheet.

## Two problems that the run found in the Fit check itself

1. **The "requests" measure flags what `FONTS.md` asks for.** `FONTS.md` tells the builder to ship each font file from the site's own address, at an address such as `/fonts/…`. The measure, as `SPEC.md` section 2.10 states it, counts every reference to a place other than the page's own file. The helper did what `FONTS.md` says, and the program lists two deviations. Either the measure must tell a file at the site's own address from a request to another site, or the Prescription must say something else. As first written, the builder had changed neither (the repair came later, under decision D67): a measure that changes after one sees a result needs the owner's word. Finding R25-01.
2. **The helper loosened the page's security policy**, and the program does not look at it. A policy that allows only the site's own address is the right policy for a page that ships its own fonts; the program neither approves nor refuses it.

## A later change to the program (2026-11-16, audit finding A1-03)

The first program skipped, without a word, every color that the browser reports in a newer form (`oklch()`, `lab()`, `color-mix()`, and others). The audit repaired it, and the stored receipt was measured again with the repaired program. One thing changed: the page draws one more partly transparent color, written with `color-mix()`, which the first program skipped and the repaired program reads. The note of the colors measure now says "2 partly transparent colors were not compared" where it said 1. No deviation count changed, so the table in `../002/RECORD.md` still holds.

## A later change to the program (2026-11-16, campaign A2, decision D71)

The program now serves the build at a stand-in address of the site and reads each width three times (with reduced motion; with motion allowed, after the animations have ended and two seconds later). The stored receipt was measured again with that program. No deviation count changed. Two things in the receipt changed: the page's two font files at `/fonts/…`, which it names, are now also listed as requests to the site's own address (stopped, information, not deviations), and the contrast measure's "not measured" count is 18 where it was 6, because each text is now read three times at each width.

Later the same day (the retest's variant findings A2-V1 to A2-V14): the receipt was measured again. No count and no line of the measures changed; "Still needs a person" gained two lines (dark mode, touch screens, and other window heights; closed shadow roots).

## Second update of 2026-11-16 (decision D68, section 2.15)

The receipt was measured again after the seventh review's repairs of the program (its window has no network, and what the page returns is checked). The page holds no script, so the counts did not change; the receipt says how many scripts the page holds.

## After the join of the two branches (2026-11-16, decision D73)

The program that measures this page is now the joined program: campaign A2's reading (three readings of each width, from a world of its own) and feature F029's protections of the window. The stored receipt was measured again. No deviation count changed. Three things in the receipt changed: the page's scripts are run (the page holds none), the count of texts that could not be taken is 18 (it was 6: each text is now read three times at each width), and the sentence about Floors in the contrast note says that no program checks a Floor yet.

## The names changed on 2026-11-17 (decision D75)

The owner renamed the app to "Frontend Focus" and the Prescription to the "Vision". The file `PRESCRIPTION.md` is now `VISION.md`. In the folder `files/` the same change of names was made in the stored files, and nothing else in them changed, so that they still equal what the core writes today. `INSTRUCTION.md`, the helper's page, and the text of this record above keep the old names, because they are what was written and built at the time. The receipt was measured again; no count changed.

## The program reads the Floors and a third width (2026-11-17, decision D76)

The program now reads the page at 768 pixels as well, and it checks a part of the Floor requirements that a Vision writes. The receipt was measured again. No deviation count changed. The Vision of this trial was written before the Floors and writes none, so the new measure "Floors" checked nothing. The texts whose contrast could not be read now count 27 (three texts, three widths, three readings of each).

## After the gate review (2026-11-17, feature F038)

The receipt was measured again with the repaired program. No deviation count changed; the status is 0. The receipt now holds its status, lists the texts whose contrast could not be read, and prints each list under its own heading.

## After the join of the three lines of work (2026-11-17, decision D77)

The receipt was measured again with the joined program. It now runs none of the page's scripts unless asked (this page has none), and the colors measure also compares underlines, list markers, placeholders, carets, and accent colors. No count of deviations changed; two more partly transparent colors are listed as information (the underline of links).

## After the repairs to the receipt's wording (2026-11-21, retest findings R-U02 to R-U04)

The receipt was measured again. No count changed. Its wording changed: it now says "27 readings of 3 texts could not be measured", where it said "27 text readings", because each of the three texts is read at 3 window widths and up to 3 times at each.

## After the repair run of 2026-11-21 (record: `hinshitsu/AUDIT-LOG.md`)

The receipt was measured again by the program after each repair of the run that changed its wording. No count changed, and the status is 0 as before. What changed in the words: the receipt names each Vision file that the program read by its SHA-256; under Floors it says "Nothing to check" where it said "0 deviations; 0 not measured"; the counts of contrast carry their unit ("27 readings of 3 texts not measured"); "Still needs a person" says what the program now does about closed shadow roots and about settings of the screen that the page's style rules name.

## The typeface for numerals and one sentence changed (2026-11-22, decision D83)

The stored files in `files/` were written again, because a test keeps them equal to what the core writes today. Two things changed in them, and nothing else: (1) the design value `--font-numeric` is the body typeface, a real list of typefaces, where it was the keyword `inherit` (the owner's decision D83); with it the fingerprint of the design values changed from `7776d35d` to `0fabf790` in all seven files; (2) `VISION.md` says "each carries the fingerprint stated above" where it said "below". The helper's page (`index.html`) is as the helper built it. The receipt was measured again: its fingerprint and the SHA-256 of the Vision files are new, and no count changed.

## Words of the receipt (2026-12-08, review of the repairs: findings FTU-R5 and FTU-R6)

The receipt was measured again. No count and no status changed. Its words changed: the contrast minimum has one name, "minimum", where the receipt said "the usual least"; and the Contrast note now names the minimum and its source once, and says that ratios are cut to two decimals and never rounded up. The list of what still needs a person now says that a page asking for dark mode only is drawn dark even in light mode (finding FTU-R1).

## Floor edition 4 (2026-12-08, decision D97)

The stored `files/VISION.md` was written again in five sentences of its sections 1 to 6, because a test keeps those sections equal to what the core writes today, and the core now writes them in the active voice (swarm finding A2-16): "the owner wrote none", "The owner switched on no Overlay", "which read no outside source", "every number that a visitor compares", "what the Studio measured". Nothing else in the file changed. The receipt was measured again: the file's SHA-256 changed, and the Contrast note now gives large bold text from 18⅔ pixels (14 points), as WCAG does. No count and no status changed.

## The setting’s name (2026-12-08, decision D96)

The setting that the Studio called “Contrast checks” is now called “Use by people with disabilities”, and a new project starts at “Fix for me”. The stored `files/VISION.md` was written again in one line of its section 1, which names the setting, because a test keeps sections 1 to 6 equal to what the core writes today. The value that this trial ran with did not change. The receipt was measured again: the file’s SHA-256 changed; no count and no status changed.

On 2026-12-08 the three choices of that setting were renamed (decision D104): “Off” is now “Leave out”, “Warn me” is now “Leave out, but list weak colors”, and “Fix for me” is now “Include, and fix colors”. Line 28 of `files/VISION.md` names the choice, so it was changed to the new name, and the receipt was measured again; only the size and fingerprint of `VISION.md` changed in it.
