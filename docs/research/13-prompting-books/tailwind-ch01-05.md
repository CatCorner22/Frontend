# tw1: "Prompting Tailwind CSS for Frontend Development", chapters 1 to 5

(The reader's chapter-by-chapter working notes stayed in the session's scratch folder and are not kept; this analysis is the record.)

## 1. Book facts

- **Title:** *Prompting Tailwind CSS for Frontend Development: Build Responsive Tailwind CSS Interfaces, shadcn/ui Components, Modern Dashboards, and Production Frontends Faster with AI Prompt Engineering*
- **Author:** Charles Reis Ribeiro. **Technical reviewers:** Kartik Bhat and Mahdieh Karimi.
- **Publisher:** Orange Education Pvt Ltd, AVA. First published July 2026. ISBN 978-81-69646-35-2 (paperback) and 978-81-69646-36-9 (e-book).
- **Code:** github.com/ava-orange-education/Prompting-Tailwind-CSS-for-Frontend-Development. The preface and chapter 2 also name github.com/charlesribeiro/prompt-to-tailwind.
- **Part read:** chapters 1 to 5 in full (about 43,800 words), plus the front matter for these facts. No page numbers appear in the text I was given, so every location below is a chapter and a section heading.
- **Tailwind version.** The preface promises "a strong foundation in Tailwind CSS v4", and chapter 2 sets up v4. Chapter 3, however, is v3 almost throughout. Chapter 4 mixes the two, and chapter 5 loads the v4 browser build in some samples and the v3 CDN in others. Section 5 lists each mix-up.

| Ch. | Title | In one line |
|---|---|---|
| 1 | Introduction to Generative AI in Programming | AI history from MYCIN to transformers, AI across the development lifecycle, five principles for talking to a model, and one generated button |
| 2 | Setting up the Environment | Node and nvm, a v4 Tailwind project, VS Code with Copilot or Cursor, API keys in `.env`, inline completion versus chat, three first prompts |
| 3 | Coding Fundamentals with AI – Building Basic UI Elements with Tailwind CSS | A tour of Tailwind's core features (mostly in v3 form), AI for generating, debugging and refactoring, and a card built in four steps |
| 4 | Prompting Copilot and GPT for Smarter Code | Nine prompting strategies, each paired with a Tailwind feature: `@theme`, arbitrary values, `aria-`/`data-` variants, container queries, `:has()`, `@apply`, plugins, Headless UI, Alpine, class safety |
| 5 | Building Dynamic Web Components with Advanced Tailwind CSS | Alpine.js dropdown, tabs, modal and form; React patterns: no concatenated classes, `cn`, CVA, Headless UI |

## 2. Summary

These chapters teach a habit: describe a component to a model in a structured prompt, read the Tailwind it returns, then refine it. Each technique gets a name (role-playing, few-shot, constraint-based, chain-of-thought, augmentation, corrective, multi-turn), and each comes with an "AI-generated output" that the book presents as correct. The most useful part for Frontend Focus is what the book shows without meaning to. Across about 20 generated samples, the model reliably meets the constraints that a prompt lists. It reliably leaves out what the prompt does not list: focus styles, `alt=""`, `autocomplete`, live regions. It sometimes claims a constraint it did not meet: a focus trap with no plugin loaded, TypeScript types that never appear. The author's commentary rarely catches either kind of miss. The Tailwind facts are often v3 taught under a v4 banner. Every runnable sample loads Tailwind (and often Alpine, React and Babel) from a CDN, so the code itself cannot be used under hard rules 6 and 7 or Floors S2, S3 and S5. The prompting structure and the record of failures are worth taking; the code is not.

## 3. Key concepts worth keeping

1. **A prompt must carry the code, the symptom, the goal, and the expected output format.** The chapter contrasts "fix css bug" with a prompt that supplies the HTML, the classes and the symptom, and asks for an explanation as well as a fix. (Ch. 1 "Prompt as Interface"; ch. 2 "A Quick Note on Context".) *Here:* fit-repair already supplies receipt lines. This confirms that the page's quoted lines belong in the repair prompt.
2. **Name the version of the framework in the prompt.** Old training data otherwise yields outdated names (`bg-light-blue-500`). (Ch. 3 "AI Code Generation with ChatGPT"; "Removing Unused CSS".) *Here:* a knowledge record for any future build that uses a framework. Plain CSS avoids the problem.
3. **A name that does not exist fails silently.** A mistyped or invented Tailwind class "will not do anything". (Ch. 3 "Prompting AI for Tailwind Snippets".) *Here:* the same failure applies to `var(--name)` when the name is not in `tokens.css`. A quick search found no Fit check for undeclared token names (I did not read the whole checker). That gap is a candidate.
4. **The model meets the constraints you list and drops the ones you don't.** Compare the explicit tabs prompt (roles, `aria-controls`, bound `aria-selected`, arrow keys) with the show/hide prompt, which got no `aria-expanded`. (Ch. 5 "Building an Accessible Tabs Component"; "Prompting Strategy: Instructional Prompting".) *Here:* this supports the Vision's design: write every Floor as an explicit, checkable sentence.
5. **The model can say it met a constraint that it did not meet.** The modal prompt says `x-trap` "requires the Alpine.js Focus plugin". The output never loads the plugin, yet its text says "Focus is trapped inside". The tabs call `$focus` without the plugin. The CVA prompt asks for TypeScript types and gets a `.jsx` file with none. (Ch. 5 "Building an Accessible Modal"; "Component Variants with CVA".) *Here:* this is the case for the honest receipt and for keeping "judged" apart from "measured".
6. **Style a state from the attribute that also announces it.** `aria-expanded:rotate-180`, `aria-selected`: "the same attribute that communicates the component's state to a screen reader also drives its visual styling". (Ch. 4 "Dynamic State Styling with Data and ARIA Attributes", Table 4.1.) *Here:* a candidate craft rule, and a way to make Floor A19's "states change when the user acts" partly checkable.
7. **Use the token's name, not a one-off value.** The plugin section argues that `backdrop-blur-[4px]` "hardcodes design tokens directly into the markup", while a named value updates everywhere when the token changes. (Ch. 4 "Authoring Custom Plugins", the "Note".) *Here:* supports fit-build's "Use the design values by their names in `tokens.css`". The JIT section's "pixel-perfect" `h-[720px] p-[37px]` prompt is the counter-example.
8. **Augmentation prompting.** Give the model a finished static structure and ask it to add only behavior and ARIA. (Ch. 4 "Contextual and Fill-in-the-Blank Prompting"; ch. 5 "Augmentation Prompting".) *Here:* this is exactly the Fitter's situation, since `mockup.html` is static. fit-build could name the move: "keep the Mockup's structure; add only what the Floors and Overlays require".
9. **Never build a class name by joining strings.** The scanner cannot see `bg-${type}-100`. Map each state to a whole class string instead. (Ch. 4 "Production Optimization and Dynamic Class Safety"; ch. 5 "The 'Do Not Concatenate' Rule".) *Here:* this matters only if the Fitter builds with Tailwind (for example a React + shadcn build, the reason `theme.css` exists). Make it a knowledge record.
10. **Preflight strips heading and list styles.** An unstyled `<h1>` looks like body text, so the builder must style every heading level. (Ch. 3 "Base Styles: Preflight".) *Here:* a knowledge record. It also explains why Tailwind-trained models sometimes pick heading levels for their looks (a risk for Floor Q7).
11. **`:has()` and container queries** give relational and container-aware styling without script, for example `has-[input:invalid]:border-red-500` and `@container/card`. (Ch. 4 "Harnessing Modern CSS".) *Here:* script-free tools that fit a page under hard rule 6 and Floor S5. The caution is in item 5 of section 5: `:invalid` fires on page load.
12. **When `@apply` is right.** It suits third-party HTML, CMS or Markdown content, and truly global components. It is wrong for one-off layouts or just to make the HTML look "cleaner". (Ch. 4 Table 4.2.) *Here:* reference volume, if a Tailwind path is ever added.
13. **Ask for the reasoning, not just the code**, to check understanding. (Ch. 1 "Iterative Dialog"; ch. 4 "Chain-of-Thought".) *Here:* the book's own example shows the limit. The model's explanation of why concatenated classes fail is wrong (item 9 of section 5), yet the book calls it correct. An explanation is "judged by the model", never "measured".
14. **Bad few-shot examples spread.** The few-shot example `<button role="switch" data-state="checked">` (no `aria-checked`) teaches the model to keep state out of the accessibility tree. (Ch. 4 "Few-Shot and Zero-Shot Prompting".) *Here:* any example code put into the Vision or a command prompt must itself pass the Floors. `mockup.html` is such an example.
15. **API keys.** Never hard-code a key; keep it in `.env` and list `.env` in `.gitignore`. Verify with `git status`. (Ch. 2 "Managing API Keys Safely".) *Here:* little relevance (the tool has no keys). The book never says to revoke a key that has already been committed.

## 4. Notable short quotes and numbers

1. "An AI with no context is like a programmer with no requirements." (Ch. 2, "A Quick Note on Context")
2. "Inside the <head>, include the script tag for the Tailwind CSS Play CDN." (Ch. 2, "The Verification Prompt")
3. "focus:outline-none removes the outline when an element is focused." (Ch. 3, "Pseudo-Class Variants for Hover, Focus, and More")
4. "the button has an accessible label (in our case, 'Learn More' is fine)." (Ch. 3, "Step 4: Polish – Hover and Focus States, Accessibility")
5. "The default shades (500-600 range for colors on contrasting backgrounds) often meet contrast guidelines for text" (Ch. 3, "Color Palette and Usage in Tailwind")
6. "Use the @import at the very top of your CSS for external fonts" (Ch. 3, "Typography Utilities and Font Styles")
7. "this hardcodes design tokens directly into the markup." (Ch. 4, "Authoring Custom Plugins")
8. "The same attribute that communicates the component's state to a screen reader also drives its visual styling." (Ch. 4, "Dynamic State Styling with Data and ARIA Attributes")
9. "While this works in development (where Tailwind might generate all possible classes for convenience)" (Ch. 4, "Production Optimization and Dynamic Class Safety"; the claim is wrong)
10. "often less than 10kB, even for large applications" (Ch. 4, "Production Optimization and Dynamic Class Safety", on Tailwind CSS bundles)
11. "This is the content of the modal. Focus is trapped inside" (Ch. 5, "Building an Accessible Modal"; no focus plugin is loaded)
12. "it will be our primary tool for the hands-on projects in the chapters that follow." (Ch. 5, "Introduction", about Alpine.js)

**Contrast numbers.** I computed these with the WCAG 2 formula. The Tailwind v3 hex values are from memory. I converted the v4 OKLCH values from memory too, and the results agreed with v3 to within 0.1. On white text: blue-500 **3.68:1**, green-500 **2.28:1**, green-600 **3.30:1**, red-500 **3.76:1**. All four fail 4.5:1, and the book uses all four for button or error text at 16 px.

## 5. Errors and risky advice

"From memory" means that I did not check a primary source; I had no web access.

**CDN and third-party loads (hard rule 7; Floors S2, S5; P12)**

1. **Ch. 2, "The Verification Prompt":** "include the script tag for the Tailwind CSS Play CDN". This is the first of many. Each of the following comes from a generated page that the book shows as correct:
   - Ch. 4, accordion, backdrop-blur demo, and Alpine dropdown: `<script src="https://cdn.tailwindcss.com">`, which is the **v3** Play CDN in a v4 book. The v4 equivalent is `@tailwindcss/browser@4` (from memory).
   - Ch. 4, Headless UI modal: `cdn.tailwindcss.com`, an **unpinned** `unpkg.com/@babel/standalone/babel.min.js`, and an import map to `esm.sh` for react@18.3.1, react-dom@18.3.1 and @headlessui/react@2.0.0. Babel compiles the code in the browser.
   - Ch. 4, Alpine dropdown: `alpinejs@3.14.8` from jsDelivr.
   - Ch. 5, all five Alpine samples: `cdn.jsdelivr.net/npm/@tailwindcss/browser@4` and `alpinejs@3.x.x` (a version range, not a pinned version). The form sample uses `cdn.tailwindcss.com/3.4.1` instead.
   - Remote images in samples: `placehold.co` (ch. 3), `images.unsplash.com` (ch. 4), and `picsum.photos` (ch. 2 exercise).
   - **Remote fonts:** ch. 3 recommends "a Google Fonts import".

   All of these conflict with hard rule 7 and fit-build's "Load nothing from another site". No sample uses Subresource Integrity, and no sample has a CSP.
2. **Alpine.js needs `'unsafe-eval'`.** The standard Alpine build evaluates expressions with the Function constructor; Alpine offers a separate CSP build for this reason (from memory, not checked). The book makes Alpine its main tool (ch. 5, Introduction). That conflicts with Floor S3 ("no `new Function`") and Floor S5 ("no `'unsafe-eval'`"), and with the "no script" rule for Mockups (hard rule 6).

**Focus and keyboard (Floors A7, A8, A17, A19; craft rule `focus-ring`)**

3. **Ch. 3, "Pseudo-Class Variants":** `focus:outline-none` is taught as a plain feature, with no warning and no replacement. The chapter uses `focus:` and never `focus-visible:`. In v4, `outline-none` means `outline-style: none`; the old forced-colors-safe behavior is now called `outline-hidden` (from memory of the v4 upgrade guide), so the advice is worse in v4.
4. **Ch. 3, "Step 4: Polish – Hover and Focus States, Accessibility":** the heading promises focus states, but no focus state is added.
5. **Box-shadow rings in place of outlines, over and over.**
   - Ch. 4, multi-turn: `.btn-primary:focus { @apply outline-none ring-2 ring-blue-400 ring-opacity-75; }`. That ring is 2.54:1 on white before the opacity is applied.
   - Ch. 5, tabs: `ring-white` on `bg-gray-200` measures 1.24:1, and the ring is invisible on the white active tab.
   - Ch. 5, CVA: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`. In this setup no `--color-ring` variable exists.

   A ring drawn with box-shadow disappears in forced-colors mode (reference 4.1, `focus-ring-survives-forced-colors`). Also, `ring-opacity-*` and `bg-opacity-*` were removed in v4 (from memory).
6. **Ch. 4, Alpine dropdown:** `role="menu"`, and every item has `tabindex="-1"` with no arrow-key handling. Once the menu is open, a keyboard user cannot reach any item. Escape does not return focus. An HTML comment sits inside the button's start tag (`:aria-expanded="isOpen" <!-- REFACTOR ... -->`), which is invalid HTML.
7. **Ch. 5, dropdown:** `role="menu"` again, on site links. The section's own requirement list names "navigating items with arrow keys", but the code has no arrow handling. The chevron lacks `aria-hidden`.
8. **Ch. 5, tabs:** `$focus` comes from a plugin the page never loads. There is no roving `tabindex`.
   **Ch. 5, modal:** `x-trap` without its plugin, so there is no focus trap. `role="dialog"` sits on the wrapper that also holds the backdrop. Focus is never moved or returned. `bg-opacity-50` gives a solid black backdrop under the v4 build the page loads.
   **Ch. 3, z-index modal:** a bare `div` with no role, no focus handling and no Escape key.
   Reference 4.3 prescribes native `<dialog>` with `showModal()` instead of all three.
9. **Ch. 4, few-shot example:** `<button role="switch" data-state="checked">`. A switch must expose `aria-checked` (WAI-ARIA 1.2, from memory). **Ch. 4, accordion:** the triggers are not inside heading elements, which the APG accordion pattern asks for (from memory).

**Wrong technical claims**

10. **Ch. 4, "Production Optimization..." and ch. 5, "Do Not Concatenate":** the claim that a concatenated class works "in development (where Tailwind might generate all possible classes...)". This has been false since the JIT engine (v2.1) and in v4: development also generates classes on demand. The book endorses the model's wrong explanation as one that "correctly identifies the root cause".
11. **Ch. 3, dark mode:** teaches `darkMode: 'class'` in `tailwind.config.js` (and MCQ 5 depends on it). In v4, `dark:` follows `prefers-color-scheme` by default, and the class strategy is set in CSS with `@custom-variant dark (&:where(.dark, .dark *));` (from memory). The book also contradicts itself: Figure 3.12's caption ("Defined by the Browser/OS") and the closing text ("toggling the system or browser theme") describe the media strategy, not the class strategy it teaches.
12. **Other v3 material taught as current in ch. 3 and 4:** `module.exports` theme config, `content: []`, `@tailwind base/components/utilities`, `@screen`, `plugins: [require(...)]`, `@layer utilities` for custom utilities (v4 uses `@utility`), the aspect-ratio plugin (`aspect-w-16`, obsolete since v3.0 added `aspect-*`), and `require('@tailwindcss/forms')` (v4 uses `@plugin`). Ch. 2's "Configuration Prompt" asks for a `tailwind.config.js` right after saying overrides go "not in a JS file". All from memory of the v4 upgrade guide, not checked.
13. **Ch. 3, "Tailwind's CSS Directives":** `@media (min-width: ${theme('screens.md')})`. `${...}` is JavaScript template syntax and is invalid in a CSS file. Swapping in `var(--breakpoint-md)`, which the book's "CSS variables" note invites, fails too: custom properties do not work in media-query conditions (reference 3.4).
14. **Ch. 4, plugin:** `backdrop-blur-*` is already a core utility, and core `backdrop-blur-md` is 12px, not the plugin's 4px (from memory). The comparison page loads the CDN and never loads the plugin, so it demonstrates core Tailwind, not the plugin.
15. **Ch. 4, Headless UI:** the prompt asks for `data-*` transition styling, and the output uses the older `enter`/`enterFrom` props, both times (ch. 4 and ch. 5). The few-shot uses the v1 API (`Menu.Item`, `ui-active:`), and MCQ 10 in ch. 5 calls `ui-*` variants "the recommended way". Headless UI v2 exposes data attributes (from memory). The CVA prompt asks for TypeScript and gets `.jsx`.
16. **Smaller errors:**
    - Ch. 4: container queries respond to the "immediate parent". In fact they respond to the nearest ancestor that is a query container (from memory).
    - Ch. 3: "Each class corresponds to a single CSS declaration". Not so: `text-xl` sets both size and line height.
    - Ch. 3: z-index needs `position`. Flex and grid items take z-index without it (from memory).
    - Ch. 3, Figure 3.9: "text-md" is not a class.
    - Ch. 2: `npm –v` is printed with an en dash, so the command fails.
    - Ch. 2: the Copilot "comment" in Step 5 is missing from the text.
    - Ch. 1: the perceptron was "conceived in the 1940s" (Rosenblatt's perceptron is from 1957/58), followed by "another 70 years" (from memory).
    - In this copy of the text, many code samples carry Arabic-Indic digits (`p-٤`, `<h٢>`) and guillemet quotes in JavaScript. This is probably a conversion artifact, but the code would not run as given.

**Content, forms, contrast and claims (Floors A1, A2, A3, A16, A20, Q11, S9 to S11; hard rule 8)**

17. **Contrast.**
    - White on blue-500 (3.68:1), green-500 (2.28:1) and green-600 (3.30:1) is used for 16 px button labels in ch. 3 and ch. 5.
    - Ch. 4's theming demo gives low-contrast buttons in every theme: 3.57, 1.96 and 1.70 to 1. In its "high-contrast" theme, a button has white text on a white fill (1:1).
    - Yet Figure 4.3's caption says that theme makes "the Interface Clearer for Users with Visual Impairments". That is an unverified claim of exactly the kind hard rule 8 forbids.
    - "Learn More" is "fine" (ch. 3), which conflicts with Q11 and A4.
18. **Alt text.**
    - `alt="Card image"`, `alt="Product Image"`, and `alt="1"`, `"2"`, `"3"` in the ch. 3 gallery.
    - Decorative images carry text: `alt="Decorative background element"` and `alt="Ocean Background"` (ch. 4). Decorative images take `alt=""` (A2, Q12).
19. **Forms.**
    - Ch. 4, `:has()` field: `required` plus `:invalid` turns the border red and shows the error on page load, before anyone types. Reference 4.2 asks for errors after leaving the field or on submit; CSS `:user-invalid` exists for this (from memory). The field's only boundary is `border-gray-300` on white, 1.47:1 (A6 asks 3:1).
    - Ch. 5, registration form: no `aria-invalid`, no `aria-describedby`, no `autocomplete`, no `maxlength`, no `method`/`action`; success is shown with `alert()`. The page loads the v3 CDN without `?plugins=forms`, although the prompt says the forms plugin "is installed".
20. **Layout.** The ch. 4 hero uses `h-[720px] ... overflow-hidden`: a fixed height with hidden overflow, which clips text at 200% zoom or with the text-spacing overrides (A13, A15).
21. **Motion.** Ch. 3–5 use hover lifts, `transition-shadow`, scale-in menus and modals, and a `transition-colors duration-300` body, never with `motion-reduce:` and never with a hover-capability guard. That conflicts with craft rules `less-motion` and `hover-with-a-pointer`. Animating `box-shadow` is also outside Floor P13's "only `transform` and `opacity`".
22. **"Accessible" as a claim.**
    - Every ch. 5 component heading says "Accessible", including the ones that fail by keyboard.
    - "fully accessible" is repeated about Headless UI (ch. 4, ch. 5, MCQ 7).
    - Ch. 1 offers AI that can "simulate QA personas to test for ... accessibility compliance". Hard rule 8 forbids this wording about output.

## 6. Conflicts with the repository

| Book | Repository |
|---|---|
| "include the script tag for the Tailwind CSS Play CDN" (ch. 2); CDN scripts in about 10 samples | Hard rule 7: "No CDN scripts, no remote fonts". Floor S2: "The page loads no script, stylesheet, or font from another site." fit-build: "Load nothing from another site: no font service, no script, no style sheet." |
| "via a Google Fonts import ... Use the @import at the very top of your CSS for external fonts" (ch. 3) | Floor P9: "loads web fonts as WOFF2 only, from its own origin". Hard rule 7. |
| Alpine.js as "our primary tool" (ch. 5); the standard build needs `'unsafe-eval'` (from memory) | Floor S5: the policy "has no `'unsafe-inline'` or `'unsafe-eval'` in `script-src`". Floor S3: no "`new Function`". |
| "focus:outline-none removes the outline when an element is focused" (ch. 3); `outline-none` plus a box-shadow ring (ch. 4, ch. 5) | Craft rule `focus-ring`: "Style `:focus-visible`, never plain `:focus`, with a solid outline ... Never remove an outline without a replacement." Floor A7. Reference 4.1: a box-shadow ring with `outline: none` "vanishes in forced-colors mode". |
| `role="menu"` dropdowns for site links (ch. 4, ch. 5) | Reference 4.4: "Site navigation is a `<nav>` with a list of links. Do not use `role="menu"`." |
| Overlay plus `div role="dialog"` with `x-trap` (ch. 5), or a bare `div` (ch. 3) | Reference 4.3: "Native `<dialog>` opened with `showModal()` ... moves focus in, and closes on Escape." |
| "'Learn More' is fine" (ch. 3) | Floor Q11: no link "reads ... 'learn more'". Floor A4. |
| `alt="Decorative background element"` (ch. 4) | Floors A2 and Q12: "purely decorative images carry `alt=""`". |
| Red border and error on page load via `:invalid` (ch. 4) | Reference 4.2: "Show an error after the visitor leaves the field or submits." |
| "The default shades (500-600 range ...) often meet contrast guidelines" (ch. 3) | Floor A1: 4.5:1, measured. Rule 13 and the honest receipt: measure, do not assume. (Computed: white on blue-500 3.68:1.) |
| Arbitrary pixel values for "pixel-perfect" design (ch. 4 JIT section) | fit-build: "Use the design values by their names in `tokens.css`." |
| High-contrast theme captioned as helping "Users with Visual Impairments" (ch. 4); "Accessible ..." section titles (ch. 5) | Hard rule 8 and reference 0.3: never claim "accessible" about output; state what was checked. |
| Hover lifts and transitions without `motion-reduce` (ch. 3–5) | Craft rules `less-motion` and `hover-with-a-pointer`; Floor P13. |

## 7. Candidate rules and guidelines for the repository

Grades follow the brief: A means a published standard states it; B, broad practitioner or standards-body guidance; C, one practitioner; D, folklore. "Has it?" comes from my Grep searches of the repository.

1. **Write the page's CSS by hand in one `<style>` element. Use no CSS framework and no build step, and never add Tailwind's Play CDN or browser build.**
   - *Where:* fit-build.md, Rules.
   - *Book:* ch. 2 "The Verification Prompt"; ch. 4 and ch. 5 samples.
   - *Grade:* B, as the consequence of Floor S2 and hard rule 7.
   - *Has it?* Partly. S2 and "Load nothing from another site" forbid the CDN, but nothing tells a Tailwind-trained model that it may not reach for a framework.
2. **Behavior without a library: use native elements first, then a short inline script carried with a SHA-256 hash. Never use Alpine.js, React, or any framework that needs `'unsafe-eval'` or a CDN.**
   - *Where:* fit-build.md, plus a knowledge-base record on Alpine and CSP.
   - *Book:* ch. 5 Part I.
   - *Grade:* A for the CSP mechanics (CSP3), B for the advice.
   - *Has it?* S3 and S5 forbid the effects. No text names the trap.
3. **Each switched-on Overlay follows a named pattern.** "Are you sure?" uses a native `<dialog>` with `showModal()`. A notice uses a `role="status"` region that exists before its text changes. A tooltip opens on hover and focus, can be dismissed, and can be hovered.
   - *Where:* the Overlay text that `vision.ts` writes (it says today "follow the established pattern for each and say which you used").
   - *Book:* ch. 3 z-index modal; ch. 5 "Building an Accessible Modal" (counter-examples).
   - *Grade:* A for WCAG 4.1.3 and 1.4.13; B for the `<dialog>` advice.
   - *Has it?* Reference 4.3 has it; the Vision does not hand it to the builder.
4. **Site navigation that collapses on a phone uses a `<button>` with `aria-expanded` and `aria-controls` toggling a list of links. Never `role="menu"`, and never items set to `tabindex="-1"`.**
   - *Where:* fit-build.md, or the Vision's Menu Decision text.
   - *Book:* ch. 4 and ch. 5 dropdowns; ch. 3 navigation prompt.
   - *Grade:* B (APG disclosure navigation example; from memory).
   - *Has it?* Reference 4.4 forbids `role="menu"`. The Vision does not.
5. **Drive a visible state from the same ARIA or native attribute that announces it** (`[aria-expanded="true"]`, `[aria-current="page"]`, `[aria-invalid="true"]`, `:checked`), never from a separate class.
   - *Where:* a new craft rule, or fit-build.
   - *Book:* ch. 4 "Dynamic State Styling", Table 4.1.
   - *Grade:* C.
   - *Has it?* No. Floor A19's person-check mentions `aria-expanded` flipping, but no rule ties the look to the attribute.
6. **Show a field error only after interaction:** `:user-invalid` or a submit handler, never bare `:invalid` on a `required` field. Tie the message to the field with `aria-describedby` and set `aria-invalid`.
   - *Where:* reference 4.2, plus a Floor A3 or A16 note.
   - *Book:* ch. 4 "Harnessing Modern CSS" (counter-example); ch. 5 form.
   - *Grade:* A for `:user-invalid` (CSS Selectors 4) and the ARIA attributes; B for the timing.
   - *Has it?* Reference 4.2 has the timing. A search found no `:user-invalid` anywhere outside `node_modules`.
7. **No fixed `height` together with `overflow: hidden` on any box that holds text.** Let height follow content.
   - *Where:* fit-build or a craft rule, plus a Floor A13/A15 note.
   - *Book:* ch. 4 JIT hero.
   - *Grade:* A for the outcome (WCAG 1.4.4, 1.4.12); B for the cause.
   - *Has it?* The outcomes are Floors A13 and A15; the cause is not named.
8. **Every `var(--name)` in the built page names a token that exists in `tokens.css`.** A wrong name fails silently, like a mistyped Tailwind class.
   - *Where:* a Fit check measure (the program), or fit-build text.
   - *Book:* ch. 3 "Removing Unused CSS" (the analogue).
   - *Grade:* B (CSS Variables spec behavior, from memory: an invalid `var()` makes the declaration invalid at computed-value time).
   - *Has it?* A quick search found no such check; I did not read the checker in full.
9. **Never use the outline-removing utilities or a box-shadow-only focus ring.** If an outline is restyled, it stays an outline.
   - *Where:* craft rule `focus-ring` (add the forced-colors reason) and the fit-repair prompt.
   - *Book:* ch. 3, ch. 4, ch. 5 (counter-examples).
   - *Grade:* A (WCAG 2.4.7; forced-colors behavior).
   - *Has it?* Yes in substance (craft rule, A7, reference 4.1). Adding the words "box-shadow ring" to the craft rule's instruction would catch the book's exact pattern.
10. **Example code in a prompt must itself pass the Floors.** The model copies examples, faults included.
    - *Where:* a reference-volume note on `mockup.html` and on any example in command prompts.
    - *Book:* ch. 4 few-shot switch.
    - *Grade:* C.
    - *Has it?* Implicit: the Mockup is generated and tested, but the principle is not written down.
11. **Do not call a behavior done unless the code that provides it is on the page.** No plugin directive (`x-trap`, `$focus`) without the plugin, and no "focus is trapped" text without the trap.
    - *Where:* fit-build.md Rules ("Say what you built" already exists); judged.txt guidance.
    - *Book:* ch. 5 modal and tabs.
    - *Grade:* C.
    - *Has it?* The honest receipt covers measurement. The builder's own claims inside the page are not addressed.
12. **A palette's step number says nothing about contrast.** White on Tailwind blue-500, green-500, green-600 and red-500 fails 4.5:1.
    - *Where:* knowledge-base record (color).
    - *Book:* ch. 3 "Color Palette and Usage".
    - *Grade:* A (WCAG 2 formula, computed here).
    - *Has it?* The Studio measures contrast for its own tokens. No record about framework palettes exists.
13. **Tailwind v4 versus v3: a short table of renamed and removed features** (`outline-none`/`outline-hidden`, `bg-opacity-*`, `@screen`, `@layer utilities` → `@utility`, `darkMode: 'class'` → `@custom-variant`, config → `@theme`, plugins → `@plugin`). Use it if a Tailwind or shadcn build path is ever added. `theme.css` already targets shadcn names but gives no `@theme inline` bridge.
    - *Where:* knowledge-base record.
    - *Book:* ch. 2–5 throughout.
    - *Grade:* B (vendor docs), but **every row is from memory and must be checked** against tailwindcss.com before use.
    - *Has it?* No.

## 8. Prompting practice for the Fitter

**What the book advises.**
- Supply context: the code, the symptom, the goal, versions and the output format (ch. 1, 2).
- State constraints as a list (ch. 4, 5).
- Give a few-shot example to set a pattern (ch. 4).
- Assign a persona ("Design Systems Architect", "senior front-end developer specializing in accessibility") (ch. 4, 5).
- Augment a static structure instead of asking for everything at once (ch. 4, 5).
- Refine over several turns (ch. 3, 4).
- Ask for the reasoning (ch. 4).
- Correct by handing over broken code and asking why it fails (ch. 4, 5).
- Always review the output, using IntelliSense, the documentation, or a code review (ch. 2, 3).

**What fit-build.md and fit-repair.md already do better.**
- The Vision is one exhaustive constraint list, with ids, sources and person-checks. That is the book's constraint-based prompting taken further.
- A program checks the result instead of a person's eye.
- Repair is limited to three rounds, with "make the smallest change ... Change nothing else". The book's refactors rewrite freely and never stop.
- Measured, judged and unchecked results are kept apart. The book does none of this, and its samples show why it matters: three times a prompt asked for something, the output claimed or skipped it, and the commentary did not notice (focus plugin, data-* transitions, TypeScript).
- Persona prompting has only folklore-level evidence (grade D here). Its two "accessibility expert" outputs still drop `type` on the trigger button and use box-shadow focus rings. Do not add personas.

**Concrete gaps.**
1. **No statement of how to write CSS.** fit-build says to use token names and load nothing remote, but not "plain CSS in one `<style>` element, no framework". Models trained on material like this book reach for the Tailwind CDN first (rule 1 in section 7).
2. **No statement on script.** The page may carry a hashed inline script (Floor S5), but fit-build never says to prefer native elements, to avoid libraries, or that Alpine-style frameworks break S3 and S5 (rule 2).
3. **Overlays and the collapsing menu are left to "the established pattern".** This is exactly where the book's patterns (div modal, `role="menu"`, `tabindex="-1"` items) would enter. Name the patterns (rules 3 and 4).
4. **No state matrix for each control.** The book's samples omit focus whenever the prompt omits it. fit-build could ask, for every interactive element, for the default, hover (inside the pointer query), `:focus-visible`, active and disabled states, plus the "Loading" row of reference 4.1. Craft rules cover focus and hover but not the matrix.
5. **No augmentation instruction.** Saying "keep `mockup.html`'s structure and headings; add only what the Floors and Overlays need" would name the book's most effective strategy and protect the heading order (Q7) and the visual order (A17).
6. **No self-check before measuring.** The book's best review habit is to read each class (or rule) and say what it does. fit-build could ask the model to list, before step 4, each Floor id it believes the page meets, with the line that meets it. Any unsupported line then goes into `judged.txt` or is fixed. The program still decides; this only cuts the number of repair rounds. It must not be presented as measurement.
7. **fit-repair's corrective prompting matches the book's best technique** (quoted failing lines plus the requirement). The book's own example (item 10 in section 5) shows that a model's explanation of why something failed can be wrong while its fix is right. fit-repair rightly asks for no explanation and measures again. Keep it that way, and never write a model's explanation into the receipt as a cause.
