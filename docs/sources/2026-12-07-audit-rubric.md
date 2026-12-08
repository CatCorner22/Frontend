<!--
Source: owner-supplied PDF "Frontend / UI / UX Reference, Corrected Code, and Audit Rubric" (11 pages,
revision dated December 7, 2026), reproduced in Kimi's volume "The Complete Frontend UI/UX Reference &
North Star Manual", Part VII.B, volume pages 243-253 (source pages 1 to 11; the volume's divider page is 242).
Extracted: 2026-12-07.
How obtained: from the PDF's selectable text (pdftotext page files pages_243.txt to pages_253.txt),
checked against the rendered pages (read visually: volume pages 243-245 and 247-252) for table structure,
bold run-in labels, and blank lines in the code. The code in section 4 was copied programmatically from the
text layer (one indentation prefix removed, one blank line removed where a page break fell inside the
`body` rule); the text layer collapses some runs of alignment spaces, so whitespace inside the code may
differ from the original (for example the original aligns the values of the colour tokens in a column).
Not corrected: the content is reproduced as written, including apparent errors (for example "border-sizing"
in table 3.2, the cross-reference "See table 7.2" in 1.1, and "section 8 maps each to audit tests" in
section 6). Apparent errors are listed in docs/reference/ui-ux-reference-v2.md, chapter 12.
Limits: this is the copy inside Kimi's volume, not the owner's original file. Whether Kimi changed any
wording cannot be checked without the owner's original PDF. The volume's running header and footer are
left out; the source's own footer is kept once per page as a page marker. Hyperlinks in section 8 are given
as printed. No part was unreadable.
Markdown escape: inside tables a literal pipe would be written "\|"; none occurs in this document.
-->

# Frontend / UI / UX Reference, Corrected Code, and Audit Rubric (owner-supplied schedule)

<!-- Source page 1 (volume page 243) -->

**Revision:** December 7, 2026. This document rebuilds the earlier conversation material from scratch and checks it against primary guides: Nielsen Norman Group (NN/g), the W3C WCAG 2.2 Understanding pages, MDN Web Docs, and Material Design / Apple platform guidance. Section 1 lists what was verified, what was corrected, and what could not be verified. Read it first.

## 1. Verification summary and corrections

### 1.1 Errors found in the earlier code and text (now fixed)

| # | Earlier statement or code | Problem found | Fix in this document |
|---|---|---|---|
| 1 | Dark-mode destructive button used white text on #f87171 | Measured contrast 2.77:1. Fails the 4.5:1 text requirement (WCAG 1.4.3). | New token --c-on-danger (dark: #0b1020 on #f87171 = 6.84:1). See table 7.2. |
| 2 | Loading state set aria-disabled="true" and pointer-events:none | aria-disabled styling turned the spinner state grey. pointer-events:none hides the progress cursor. Neither blocks keyboard activation; only a JS guard does. | Loading keeps primary colors, uses aria-busy plus a JS guard. A global click guard now blocks any aria-disabled control. |
| 3 | aria-disabled buttons treated as inert | MDN: aria-disabled does not remove focusability and does not stop the action; the author must implement the guard. | Capture-phase click guard added to the script. |
| 4 | Success state changed only --btn-bg | Hover/active still used the blue variant colors, so the button flashed blue on hover. | Success and error states now set hover/active tokens too. |
| 5 | "corner-shape / border-shape (newer): non-circular corners with logical radius longhands" | Conflated two properties. corner-shape modifies border-radius corners (and has logical longhands). border-shape is separate and makes border-radius ignored. corner-shape is not Baseline (limited availability). | Corrected in 3.4. Treat as progressive enhancement only. |
| 6 | WCAG 2.4.11 "forbids" a focused element being hidden | Imprecise. At AA, only entirely hidden fails; partial obscuring passes. AAA 2.4.12 requires none obscured. User-opened content is treated differently. | Stated precisely in 3.5 and the rubric. |
| 7 | Unused token --c-border; success colors hard-coded | Hard-coded values defeat the token system. | Tokens added: --c-success, --c-on-success; unused token removed. |

### 1.2 Claims that could not be verified against a primary source

- "Press feedback should land in under about 100 ms." This came from an unrated design blog. Treat it as a heuristic. NN/g only says feedback should be as quick as possible, ideally immediate.
- "Translated labels can be 30% or more longer." I could not source this, so it is removed. Test with long strings instead.
- The ranked list of top end-user customization options (section 5) is the author's synthesis. No authoritative survey was found. NN/g supports the principle (personalization, customization) but does not rank features.
- Onboarding statistics and the peak-end framing came from vendor blogs (unrated). They are presented as practitioner guidance, not research findings.
- WCAG 2.4.13 Focus Appearance (AAA) details (2 CSS px perimeter thickness, 3:1 change) are from the WCAG 2.2 text as I know it. I confirmed the criterion and its level from W3C material but did not re-read the full normative text in this session.

### 1.3 Claims confirmed against guides

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 1*

<!-- Source page 2 (volume page 244) -->

| Topic | Confirmed statement | Source |
|---|---|---|
| NN/g heuristics | Ten heuristics, unchanged since 1994 (updated wording 2020, reviewed Jan 2024). They are broad rules of thumb, not specific guidelines. Names: Visibility of System Status; Match Between the System and the Real World; User Control and Freedom; Consistency and Standards; Error Prevention; Recognition Rather than Recall; Flexibility and Efficiency of Use; Aesthetic and Minimalist Design; Help Users Recognize, Diagnose, and Recover from Errors; Help and Documentation. | S1 |
| Heuristic 7 | NN/g explicitly lists accelerators, personalization, and customization under Flexibility and Efficiency of Use. | S1 |
| light-dark() | Baseline widely available since May 2024. Needs color-scheme: light dark (usually on :root). MDN also advises not to override a user preference generally. | S2 |
| corner-shape | Limited availability, not Baseline. Needs a non-zero border-radius. Border, outline, box-shadow, overflow, backdrop-filter follow the shape; the hit/hover area stays the original box. border-shape disables border-radius. | S3 |
| aria-disabled | Does not change focusability or suppress behavior. Useful to keep a disabled-looking control discoverable. | S4 |
| :focus-visible | Applies when the UA decides focus should be evident. Removing focus styles makes keyboard use inaccessible. Focus indicator needs 3:1 (1.4.11). | S5 |
| 2.4.11 Focus Not Obscured (Minimum), AA | A focused component must not be entirely hidden by author-created content (sticky headers/footers, non-modal dialogs, cookie banners). Partial obscuring passes at AA; 2.4.12 (AAA) needs it fully visible. | S6 |
| 2.5.8 Target Size (Minimum), AA | 24 x 24 CSS px, with five exceptions: spacing, equivalent control, inline, user-agent control, essential. 2.5.5 (AAA) is 44 x 44 CSS px. | S7, S8 |
| Platform sizes | Apple: 44 x 44 pt default hit region (28 pt minimum). Material 3: 48 x 48 dp touch, 44 x 44 dp pointer. Units differ from CSS px. | S9, S10 |

## 2. Decision layers: how everything connects

| Layer | What you control | What it propagates to |
|---|---|---|
| Content and semantics | HTML element (button, a, input), label text, language, ARIA | Accessibility tree, keyboard behavior, SEO, label width |
| Design tokens | Color, type scale, spacing, radius, elevation, motion, z-index | Every component; one token edit restyles the product |
| Layout | Box model, flex/grid, breakpoints, container queries | Size, position, reflow, scrolling |
| Component | Anatomy, variants, sizes, states | Consistency, hierarchy, API surface |
| Behavior | Events, state machines, async handling, validation | Perceived speed, error rate, data integrity |
| Accessibility | Contrast, focus, target size, ARIA, motion preferences | Conformance, usability for everyone |
| Platform / performance | Input type (mouse, touch, keyboard), DPR, rendering cost | Hit areas, hover availability, animation smoothness |

## 3. The button, property by property

### 3.1 Nomenclature

- **Type** (functional role: submit, reset, toggle), **style** (visual hierarchy: primary, secondary, ghost/tertiary, destructive, link) and **state** (current interactive condition) are three separate dimensions.
- **Anatomy:** root element (the button), label, leading/trailing icon, optional spinner, focus ring (outline), and an optional state layer (an overlay pseudo-element used for hover/press tints).
- **Box model:** content, padding, border, margin. box-sizing: border-box makes width/height include padding and border. Padding and border are inside the clickable box; margin is outside it.

### 3.2 Shape and visual properties

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 2*

<!-- Source page 3 (volume page 245) -->

| Property | Controls | Interactions / side effects |
|---|---|---|
| border-radius | Corner rounding: small px = soft rectangle; half the height = pill; 50% on a square = circle | box-shadow, outline, background clip and overflow follow it; focus ring must look compatible |
| padding, min-inline-size, min-block-size | Inner space and minimum hit area | Directly determines target-size compliance; short labels need a size floor |
| border | Outline of the shape (width, style, color) | Adds to size unless border-sizing is border-box; boundary of an outlined button must reach 3:1 (1.4.11) if it is the only identifier |
| background (color, gradient) | Fill | Gradients vary the contrast under text; check the worst point |
| color | Label/icon color via currentColor | Contrast with background in every state and theme |
| box-shadow | Elevation, glow, inset pressed look (offset-x, offset-y, blur, spread, color, inset) | Follows border-radius; clipped by ancestors with overflow hidden; large blurs cost paint time; dark surfaces need different shadow treatment |
| outline, outline-offset | Focus ring | Takes no layout space; offset keeps it visible against the fill; use :focus-visible |
| opacity, filter | Dimming, blur | Opacity on the root also fades text and can break contrast |
| transform | scale, translate, rotate (e.g. scale(0.98) on press) | Does not alter layout; creates a stacking context |
| transition, animation | Smooths state changes (property, duration, timing function, delay) | Prefer transform and opacity; disable or shorten for prefers-reduced-motion |
| cursor, touch-action, user-select | Pointer hint, touch gesture handling, text selection | Cursor is mouse-only; touch-action: manipulation removes double-tap-zoom delay on the control |
| corner-shape (progressive enhancement) | Corner geometry within the border-radius area (round, scoop, bevel, notch, square, squircle, superellipse()) | Not Baseline. No effect without border-radius. Hit area remains the original box |

### 3.3 State matrix

| State | Selector / attribute | Typical treatment | Concerns |
|---|---|---|---|
| Default | .btn | Base fill, border, shadow | Must look clickable without hover |
| Hover | :hover inside @media (hover: hover) | Fill shift, shadow lift | Avoid sticky hover on touch |
| Active | .btn:active | Darker fill, scale down, shadow removed | Feedback should feel immediate |
| Focus | .btn:focus-visible | 3px outline with offset | 3:1 against adjacent colors; not entirely obscured (2.4.11) |
| Disabled (native) | button[disabled] | Muted fill and text | Removed from tab order; contrast exempt as inactive component; explain why |
| Disabled (ARIA) | aria-disabled="true" | Muted fill and text | Stays focusable; JS must block the action |
| Loading | aria-busy="true" | Spinner, text change | Block repeat activation; announce status in a live region |
| Success / error | data-status | Color plus text change | Never color alone |
| Pressed / expanded | aria-pressed, aria-expanded | Filled or checked look | Expose state to assistive tech |

### 3.4 Ripple effects of single changes

- **Font size / label length** changes button size, wrapping, and toolbar fit.
- **Padding** changes hit area, focus ring size, and visual density.
- **Radius token** changes the shape language product-wide, plus shadow and ring shape.
- **Color token** changes contrast in every state and every theme. A pair that passes in light mode can fail in dark mode (this happened in the earlier code).

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 3*

<!-- Source page 4 (volume page 246) -->

- **Shadow depth** changes hierarchy: if everything is elevated, nothing is.
- **Transition duration** changes perceived speed and requires a reduced-motion variant.
- **Sticky headers/banners** can hide focused controls; fix with scroll-padding and by testing keyboard navigation.
- **Element choice** (native button vs div) decides keyboard activation, form submission, and disabled behavior for free or at your cost.
- **Internationalization** affects text direction (use logical properties), fonts, and label length. Test with long strings and RTL.

### 3.5 Accessibility numbers, stated precisely

- Text contrast 4.5:1 (1.4.3); UI component boundaries and focus indicators 3:1 (1.4.11). Inactive (disabled) components are exempt.
- Target size: 24 x 24 CSS px at AA (2.5.8) with five exceptions; 44 x 44 CSS px at AAA (2.5.5). Apple and Material go further for touch (44 pt, 48 dp).
- Focus Not Obscured (2.4.11, AA): not entirely hidden. 2.4.12 (AAA): not obscured at all. 2.4.13 Focus Appearance (AAA) sets a stronger focus-indicator size and contrast requirement.

## 4. Corrected reference implementation

Single file (index.html). Includes tokens with light-dark(), variants, sizes, all states, a dark-mode toggle with no flash, and a loading handler. Fixes from section 1.1 are applied. Note the head script must run synchronously, before first paint.

<!-- The code below runs across source pages 4 to 7 (volume pages 246-249). Page markers inside the code are omitted. -->

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Button system</title>
<script>
/* Apply saved theme before first paint (must NOT be defer/async) */
(function () {
  try {
    var s = localStorage.getItem('theme');
    if (s === 'light' || s === 'dark') document.documentElement.dataset.theme = s;
  } catch (e) {}
})();
</script>
<style>
:root {
  color-scheme: light dark;           /* required for light-dark() */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --fs-sm: .875rem; --fs-md: 1rem; --fs-lg: 1.125rem;
  --lh-tight: 1.25; --fw-medium: 600;
  --space-1: .25rem; --space-2: .5rem; --space-3: .75rem; --space-4: 1rem; --space-6: 1.5rem;
  --radius-sm: 4px; --radius-md: 8px; --radius-pill: 999px;
  --shadow-1: 0 1px 2px rgb(0 0 0 / .20);
  --shadow-2: 0 4px 10px rgb(0 0 0 / .25);
  --dur-fast: 100ms; --dur-base: 160ms; --ease: cubic-bezier(.2, 0, 0, 1);
  --target-min: 44px;

  --c-surface:        light-dark(#ffffff, #0b1020);
  --c-text:           light-dark(#111827, #f3f4f6);
  --c-primary:        light-dark(#1d4ed8, #60a5fa);
  --c-primary-hover: light-dark(#1e40af, #93c5fd);
  --c-primary-active: light-dark(#1e3a8a, #bfdbfe);
  --c-on-primary:     light-dark(#ffffff, #0b1020);
  --c-danger:         light-dark(#b91c1c, #f87171);
  --c-danger-hover:   light-dark(#991b1b, #fca5a5);
  --c-danger-active: light-dark(#7f1d1d, #fecaca);
  --c-on-danger:      light-dark(#ffffff, #0b1020);
  --c-success:        light-dark(#15803d, #4ade80);
  --c-on-success:     light-dark(#ffffff, #0b1020);
  --c-focus:          light-dark(#111827, #f3f4f6);
  --c-disabled-bg:    light-dark(#e5e7eb, #1f2937);
  --c-disabled-text: light-dark(#6b7280, #9ca3af);
}
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] { color-scheme: dark; }

*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0; padding: var(--space-6);
  font-family: var(--font-sans);
  background: var(--c-surface); color: var(--c-text);
  transition: background-color var(--dur-base) var(--ease), color var(--dur-base) var(--ease);
}
.row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); margin-block: var(--space-4); }

.btn {
  --btn-bg: var(--c-primary);
  --btn-bg-hover: var(--c-primary-hover);
  --btn-bg-active: var(--c-primary-active);

  --btn-fg: var(--c-on-primary);
  --btn-border: transparent;
  --btn-radius: var(--radius-md);
  --btn-pad-y: var(--space-3);
  --btn-pad-x: var(--space-6);
  --btn-fs: var(--fs-md);

  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  min-block-size: var(--target-min); min-inline-size: var(--target-min);
  padding: var(--btn-pad-y) var(--btn-pad-x);
  font: var(--fw-medium) var(--btn-fs)/var(--lh-tight) var(--font-sans);
  white-space: nowrap; text-decoration: none;
  color: var(--btn-fg); background: var(--btn-bg);
  border: 2px solid var(--btn-border); border-radius: var(--btn-radius);
  box-shadow: var(--shadow-1);
  cursor: pointer; user-select: none;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  transition: background-color var(--dur-base) var(--ease),
              box-shadow var(--dur-base) var(--ease),
              transform var(--dur-fast) var(--ease);
}
@media (hover: hover) {
  .btn:hover:not(:disabled):not([aria-disabled="true"]) {
    background: var(--btn-bg-hover); box-shadow: var(--shadow-2);
  }
}
.btn:active:not(:disabled):not([aria-disabled="true"]) {
  background: var(--btn-bg-active); box-shadow: none; transform: scale(.98);
}
.btn:focus-visible { outline: 3px solid var(--c-focus); outline-offset: 3px; }

.btn--secondary {
  --btn-bg: transparent;
  --btn-bg-hover: color-mix(in srgb, var(--c-primary) 12%, transparent);
  --btn-bg-active: color-mix(in srgb, var(--c-primary) 22%, transparent);
  --btn-fg: var(--c-primary); --btn-border: var(--c-primary);
  box-shadow: none;
}
.btn--ghost {
  --btn-bg: transparent;
  --btn-bg-hover: color-mix(in srgb, var(--c-text) 10%, transparent);
  --btn-bg-active: color-mix(in srgb, var(--c-text) 18%, transparent);
  --btn-fg: var(--c-text);
  box-shadow: none;
}
.btn--destructive {
  --btn-bg: var(--c-danger); --btn-bg-hover: var(--c-danger-hover);
  --btn-bg-active: var(--c-danger-active); --btn-fg: var(--c-on-danger);
}
.btn--link {
  --btn-bg: transparent; --btn-bg-hover: transparent; --btn-bg-active: transparent;
  --btn-fg: var(--c-primary); --btn-pad-x: var(--space-1);
  box-shadow: none; text-decoration: underline; text-underline-offset: 3px;
}
.btn--sm { --btn-pad-y: var(--space-2); --btn-pad-x: var(--space-4); --btn-fs: var(--fs-sm); }
.btn--lg { --btn-pad-y: var(--space-4); --btn-pad-x: 2rem; --btn-fs: var(--fs-lg); }
.btn--pill { --btn-radius: var(--radius-pill); }
.btn--square { --btn-radius: var(--radius-sm); }
.btn--icon { padding: 0; inline-size: var(--target-min); border-radius: 50%; }
.btn--block { display: flex; inline-size: 100%; }

.btn:disabled, .btn[aria-disabled="true"] {
  --btn-bg: var(--c-disabled-bg); --btn-fg: var(--c-disabled-text); --btn-border: transparent;
  box-shadow: none; cursor: not-allowed;
}
.btn[aria-busy="true"] { cursor: progress; }
.btn__spinner {
  display: none; inline-size: 1em; block-size: 1em;
  border: 2px solid currentColor; border-inline-end-color: transparent;
  border-radius: 50%; animation: spin .7s linear infinite;
}
.btn[aria-busy="true"] .btn__spinner { display: inline-block; }
@keyframes spin { to { transform: rotate(360deg); } }

.btn[data-status="success"] {
  --btn-bg: var(--c-success); --btn-bg-hover: var(--c-success);
  --btn-bg-active: var(--c-success); --btn-fg: var(--c-on-success);
}

.btn[data-status="error"] {
  --btn-bg: var(--c-danger); --btn-bg-hover: var(--c-danger-hover);
  --btn-bg-active: var(--c-danger-active); --btn-fg: var(--c-on-danger);
}

#theme-toggle .icon-sun { display: none; }
#theme-toggle[aria-pressed="true"] .icon-sun { display: block; }
#theme-toggle[aria-pressed="true"] .icon-moon { display: none; }

@media (prefers-reduced-motion: reduce) {
  .btn, body { transition: none; }
  .btn:active { transform: none; }
  .btn__spinner { animation-duration: 1.6s; }
}
@media (forced-colors: active) {
  .btn { border-color: ButtonText; }
  .btn:focus-visible { outline-color: Highlight; }
}
</style>
</head>
<body>

<div class="row">
  <h1>Button system</h1>
  <button class="btn btn--ghost btn--icon" type="button" id="theme-toggle"
           aria-label="Dark mode" aria-pressed="false">
    <svg class="icon-sun" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <svg class="icon-moon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    </svg>
  </button>
</div>

<div class="row">
  <button class="btn" type="button">Primary</button>
  <button class="btn btn--secondary" type="button">Secondary</button>
  <button class="btn btn--ghost" type="button">Ghost</button>

  <button class="btn btn--destructive" type="button">Delete</button>
  <button class="btn btn--link" type="button">Link style</button>
</div>

<div class="row">
  <button class="btn btn--sm" type="button">Small</button>
  <button class="btn btn--lg btn--pill" type="button">Large pill</button>
  <button class="btn btn--square" type="button">Square corners</button>
  <button class="btn btn--icon btn--secondary" type="button" aria-label="Close dialog">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
  </button>
  <button class="btn" type="button" disabled>Disabled</button>
</div>

<form id="demo-form" class="row" novalidate>
  <button class="btn" type="submit" id="save-btn">
    <span class="btn__spinner" aria-hidden="true"></span>
    <span class="btn__label">Save changes</span>
  </button>
  <p id="status" role="status" aria-live="polite"></p>
</form>

<script>
(function () {
  /* ---- theme toggle ---- */
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function effective() { return root.dataset.theme || (mq.matches ? 'dark' : 'light'); }
  function render() { toggle.setAttribute('aria-pressed', String(effective() === 'dark')); }
  toggle.addEventListener('click', function () {
    var next = effective() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    render();
  });
  mq.addEventListener('change', function () { if (!root.dataset.theme) render(); });
  render();

  /* ---- aria-disabled does NOT block activation by itself: guard it ---- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[aria-disabled="true"]');
    if (el) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  /* ---- loading state with double-submit protection ---- */
  var form = document.getElementById('demo-form');
  var btn = document.getElementById('save-btn');
  var label = btn.querySelector('.btn__label');
  var status = document.getElementById('status');
  var fake = function () {
     return new Promise(function (res, rej) { setTimeout(function () { Math.random() > .3 ? res() : rej(); }, 1500); });
  };
  function setState(state, text) {
     if (state === 'idle') delete btn.dataset.status; else btn.dataset.status = state;
     btn.setAttribute('aria-busy', String(state === 'loading'));
     label.textContent = text;
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (btn.getAttribute('aria-busy') === 'true') return;
    setState('loading', 'Saving\u2026');
    status.textContent = 'Saving changes.';
    try {
      await fake();
      setState('success', 'Saved'); status.textContent = 'Changes saved.';
      setTimeout(function () { setState('idle', 'Save changes'); }, 2000);
    } catch (err) {
      setState('error', 'Retry save');
      status.textContent = 'Save failed. Check your connection and try again.';
    }
  });
})();
</script>
</body>
</html>
```

Note: in the loading handler, "loading" is the only state that sets data-status to a value that is not styled; this is intentional so the button keeps its primary look while busy.

### 4.1 Measured contrast of the token pairs used

| Pair | Computed (WCAG formula) | Needed | Result |
|---|---|---|---|
| Light primary: white on #1d4ed8 | 6.70:1 | 4.5:1 | PASS |
| Light primary hover: white on #1e40af | 8.72:1 | 4.5:1 | PASS |
| Dark primary: #0b1020 on #60a5fa | 7.45:1 | 4.5:1 | PASS |
| Dark primary hover: #0b1020 on #93c5fd | 10.50:1 | 4.5:1 | PASS |
| Light danger: white on #b91c1c | 6.47:1 | 4.5:1 | PASS |
| Dark danger (old, white on #f87171) | 2.77:1 | 4.5:1 | FAIL |
| Dark danger (new): #0b1020 on #f87171 | 6.84:1 | 4.5:1 | PASS |
| Dark danger hover: #0b1020 on #fca5a5 | 9.98:1 | 4.5:1 | PASS |
| Light success: white on #15803d | 5.02:1 | 4.5:1 | PASS |
| Dark success: #0b1020 on #4ade80 | 10.86:1 | 4.5:1 | PASS |
| Light secondary text: #1d4ed8 on white | 6.70:1 | 4.5:1 | PASS |
| Dark secondary text: #60a5fa on #0b1020 | 7.45:1 | 4.5:1 | PASS |
| Light focus ring: #111827 on white | 17.74:1 | 3.0:1 | PASS |
| Dark focus ring: #f3f4f6 on #0b1020 | 17.20:1 | 3.0:1 | PASS |
| Light disabled text: #6b7280 on #e5e7eb (exempt: inactive) | 3.90:1 | - | n/a (exempt) |

Contrast computed with the WCAG relative-luminance formula. Hover/active tints made with color-mix() on transparent backgrounds depend on the page color, so measure those in the browser. Focus-ring contrast is measured against the page surface; the 3-px ring sits outside the button with a 3-px gap.

## 5. Customization options users commonly want

**Evidence status:** author's synthesis from common product patterns. No authoritative ranking was found. NN/g supports the principle under heuristic 7 (personalization and customization). Validate ordering with your own telemetry and interviews.

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 7*

<!-- Source page 8 (volume page 250) -->

| # | Option | Why | Implementation note |
|---|---|---|---|
| 1 | Theme: light / dark / system | Comfort, battery, accessibility | Default to system. Section 4 shows the pattern |
| 2 | Text size, zoom, density | Vision and preference | Use rem; offer compact/comfortable/spacious |
| 3 | Notification controls | Interruption management | Per channel and event; quiet hours |
| 4 | Language, region, units, date/time | Comprehension | Default from locale; allow override |
| 5 | Layout and navigation (reorder, pin, hide) | Frequent tasks first | Good defaults; always allow reset |
| 6 | Saved views, filters, sort, columns | Repeat workflows | Named, shareable, default-able |
| 7 | Keyboard shortcuts / remapping | Expert speed | Discoverable; never the only path |
| 8 | Dashboard widgets | Personal overview | Start from role templates |
| 9 | Accessibility options (contrast, reduced motion, focus) | Necessity for many users | Honor OS settings first |
| 10 | Privacy and data controls | Trust | Granular, plain language, changeable later |
| 11 | Defaults and templates | Less repeated work | "Save current as default" |
| 12 | Integrations and simple automation | Fits existing tools | Show what is connected/shared |
| 13 | Cross-device preference sync | Continuity | Server-side with local fallback |

**Tension with intuitiveness:** most users never change defaults, so the default must be right. Each option adds complexity, so hide advanced customization behind progressive disclosure and keep a reset. Limit customization to presentation, density, and shortcuts; keep core terminology and flows fixed so support and documentation stay tractable.

## 6. Designing for intuitiveness end to end

- **Anchor on the 10 heuristics** (section 8 maps each to audit tests). NN/g stresses they are rules of thumb, not specific guidelines, so pair them with user testing.
- **Progressive disclosure:** show core options first, reveal specialized ones on request, and make the path to them obvious (NN/g progressive disclosure guidance).
- **First run:** ask only what you need to personalize (such as role), then guide a single meaningful action. Branch onboarding by user goal and trigger hints when a feature becomes relevant. (Vendor/practitioner guidance, moderate confidence.)
- **Daily use:** minimize steps, choices, and memory load; give feedback, undo, and keyboard paths for every action.
- **Failure paths:** design offline, timeout, session-expiry, and permission-denied states explicitly. Prevent errors first, then write recoverable messages.
- **Measure it:** benchmark with new users before and after onboarding changes; combine friction logs, in-app surveys, and A/B tests.

## 7. Audit rubric

### 7.1 Method and scoring

- Scope one flow plus its entry and exit points.
- Run three passes: cold novice walkthrough, expert keyboard-only pass, and a hostile pass (bad input, interruptions, slow network).
- Record evidence for every score (screenshot, steps, observed result). Use two independent auditors and reconcile gaps of 2 or more points.
- Criterion score: 0 fails/absent; 1 partial with major gaps; 2 basics met with minor gaps; 3 fully met with evidence; N/A with reason.

| Severity | Definition | Action |
|---|---|---|
| S4 Blocker | Task cannot be completed, or data loss, safety, or legal exposure | Fix before release |

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 8*

<!-- Source page 9 (volume page 251); the severity table continues -->

| Severity | Definition | Action |
|---|---|---|
| S3 Major | Completed with significant difficulty or error risk | Fix this cycle |
| S2 Minor | Friction or inconsistency with easy workaround | Schedule |
| S1 Cosmetic | Polish only | Backlog |

### 7.2 Section A: Nielsen heuristics (weight 40%)

| ID | Criterion (NN/g name) | Pass test | Typical failure |
|---|---|---|---|
| A1 | Visibility of System Status | Every action gets feedback ideally immediately; long operations show progress; location is evident | Silent saves; endless spinner |
| A2 | Match Between the System and the Real World | No internal jargon; terms confirmed with at least 3 real users | Database field names as labels |
| A3 | User Control and Freedom | Visible exit on every modal/flow; Undo/Redo for destructive actions | Delete with no undo; wizard dead ends |
| A4 | Consistency and Standards | Same action = same label/icon/position; platform conventions followed | Save/Submit/Done/OK mixed |
| A5 | Error Prevention | Constraints, good defaults, confirmation for high-cost actions; prevent high-cost errors first | Free text for structured data |
| A6 | Recognition Rather than Recall | Options and labels visible; nothing to remember across screens | Instructions vanish before the step |
| A7 | Flexibility and Efficiency of Use | Accelerators, personalization, customization without burdening novices | Experts have no shortcuts |
| A8 | Aesthetic and Minimalist Design | One clear primary action; irrelevant info removed | Several competing primary buttons |
| A9 | Help Users Recognize, Diagnose, and Recover from Errors | Plain language, precise problem, constructive fix, visible treatment; entered data preserved | "Error 500"; form wipes on failure |
| A10 | Help and Documentation | Searchable, in context, task-focused, concrete steps; product usable without it | Help is a long PDF |

### 7.3 Section B: Journey (weight 20%)

| ID | Criterion | Pass test |
|---|---|---|
| B1 | First-run clarity | New user identifies the primary action in about 5 s and reaches a first success in one guided action |
| B2 | Progressive disclosure | Initial screens show core options only; the path to advanced options is obvious |
| B3 | Onboarding personalization | Asks only what is needed; content branches by goal |
| B4 | Re-entry | Leaving mid-flow and returning restores progress without loss |
| B5 | Cognitive load per step | Count steps, fields, and choices; one decision per step where possible |
| B6 | Completion | Clear confirmation and next step at the end |
| B7 | Failure paths | Offline, timeout, session expiry, permission denied are designed states |

### 7.4 Section C: Component and visual (weight 20%)

| ID | Criterion | Pass test |
|---|---|---|
| C1 | Semantic element | Native button/a/input used; keyboard activation works without extra code |
| C2 | Full state set | Default, hover, active, focus-visible, disabled, loading, success, error all implemented and distinct |
| C3 | Token usage | No hard-coded colors/sizes/radii; one token change propagates |
| C4 | Hierarchy | One primary action per view; secondary and tertiary clearly subordinate |
| C5 | Shape/effect consistency | Radius, shadow, border, motion follow one system |
| C6 | Hit area | At least 24 x 24 CSS px (2.5.8 AA, exceptions apply); 44 x 44 CSS px for touch (AAA 2.5.5; Apple 44 pt; Material 48 dp) |
| C7 | Disabled clarity | Disabled control explains why or how to enable it |
| C8 | Double-submit protection | Rapid repeat activation causes one request |
| C9 | Responsiveness | No overflow/clipping at 320 px width, 200% zoom, long labels, RTL |
| C10 | Theme parity | Light, dark, forced-colors keep legible contrast, borders, and focus |

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 9*

<!-- Source page 10 (volume page 252) -->

### 7.5 Section D: Accessibility (weight 15%; any task-blocking failure is S4)

| ID | Criterion | Pass test (WCAG 2.2) |
|---|---|---|
| D1 | Text contrast | At least 4.5:1 in every state and theme (1.4.3) |
| D2 | Non-text contrast | At least 3:1 for control boundaries, icons, focus indicators (1.4.11) |
| D3 | Keyboard | All functions operable by keyboard; logical order; no traps (2.1.1, 2.1.2, 2.4.3) |
| D4 | Focus visible and not obscured | Visible focus always; not entirely hidden by sticky UI (2.4.11 AA); AAA targets 2.4.12 and 2.4.13 |
| D5 | Names and roles | Accessible names (icon-only buttons labelled); state exposed via aria-pressed/busy/expanded (4.1.2) |
| D6 | Not color alone | Status and errors also use text or icon (1.4.1) |
| D7 | Motion | prefers-reduced-motion honored; nothing essential only in animation |
| D8 | Screen-reader pass | Primary flow completable; status changes announced via live region (4.1.3) |

### 7.6 Section E: Customization (weight 5%)

| ID | Criterion | Pass test |
|---|---|---|
| E1 | Defaults are right | Sampled users complete the core flow without changing settings |
| E2 | System preferences respected | Theme, text size, language, reduced motion follow the OS until overridden |
| E3 | Persistence | Choices survive reload and sync across devices, with local fallback |
| E4 | Reset | Reset-to-default per section and globally |
| E5 | Scope discipline | Customization changes presentation, density, shortcuts, not core terminology or flow |
| E6 | Discoverability | Settings found in under 10 s (a target, not a standard); grouped; searchable if many |
| E7 | No flash on load | Saved theme applied before first paint |

### 7.7 Adversarial test script

- Double-click and rapid-tap every submit action; also press Enter and Space repeatedly on a focused aria-disabled control.
- Paste very long strings, emoji, RTL text, and markup into every field.
- Submit empty, partial, and with the network off.
- Resize to 320 px, zoom to 200%, enlarge system text.
- Complete the entire flow using Tab, Shift+Tab, Enter, Space, Esc only.
- Expire the session mid-form, then Back and Refresh.
- Switch theme, language, and reduced-motion mid-flow.
- Open the same flow in two tabs and edit both.

### 7.8 Scoring and reporting

Weighted score = sum over sections of (section average / 3 x weight), out of 100. Bands: 85-100 ship-ready with polish only; 70-84 acceptable with scheduled fixes; 50-69 material usability risk; below 50 redesign. **Override:** any open S4 finding caps the result at "material usability risk". Weights are a starting suggestion, not a standard; raise Section D in regulated or healthcare contexts.

| ID | Criterion | Location | Steps | Evidence | Severity | Fix | Owner | Status |
|---|---|---|---|---|---|---|---|---|

## 8. Sources

S1 NN/g, 10 Usability Heuristics for User Interface Design (reviewed Jan 30, 2024)
https://www.nngroup.com/articles/ten-usability-heuristics/

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 10*

<!-- Source page 11 (volume page 253) -->

S2 MDN, light-dark() CSS function
https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark

S3 MDN, corner-shape CSS property
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape

S4 MDN, ARIA: aria-disabled attribute
https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled

S5 MDN, :focus-visible
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible

S6 W3C WAI, Understanding SC 2.4.11 Focus Not Obscured (Minimum)
https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html

S7 W3C, WCAG 2.2 (normative text)
https://www.w3.org/TR/WCAG22/

S8 Secondary summaries of 2.5.8 / 2.5.5 and exceptions (unrated; consistent with S7)
weaccess.ai, appetiteui.com, procurveux.com target-size articles

S9 Material Design 3, accessibility target sizes
https://m3.material.io/foundations/designing/structure

S10 Material 2 accessibility; Apple HIG 44 pt as quoted by secondary summaries
https://m2.material.io/design/usability/accessibility.html

S11 NN/g, Progressive Disclosure
https://www.nngroup.com/articles/progressive-disclosure/

Limits: heuristic audits find likely problems, not proven ones; pair with task-based testing with at least 5 users. Browser support statements reflect MDN as of the dates shown in the sources. Verify before shipping.

*Frontend / UI / UX reference and audit rubric - Dec 7, 2026 — Page 11*
