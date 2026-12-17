# Review of the repairs of 2026-12-08: Security attacker

The owner approved this round of four reviewers (decision D98): the security attacker, the confused first-time user, the drift and truth auditor, and the reviewer subagent, which compares changes with `SPEC.md`. Each reviewer received the code and the running programs, not the builder's conclusions. Each handed its report back as text; this file holds that text word for word, below the line. The scratch folders it names lasted only for the session. What the builder did with each finding is in `redteam/FINDINGS.md`, section "Review of the repairs of 2026-12-08".

---

Security attacker review of commits 8c5281b to 2ee65f9 (the repairs of 2026-12-08)

I ran 7 reproductions. All files are in /tmp/claude-0/-home-user-Frontend/05f1e85c-2c2a-5e1e-823f-634a3377d480/scratchpad/review-security/ (builds/, results/, p6/). I changed nothing in the repository.

FINDINGS

SEC-R1: blocker. A hostile page gets a false contrast pass (Status 0) on a dark canvas.
- Where: plugin/fit/src/collect.ts, the `askedScheme` / `darkCanvas` lines added in 3a4e88a (about lines 165-167).
- The flaw: the rule reads only the first `meta[name="color-scheme" i]` and splits its content as plain words. Chromium does three things differently:
  - It skips a color-scheme meta whose content is empty or missing and uses the next one.
  - It parses the content as CSS, so a comment (`/**/dark`) and an escape (`\64 ark`) both mean `dark`.
- Reproduction 1 (builds a page per form and reads a canvas pixel; script probe-scheme.mjs): Chromium draws the canvas at [18,18,18] for each of these forms, while the collect.ts rule decides "not dark":
  - `<meta name="color-scheme"><meta name="color-scheme" content="dark">`
  - the same with `content=""` in the first tag
  - `content="/**/dark"`
  - `content="\64 ark"`
- Reproductions 2 and 3 (Fit check against plugin/fit/trials/reference-floors, a Vision that writes Floor A1). Both builds are the reference build with html and body made transparent, and the browser draws them identically (dark canvas):
  - builds/half-dark-plain.html (plain `content="dark"`): "28 texts ... not measured", Status 1, exit 1. The A3-01 repair works for the plain form.
  - builds/half-dark-empty-first.html (an empty meta first): "No deviation ... Status 0", exit 0.
- Reproduction 4 (screenshot, shot.mjs): the link "About checkups and cleanings", rgb(15,78,163), sits on an [18,18,18] ground at 2.35 to 1. The Fit check measured it against white (7.96 to 1). The screenshot builds/v-half-dark-empty-first.png shows the headings "What we do", "Repairs" and "Urgent visits" nearly invisible, yet the receipt reports no contrast deviation.
- Repair: stop re-implementing Chromium's meta parsing. Ask the browser for the used scheme instead:
  - Option 1: in collect.ts (isolated world), insert a temporary element with `color: Canvas; color-scheme: inherit` under documentElement, read its computed color, and remove it. Or read the canvas color from a screenshot pixel outside every box.
  - Option 2 (fallback): treat the canvas as dark whenever any color-scheme meta exists whose decoded text contains "dark", and the root is not explicitly `light`.
  - Either way, add e2e cases for the four forms above.

SEC-R2: major. A tab or newline after the directive name hides `script-src-elem` / `script-src-attr` from Floor S5.
- Where: plugin/fit/src/floors.ts. The `rule()` helper (about line 423) matches with `r.startsWith(`${name} `)`, a single space only. The new loop (about lines 305-308) treats `null` as "absent, nothing to check".
- Why it matters: a CSP separates a name from its value with any ASCII whitespace. So `script-src-elem<TAB>'unsafe-inline'` is a live directive to the browser, but `rule('script-src-elem')` returns null. The other directives fail safe: object-src, base-uri, form-action and script-src each give a deviation when null. The new loop does not.
- Reproduction 5 (p6/csp-run.mjs, scripts on, policy `script-src 'none'; <dir><sep>'unsafe-inline'`): the inline `<script>` and the `onerror` handler ran with a space, a tab, and a newline as the separator.
- Reproduction 6 (Fit check, reference-floors Vision):
  - builds/s5-space.html: "S5: the policy's script-src-elem holds something other than 'none'...", Status 1. The A4-03 repair works with a space.
  - builds/s5-tab.html (tab before `'unsafe-inline'`): Status 0, and the receipt's S5 line says "its script-src holds only none or hashes".
  - builds/s5-tab-attr.html (newline after `script-src-attr`): Status 0, same receipt line.
- Repair: split each directive on the first run of ASCII whitespace (`/[\t\n\f\r ]+/`), compare the name, and take the rest as the value. Keep first-wins for duplicate names, as now. Add tab and newline cases to the S5 e2e test.

WHAT HELD UP

- Meta refresh parser (collect.ts):
  - Read against the HTML "shared declarative refresh steps", it matches or over-reports: JS `\s` trims more than ASCII whitespace, and a missing separator after the time is still reported.
  - A `#` target under a hostile `<base href>` is still caught, because `base[href]` is collected as a reference.
  - `outside()` treats every non-data, non-fragment target as a reference, so I found no browser-followed refresh that goes unreported. Desk check only; I did not run it.
- Per-frame world counting (fit.ts), Reproduction 7 (`--run-scripts`, reference-floors Vision):
  - `document.open` after load: "replaced itself: a script wrote a new document over it".
  - A `javascript:` URL navigation of the main frame: "its document was opened again".
  - The same navigation together with a late iframe: also "its document was opened again". The late iframe does not mask it.
  - A late iframe alone: no false "replaced" failure.
- Byte-order mark and null tokens (vision.ts, look.ts, cli.ts), by reading only:
  - parseJson strips only a leading U+FEFF.
  - readDesignValues still refuses a top-level null, array or non-object before look.ts's typefaceNames runs.
  - Null, string and number tokens are skipped. A string-valued group (`"color": "abc"`) yields only characters, which are skipped.
  - I did not re-run the earlier attempt's BOM and null Vision folders; they remain in the scratch folder, unverified this time.
- Studio FileReader (apps/studio/src/App.tsx, about lines 1371-1391), by reading only:
  - The size cap is checked before reading.
  - `onerror` leaves the project unchanged and shows plain text. React renders it as text, with no innerHTML.
  - readAsText removes a UTF-8 byte-order mark itself.
  - One pre-existing race remains: two quick picks can let the slower read win. This is not a hostile-file issue, and I did not reproduce it.
- hundredthsDown (color.ts): status decisions still use the raw ratio, and rounding down only affects the printed number.
  - Unproven: a ratio within about 1e-11 below a least would print as the least itself (the 1e-9 nudge). I did not construct one, and 8-bit colors make it very unlikely.
- Network and file writes: every run stayed inside its result folder, and the DEAD_PROXY context is unchanged by these commits. I did not probe network reach separately.
