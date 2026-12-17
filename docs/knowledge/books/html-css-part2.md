# Prompting HTML and CSS for Frontend Development — notes, part 2

- **Author:** Adedeji
- **Year:** 2026
- **Part covered:** source lines 5258 to 11495 (chapters 6 to 13 and the index)
- Ingested 2026-12-08 from the owner's copy; notes, not a copy of the text.

How to read these notes: each heading follows the book's own heading. "Lines" gives the line range in the plain-text source. Quotations are marked with quotation marks; everything else is paraphrase. Where the book makes a claim about accessibility or standards, these notes report the claim as the book's, not as a verified fact.

---

## Chapter 6: Styling with Prompt-Based CSS (lines 5258–6303)

### Introduction (lines 5263–5269)
- Links back to chapter 5 (content-specific HTML). Plan: CSS fundamentals (cascade, inheritance, specificity), then Flexbox and Grid, prompts that produce CSS, utility-first frameworks (Tailwind), and responsive design (mobile-first, media queries).
- Core advice: put constraints, naming conventions, tokens, and acceptance criteria into the prompt, so generated CSS stays maintainable and matches a design system; keep semantic HTML.
- Stated outcomes: selectors, properties, box model; Flexbox and Grid by prompt; Tailwind; media queries with AI; balance readability, maintainability, performance.

### Structure (lines 5271–5285)
- Lists five sections: Styling Basics; Box Model; Flexbox and Grid with prompts; Tailwind; Responsive design and media queries.

### Styling Basics (lines 5287–5290)
- CSS controls appearance and layout of HTML elements. Fundamentals (selector syntax, properties, values, cascade) underlie every framework and every AI approach. Ends with prompting ChatGPT for CSS.

### CSS Selectors and Properties (lines 5291–5304)
- Selectors target elements; properties define how they look. Lists HTML element kinds: structural (header, nav, main), content (p, img, a), interactive (details, summary), headings, lists, tables, forms, media, semantic inline (time, mark, cite), and generic (div, span) for layout.
- Selectors can use type, class, ID, attribute, or combinators (symbols that combine selectors by relationship).
- Example rule `p { color: navy; font-size: 16px; }` explains selector, property, value. Common property groups: text, box, background, border.

### Cascading and Specificity (lines 5305–5442)
- The cascade picks which rule wins when several target one element.
- **Origin rule:** three sources — browser defaults, user CSS (the visitor's, for example through an extension), author CSS (the site's). The book says author overrides user, which overrides browser defaults; example shows a paragraph ending red. (Note: the book does not mention `!important` user styles, which reverse this order.)
- **Specificity rule:** inline style > ID > class > element. Example with one paragraph carrying all four; inline red wins.
- **Order rule:** equal specificity means the later rule wins.
- Weights given: inline 1000, ID 100, class 10, element 1. Example `#header` (100) beats `.header` (10) beats `div` (1). (The source example omits opening braces on two rules.)
- **Prompt pattern (stylesheet spec):** a prompt asking for one stylesheet that: colors h1–h6 via a custom property `--heading-color` with a dark-mode override meeting WCAG AA contrast; justifies paragraphs with `hyphens: auto` (plus `-webkit-hyphens`) and `overflow-wrap: break-word`; keeps links underlined, thickening underline and offset on `:hover` and `:focus-visible` while keeping default focus outlines; adds a smooth transition on link decoration but turns it off under `prefers-reduced-motion: reduce`; uses low-specificity selectors or `:where()` (zero specificity); avoids utility classes, resets, and `!important`; optionally styles `:visited` and `:active`; returns only CSS in one fenced block.
- The book claims the output balances usability, readability and low-specificity maintainability.

### Understanding the Box Model (lines 5443–5448)
- Every element renders as a rectangle with four layers: content, padding, border, margin. Understanding it makes layout predictable across devices and explains misalignment.

### Structure of the Box Model (lines 5449–5595)
- **Content:** sized by width and height (example 200×100px).
- **Padding:** space between content and border; per-side properties and shorthand with 2, 3, and 4 values (top/bottom–left/right; top–left/right–bottom; top–right–bottom–left).
- **Border:** line around padding; solid, dashed, dotted; `border-radius` rounds corners; borders add to size unless box sizing changes. Per-side borders and `border-width`/`border-style`/`border-color` shorthands with 2–4 values.
- **Margin:** space outside the border separating elements; same per-side and shorthand forms.
- Figure 6.1 (from MDN) shows the layers as concentric boxes; every pixel of margin, padding or border affects position and space.

### Box Sizing (lines 5596–5613)
- By default width and height cover content only, so padding and border add size. `box-sizing: border-box` folds padding and border into the declared width and height; margins stay outside.
- Prompt: a full HTML file with inline CSS showing three stacked labeled boxes, each with distinct margin, padding, border and background, with global `border-box`.
- Advice: return to the box model to find the root cause of layout bugs, even with AI. Note: master the box model first; Flexbox, Grid and responsive design follow.

### Creating Layouts with Flexbox and Grid Using Prompts (lines 5614–5617)
- Older layout methods (floats, tables, inline-block) were hard to maintain. Flexbox suits one-dimensional rows or columns; Grid suits two-dimensional layouts (dashboards, landing pages, app shells). Combine both; AI can produce the boilerplate.

### Understanding Flexbox Essentials (lines 5618–5621)
- Flexbox: flexible, responsive one-dimensional layout.

### Container Properties (Flexbox) (lines 5622–5635)
- `display: flex` turns it on; `justify-content` aligns along the row (book says "horizontally": center, space-between, space-around); `align-items` aligns across (book says "vertically": center, flex-start, flex-end). (The book's horizontal/vertical wording holds only for the default row direction.)

### Item Properties (Flexbox) (lines 5636–5659)
- `flex-grow`, `flex-shrink`, `flex-basis` (initial size), `align-self` (override container alignment), `order`.
- Prompt: responsive CSS for a horizontal Flexbox nav bar with evenly spaced items that fill the container width and stay aligned at all sizes; then ask for matching HTML.

### Understanding Grid Essentials (lines 5660–5663)
- Grid: two-dimensional control of rows and columns; suits page templates and dashboards.

### Container Properties (Grid) (lines 5664–5679)
- `display: grid`, `grid-template-columns`, `grid-template-rows`; also `grid-gap` (the book's name; modern name `gap`), `grid-template-areas`, `justify-items`/`align-items`.

### Item Properties (Grid) (lines 5680–5704)
- `grid-column`, `grid-row` (spans), `grid-area`, `justify-self`/`align-self`.
- Prompt: semantic HTML plus external CSS for a responsive three-column Grid layout with header, main, aside, footer, named grid areas, gaps, and adaptation to small screens. Figure 6.2 shows a result using semantic elements, named areas and a media query that collapses the layout.

### Combining Flexbox and Grid (lines 5705–5754)
- Common practice: Grid for page structure, Flexbox inside sections. Example: two-column grid (`1fr 3fr`), header spanning `1 / -1` and laid out with flex `space-between`, main as a flex column.
- Tip: write a prompt that combines both for a fictional marketing page with external styles and semantic HTML.
- Bridge: writing custom CSS for every project is slow; utility-first frameworks help.

### Accelerating Development with Tailwind CSS (lines 5755–5758)
- Large custom stylesheets are slow to maintain in enterprise work. Tailwind applies predefined utility classes in HTML; fits AI generation because prompts can return markup that already carries responsive, spacing, type and layout classes.

### Principles of Utility-First CSS (lines 5759–5770)
- Small single-purpose classes stacked in HTML; no BEM or custom naming; less CSS bloat; styles visible in markup. Example button with `bg-blue-500 text-white px-4 py-2 rounded` instead of a `.btn` rule.

### AI-Driven Tailwind Prompts (lines 5771–5852)
- Utility classes are predictable and composable, so prompts produce working components with few follow-ups.
- Prompt: responsive Tailwind nav bar, logo left, links right; links stack on small screens and go horizontal from medium; name the utilities (`flex`, `justify-between`, `items-center`, `flex-col`, `md:flex-row`); add background, text styling and link hover effects. Figure 6.3.
- Table 6.1, traditional vs Tailwind: manual class names vs predefined utilities; separate CSS files vs composing in markup; longer CSS vs shorter HTML with utilities; separated structure and style vs styles beside content.

### Responsive Design and Media Queries Powered by AI (lines 5853–5856)
- Responsive layout is a requirement across desktops, tablets, phones. Media queries apply styles by width, height or orientation; manual upkeep is repetitive. AI generates the conditional CSS; Tailwind's prefixes (`sm:`, `md:`, `lg:`, `xl:`) avoid raw media queries.

### Understanding the Basics of Media Queries (lines 5857–5886)
- Example: at `max-width: 768px` the nav becomes a column.
- Prompt template (CSS-only, mobile-first grid): only a CSS snippet, no HTML, no resets; `.grid` container; 1 column under 640px, 2 columns 640–1023px, 3 columns at 1024px and up; `repeat()` with `gap: 1rem`; brief comments per breakpoint; no JavaScript; states the assumed markup.

### Integrating Tailwind Responsiveness (lines 5887–6033)
- Responsive prefixes attach classes that activate at breakpoints. The book's example `grid-cols-3 md:grid-cols-2 sm:grid-cols-1` is described as large=3, medium=2, small=1. (Caution: Tailwind prefixes are min-width, so this markup actually gives 1 column from `sm` upward; the mobile-first order would be `grid-cols-1 sm:... md:...`. The book's own later prompt uses the correct order.)
- Exercise: build one marketing page twice and compare clarity, length, maintainability.
- **Prompt A (traditional, two files, no JS):** `index-traditional.html` and `styles.css`. Sections header, hero, services, footer. Header: "Brand" left, nav right with four links, `<nav aria-label="Primary">`. Hero: two columns, headline, paragraph, "Get Started" button, decorative rounded patterned rectangle with `role="img"` and an aria-label. Services: title and three cards. Footer: copyright and nav with Privacy and Terms. CSS: centered `.container` at `min(1100px, 92vw)`; global border-box; system UI font stack; light gray background; color tokens as custom properties (`--surface`, `--section`, `--ink`, `--muted`, `--accent`, `--accent-ink`, `--ring`); white header and footer with light borders; rounded buttons with hover ring; hero grid `1.2fr 1fr`, 32px gap; art box with gradient overlay plus repeating-linear-gradient pattern, 12px radius; services three equal columns, 18px gap, cards with border, radius and soft shadow. Breakpoints: 900px hero single column; 700px header stacks and services two columns; 480px services one column and footer stacks. Semantics: header, main/sections, footer, labelled nav; link hover with clear contrast. Output: exactly two code blocks, no commentary.
- **Prompt B (Tailwind, one file):** same content; container `w-[min(1100px,92vw)] mx-auto`; slate colors; primary button `bg-blue-600` with `hover:ring-4`; hero `grid grid-cols-1 lg:grid-cols-[1.2fr,1fr] gap-8 items-center py-14`; art box gradient plus arbitrary background-image utility; services `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` with card utilities; footer `flex flex-col sm:flex-row`; aria-labels on both navs and the art box; loads Tailwind from its CDN script tag in `<head>`; one code block, no commentary. (Note for this repository: hard rule 7 forbids CDN scripts in our own output.)
- Check: open both files and resize to 900, 700 and 480px; watch header stack, hero go to one column, services go 3→2→1.

### Conclusion (lines 6034–6037)
- AI turns clear prompts into code and frees time for design decisions. Next steps suggested: generate CSS for your own design system, use AI to audit and tighten stylesheets. Next chapter: advanced CSS.

### Points to Remember (lines 6038–6061)
- Selectors/properties/values; cascade and specificity decide precedence. Box model and `border-box`. Flexbox 1-D, Grid 2-D. Tailwind applies classes in HTML. Media queries or Tailwind prefixes for responsiveness. Review AI output for readability, maintainability, performance. Combine traditional CSS, layout systems and utility frameworks. Keep semantic HTML and accessibility practices. Balance fast AI prototyping with long-term upkeep.

### Multiple Choice Questions and Answers (lines 6062–6265)
- 15 questions: box model definition; `border-box`; highest specificity (inline); `justify-content`; `repeat(3, 1fr)` = three equal columns; media queries; Grid 2-D vs Flexbox 1-D; `p-4` = 1rem padding; `md:grid-cols-2` = two columns from medium up; `display` changes block/inline; Tailwind is utility-first; `flex-grow: 1` shares space equally; AI's benefit is automating repetitive work (not error-free output, not replacing fundamentals); `@media (max-width: 600px)`; readability aids maintenance. Answer key at 6232–6263.

### Key Terms (lines 6266–6303)
- Defines CSS, selector, property, value, cascade, specificity, box model, Flexbox, Grid, utility-first CSS, Tailwind, media query, responsive design, box-sizing, AI-assisted styling.

---

## Chapter 7: Advanced CSS Techniques with AI Assistance (lines 6304–7077)

### Introduction (lines 6320–6325)
- Moves from static styling to interactive and visual polish: transitions, animations, gradients, shadows, filters. Not exhaustive. Each section shows how to prompt, validate, and apply generated CSS. Tools named: ChatGPT, GitHub Copilot.

### Structure (lines 6326–6341)
- Five sections: transitions and hover; keyframes; shadows; gradients; filters.

### Prompting Transitions and Hover Effects (lines 6342–6345)
- Transitions communicate interactivity and confirm state changes. AI can generate reusable transition patterns for buttons, cards and nav links; aim for semantic, performant CSS.

### Defining Transition Properties with Prompts (lines 6346–6369)
- A good prompt is "a tiny spec": duration, timing function (linear, ease-in, ease-out), delay, and the exact properties to animate (color, background-color, transform, opacity). Name them up front to avoid trial and error.
- Example prompt "hover transition, primary button, 200ms" yields transitions on background-color and transform with a darker color and `scale(1.06)` on hover.
- Duration guidance: 120–180ms micro-interactions (icons, toggles); 180–240ms buttons and links; 240–320ms cards and overlays.

### Hover States for Buttons and Links (lines 6370–6406)
- Hover state = visual change under the pointer that signals clickability.
- Prompt template: a full HTML page with light background; a basic link (color change and smooth underline on hover/focus, 0.1s); an animated-underline link sliding in left to right; a basic button that darkens and lifts `translateY(-2px)`; a gradient button that reverses direction; smooth transitions; **focus states that give keyboard users the same feedback as hover**; headings for Links and Buttons. Figure 7.1.
- Book claims hover effects aid discoverability and engagement, and help accessibility when contrast is clear.

### AI-Generated Micro-Interactions (lines 6407–6420)
- Micro-interactions: small responses to hover, click, typing. Example idea: an "Add to Cart" button that lifts, glows and slides in a cart icon.
- Prompt: self-contained HTML with internal CSS; centered blue button; on hover/focus darkens, lifts `translateY(-3px)`, gains soft shadow, reveals a hidden cart icon that slides and fades in with 0.2–0.3s ease. Advice: paste into an AI tool, save as .html, open in a browser to test.

### Generating Animations with Keyframes (lines 6421–6438)
- Transitions interpolate between two states; keyframes define many stages (bounce, pulse, sliding panels, sequenced storytelling). Typical animated properties: position, opacity, transforms, colors. Uses: spinners, card flips, feedback that work is happening. AI lets you describe motion in plain words ("pulse button on hover") instead of guessing percentages and easing.

### Structuring Keyframes with AI (lines 6439–6484)
- `@keyframes name { 0% {...} 100% {...} }`; intermediate percentages for complex sequences. Apply with shorthand `animation: fadeIn 1s ease-in-out forwards` (name, duration, timing, fill mode `forwards` keeps the end state). (The source prints `@keyframesfadeIn` without a space — an extraction artifact.)
- Prompt: bounce an image three times vertically, each bounce smaller; sample output at 0/20/40/60/80/100% with -50px then -25px (note the sample gives only two bounces). Use AI output as a starting point, then refine.

### Applying Infinite and Finite Animations (lines 6485–6538)
- Controls: `animation-iteration-count`, `animation-fill-mode`. Finite: run once or N times (modal fade-in with `forwards`); good for page-load intros, accordion/modal/tooltip reveals, micro-interactions that must not loop.
- Infinite: spinners, pulsing indicators, background patterns; example `spin 1s linear infinite` with 0→360deg, each part explained.
- Pitfalls: overuse distracts and costs performance on weak devices; offer reduced-motion alternatives through `prefers-reduced-motion`.
- Prompts: "loader spins indefinitely at 1s per rotation"; "card flips 180 degrees once and stays flipped".

### Integrating Animations with User Events (lines 6539–6642)
- Trigger via pseudo-classes: `.button:hover { animation: pulse ... }`; apply the same to `:focus` and `:active` so keyboard users get equal feedback. Layer animations with a comma list (pulse infinite plus fadeIn forwards).
- Large prompt template (animation gallery): single self-contained HTML file, no external assets or JS frameworks; dark theme with light fallback via `prefers-color-scheme`; CSS variables; rounded cards in responsive grid; sticky header with "Reduce motion" toggle built with the CSS checkbox hack — when checked or when `prefers-reduced-motion: reduce` applies, all animations stop; each card has title, description, badge, lifts on hover. Animations listed: fade-in/up/down; slide-left/right; zoom-in/out, rotate-in; spinner ring, indeterminate bar; pulse, bounce, wobble, heartbeat; 3D flip chip; shimmer skeleton; typing text with caret; morphing gradient blob; ripple CTA; swing; clip-path reveal; conic-gradient progress ring with data-label; sliding underline link; status pill with pulsing dot; staggered `.delay-N` entrances; sliding sheen. Others: system-ui fonts, dummy header buttons, staggered card entrance, no JS for animation; output the full file.

### Understanding Shadows and Depth Effect (lines 6643–6646)
- Shadows set hierarchy, simulate depth, separate interactive from static parts; AI can keep shadow values consistent across a design system.

### Box-Shadow for Structural Depth (lines 6647–6682)
- Values: offset x, offset y, blur, spread, color/opacity. Card example `0 2px 4px rgba(0,0,0,0.1)` gives gentle lift.
- Hierarchy ladder: light `0 1px 2px` at 0.05 for flat lists; medium `0 4px 8px` at 0.2 for feature highlights; dark `0 8px 16px` at 0.5 for dramatic emphasis.
- Prompt: minimal self-contained card with white background, padding, rounded corners, that exact shadow, heading and placeholder text; output only the HTML file with inline `<style>`. Then experiment with blur, spread, opacity.

### Text-Shadow for Highlighted Typography (lines 6683–6722)
- Syntax: offset-x, offset-y, blur, color (no spread). Example `0 2px 4px rgba(0,0,0,0.5)` explained part by part; gives a soft lift and more contrast against the background.
- Prompt: minimal page with a shadowed heading that also shows and explains the syntax; self-contained. Use text shadows sparingly so they draw attention without hurting readability.

### AI-Generated Shadow Presets (lines 6723–6748)
- Instead of hand-tuning numbers, describe a style (soft neumorphic, bold material, floating card) and ask for presets.
- Prompt: three presets — light (lists), medium (feature cards), heavy (modals), opacity under 0.3. Sample: `0 1px 2px` .08; `0 4px 8px` .18; `0 8px 20px` .25 (source text lost the spaces). Treat presets as reusable design tokens across .card, .button, .modal.

### Using Gradients for Backgrounds and Borders (lines 6749–6813)
- Gradients add smooth color transitions to backgrounds, borders, text; AI speeds up angle and stop variations from descriptions like "a subtle diagonal blue-to-purple gradient for a hero section". Section promises linear, radial, overlays and masks, but only the palette prompt follows.
- Prompt template (gradient palette, 7–9 gradients): requirements — color harmony (analogous, complementary, triadic); originality; enough contrast between gradients; versatility (backgrounds, buttons, overlays, text); CSS-ready (hex, RGB or HSL). Style — modern, bold/vibrant plus subtle/pastel. Output — visual preview, CSS codes, short rationale. Evaluation criteria — appeal, harmony, uniqueness, adaptability, CSS syntax accuracy. Figure 7.2 shows nine gradients.
- Lesson: asking for a rationale alongside code helps you understand the choices.

### CSS Filters and Visual Effects (lines 6814–6817)
- Filters (blur, brightness, contrast, saturation) imitate image editing in the browser without extra assets; AI can turn "frosted glass" style requests into filter chains. Test performance across browsers.

### Common Filter Functions (lines 6818–6825)
- `blur()`, `brightness()`, `contrast()`, `grayscale()`, `saturate()`, `hue-rotate()`; uses: readability, toning down images, mood.
- Prompt: one-file demo of one image with each filter applied side by side and labeled.

### Frosted Glass and Backdrop Effects (lines 6826–6833)
- `backdrop-filter` with blur plus brightness or opacity blurs what lies behind a translucent panel; used in dashboards, modals, nav bars.
- Prompt: frosted-glass card over a colorful background image, with transparency and subtle shadow, keeping card text clear and readable.

### AI-Generated Filter Chains (lines 6834–6843)
- Natural-language requests ("make this button glow softly") become filter chains; presets to refine for looks and performance.
- Prompt: simulate the workflow for "dreamy and soft" background — produce the chain (blur, brightness, saturate), a small demo, and an explanation of each filter's contribution.

### Conclusion (lines 6844–6849)
- AI handles syntax and boilerplate; you keep creative intent. Next: UI components.

### Points to Remember (lines 6850–6871)
- Transitions guide interaction; AI generates patterns; micro-interactions; keyframes allow many stages vs two for transitions; finite vs infinite; box-shadow and text-shadow; gradients for richness and brand; filters; AI presets and chains.

### Multiple Choice Questions and Answers (lines 6872–7045)
- 12 questions: `transition` for hover; ChatGPT; 180–240ms for buttons; `@keyframes`; `animation-iteration-count: infinite`; box-shadow for cards; text-shadow; gradients = smooth color transitions; radial spreads from center; `filter`; `blur()` with backdrop-filter; AI presets as tokens. Answers at 7018–7044.

### Key Terms (lines 7046–7077)
- Transitions, hover effects, micro-interactions, keyframes, finite and infinite animations, box-shadow, text-shadow, gradients, CSS filters, backdrop-filter, AI-generated presets.

---

## Chapter 8: Building UI Components (lines 7078–7862)

### Introduction (lines 7094–7101)
- UI = the part of a site users touch; built from HTML (structure), CSS (style), JavaScript (behavior). Goal: modular components that are reusable, maintainable, consistent.
- Covers nav bars, footers, buttons, cards, forms, modals, accordions, collapsible sections; prompting for stable class names, theming hooks, testing seams; prompt variations to make stylistic versions (A/B tests, brand themes) while keeping the same API surface.

### Structure (lines 7102–7117)
- Five sections: designing with components; nav bars and footers; buttons, cards, forms; modals, accordions, collapsibles; reusable patterns with prompts.

### Designing with UI Components (lines 7118–7121)
- Components bundle structure, styling, state, behavior; expose few inputs and events, hide internals. Good systems enforce class naming, design tokens and ARIA attributes. In AI workflows, prompts act as specifications that regenerate the same structure, reducing "manual drift". Data flow is out of scope.

### Understanding UI Components Anatomy (lines 7122–7125)
- Two dimensions: **structure** (markup plus CSS hooks, e.g. `<button class="btn-primary">`) and **behavior** (response to input: focus highlight, submit, toggling `<details>`).
- Traits: self-contained; configurable (e.g. `<select>` single vs `multiple`); composable (cards in a grid, form in a modal). Data handling (props in, events out, state) is acknowledged but left to frameworks such as React and Vue.

### Categorizing UI Components (lines 7126–7305)
- Four categories: **navigation** (breadcrumbs, tabs, sidebars, accordions, hamburger menus); **input** (buttons, fields, dropdowns, checkboxes, radios); **feedback** (progress bars, loaders, toasts, modals); **display** (cards, charts, icons, feeds). Pages layer them in a hierarchy; feedback appears in context (loader during search, toast after save).
- **Prompt template (page decomposition spec):** break a marketing landing page (hero, features grid, testimonials, CTA, footer) into components; for each give purpose, props/attributes, events, variants, DOM outline, ARIA roles/attributes, design tokens, and BEM or utility class names; make it usable directly in a design system.
- Worked Hero example:
  - Purpose: introduce the value proposition and drive a primary action.
  - Props (defined as values passed in to customize a component): title (required), subtitle, primary CTA label and href (required), secondary CTA label and href, media src, media alt (required when media present), tone enum, align enum, background token.
  - Events (defined as actions the component responds to): primary click, secondary click, in-view (the book lists analytics here; this repository forbids analytics).
  - Variants (defined as alternative versions): layouts text-only / text-left-media-right / text-center-media-below; emphasis default / high-contrast / minimal.
  - DOM outline: `section.hero` with `aria-labelledby` pointing at the h1, content block with subtitle and two link-buttons, `figure` with image alt and a visually hidden figcaption.
  - ARIA notes: section labelled by its heading; one h1 per page, demote to h2 if not the main heading; alt required, sr-only figcaption for extra context; links styled as buttons need clear labels and visible `:focus-visible`.
  - Design tokens (defined as reusable named values for design decisions): color, typography (hero size via clamp), spacing, radius/shadow names.
  - BEM (Block-Element-Modifier) naming: block `hero`, elements `hero__*`, modifiers `hero--*`.

### Creating Navigation Bars and Footers with AI Assistance (lines 7306–7309)
- Nav and footer carry global information architecture, brand and legal content. Requirements: responsive; keyboard operable with logical tab order, visible focus, skip links; clear landmarks, labels, accessible names; resilient to content growth (links wrap); reusable class names, scalable spacing, tokenized colors and type. Prompts should state breakpoints, focus management, ARIA attributes, sticky behavior and reduced motion.

### Prompting a Responsive Navbar (lines 7310–7338)
- **Prompt (no JS):** mobile-first `<header>` plus `<nav aria-label="Primary">`, brand left, links, `<form role="search">` with clear labels; on small screens a `<details>/<summary>` hamburger (native disclosure, no manual aria-expanded); at 768px and up horizontal links and hamburger hidden; custom properties `--nav-height`, `--gap`; visible `:focus-visible`; reduced motion; dark mode via `prefers-color-scheme`; usable without JS or hover; high contrast, logical tab order, large tap targets. Figure 8.1.
- The book notes the result shows a separate desktop nav; duplicating nav markup is acceptable "because only one set is rendered/visible at a time".

### Designing a Semantic Footer with Legal and Utility Sections (lines 7339–7357)
- Separate legal notices (copyright, terms, privacy) from utility links (sitemap, contact, FAQ); clear headings, meaningful link text, visible focus, wrapping links, consistent class names and tokens.
- **Prompt (no JS):** mobile-first four-column footer stacking on small screens: newsletter form with visible label and required email; language switcher (`<label>` plus `<select>`); two link columns; legal notices; `<nav aria-label="Footer">`, headings, `aria-labelledby`; keyboard navigation, `:focus-visible`; tokens `--footer-bg`, `--footer-fg`, `--space-*`; blue background with high-contrast text; grid from 768px. Figure 8.2. The book says to keep focus outlines visible for keyboard and low-vision users, and that longer translated strings fit because of grid and wrapping.

### Building of Buttons, Cards, and Forms (lines 7358–7361)
- Most reused components. Support variants, sizes, states with consistent class hooks and CSS variables. Buttons convey intent through label, icon, accessible name; cards handle media, metadata, actions; forms need labelled controls, validation messages, keyboard navigation. Prompts should enumerate tokens, states, ARIA patterns, and demand one source of truth for variants.

### Design System with Tokens and Variants (lines 7362–7389)
- Tokens = named variables for spacing, color, type, radius, shadow (example `:root` with `--space-3`, `--brand-600`, `--text`, `--radius`). Benefits: consistency, theming, low-risk refactors.
- Variants = controlled changes that still use tokens: size sm/md/lg, tone primary/neutral/danger, state default/hover/disabled. Example `.btn`, `.btn--primary`, `.btn--sm`.
- Prompts: derive a token set from a palette with semantic aliases (`--surface`, `--text`, `--accent`) mapped to brand scales plus a usage guide; produce button and card variants referencing only tokens (no raw values) plus a behavior matrix.
- Further prompt ideas: propose tokens from a style guide following a 4/8px spacing scale and WCAG AA contrast; replace raw hex/px in existing CSS with tokens and flag values lacking a token; define BEM variants with a table; build dark theme by overriding only color tokens; audit variants for contrast, focus visibility, hit-target size and list failures with token-level fixes.
- Summary line: "tokens provide the vocabulary; variants provide the grammar."

### Building Button Component with Prompt (lines 7390–7418)
- **Prompt:** BEM button — block `btn`, element `btn__icon`, modifiers for variant (primary/secondary/ghost), size (sm/md/lg), states (hover, active, `[disabled]`, `btn--loading`). Accessibility: `<button>` for actions, `[disabled]` for non-interactive state, visible `:focus-visible`, 44×44px target guidance, an `aria-live="polite"` status region referenced by `aria-describedby` during loading. Tokens: all styles reference a variable map, no raw hex/px. Behavioral contract without JS: document loading as adding `btn--loading`, `aria-busy="true"`, `aria-disabled="true"`, and how the host app updates the live message. Quality: reduced motion, high contrast, examples matrix of sizes × variants × states.
- Why it works: token-first styling propagates design changes safely; the live region and contract separate UI from logic; the matrix gives verifiable coverage.

### Building Card Component with Prompt (lines 7419–7446)
- **Prompt:** card set with theme switching by overriding custom properties, no inline styles, no JS. BEM elements media/title/meta/body/actions; modifiers elevated/outlined/minimal and sm/md/lg. Token map (`--surface`, `--surface-alt`, `--text`, `--muted`, `--border`, `--accent`, `--radius`, `--shadow`, `--space-*`), no raw values. Themes: light default, `[data-theme="dark"]`, `[data-theme="contrast"]`, optionally `prefers-color-scheme`. Accessibility: AA contrast, meaningful headings, `:focus-visible`, large tap targets, no color-only cues. Layout: mobile-first responsive grid, handles growing text and varying media aspect ratios. States: hover/focus/selected via tokens; disabled action. Gallery of variants × sizes × themes plus docs.
- Theme switch by toggling a container attribute such as `data-theme="dark"`.

### Building Accessible Form Snippet (lines 7447–7478)
- Foundation: proper HTML structure; labels, fieldsets, legends; ARIA; logical tab order.
- **Prompt checklist (no JS):** every control has `<label for>` matching an id, no placeholder-only labels; group radio/checkbox sets with `<fieldset>` plus `<legend>`; `aria-describedby` for help text, `aria-invalid="true"` and `aria-errormessage` for errors, an error summary with `role="alert"` / `aria-live="polite"`; DOM order matches visual order, all controls keyboard-operable; meaningful input types (email, tel), `required`, `pattern` where needed, `autocomplete` tokens; translatable text, no color-only cues; minimal CSS with `:focus-visible` and a small token map; example fields: name, email, phone, country select, newsletter checkbox, contact-reason radios, message textarea, submit, help text, per-field error examples; one snippet with embedded CSS.
- The book claims this wiring lets screen readers announce context and that the alert summary gives feedback without scripting. (Caveat: a static `role="alert"` present at load is not announced as a change; the book does not discuss this.)

### Modals, Accordions, and Collapsible Sections (lines 7479–7482)
- Disclosure components need focus management: modals trap focus, have accessible name and description, return focus to the trigger on close; accordions follow the WAI-ARIA disclosure pattern with correct roles and keys; lock scrolling while overlays are open; respect reduced motion.

### Building Accessible Modal Dialog with Prompt (lines 7483–7512)
- **Prompt (HTML+CSS only):** `<dialog open>` or a `:target` pattern with overlay, container, visible title, close control; `role="dialog"` or native dialog, `aria-modal="true"`, `aria-labelledby`, optional `aria-describedby`; visibly labeled close control; `autofocus` on first interactive element; logical tab order and `:focus-visible`; tokens (`--overlay`, `--surface`, `--text`, `--space-*`, `--radius`, `--shadow`); high contrast, reduced motion, centered dialog, overlay blocks page visually; one snippet with trigger, modal, close.
- Key pitfall the book states: without JavaScript a modal cannot fully trap focus or make the background inert. For production: move focus in, restore on close, trap focus, close on Esc, set `inert`/`aria-hidden` on background — via a tiny JS controller or `<dialog>` with `showModal()`.

### Implementing Accordion WAI-ARIA Disclosure (lines 7513–7564)
- Pair headings with `<button>` triggers, toggle with `aria-expanded` and `aria-controls`, expose panels as labeled regions; Tab, Enter/Space, optional arrow keys for roving focus.
- **Prompt:** triggers are real `<button class="acc__trigger">` with `aria-expanded`, `aria-controls`, id; panels `role="region"` with `aria-labelledby` to the trigger; container `role="group"` with a label. Keys: Tab between triggers; Enter/Space toggles; optional Up/Down/Home/End. Configurable single- or multi-expand; update `aria-expanded` and visibility; keep focus on the trigger. Tokens only; `:focus-visible`, high contrast, reduced motion. At least three items of varied length; "Pass WCAG 2.2 AA for contrast and focus"; document mode switch. Output: HTML, CSS, about 30–60 lines JS.
- Principle: ARIA complements semantic HTML, it does not replace it; start native, add ARIA for state and relationships; progressively enhance so content stays readable if JS fails.

### Designing Reusable Component Patterns with Prompts (lines 7565–7568)
- Same recipe for common pieces (Add to Cart button, product card, nav bar, form styles). "Repeatable quality with AI generated codes depends on repeatable prompts." A template captures anatomy, tokens, states, accessibility rules and test scaffolds; enforces BEM or utility classes, ARIA, breakpoints; asks for Storybook stories or HTML demos; adds `data-testid` hooks. Predictable inputs/elements/variants let you swap brands without changing the component API, easing regression tests.

### Building Components with Prompt Templates (lines 7569–7630)
- **Prompt template (component spec):** Role: senior UI engineer, accessible responsive HTML/CSS/JS, no external dependencies. Fields: component name; one-sentence purpose; variants list; states hover/focus/active/loading/disabled. Requirements: anatomy (root, elements, slots); accessibility (roles, labels, ARIA mapping, keyboard flows Tab/Shift+Tab/Enter/Space/arrows, focus management, live regions); tokens only; breakpoints 360/768/1024px with described changes; minimal JS behavior (what toggles, which attributes change, where focus goes); `data-testid` hooks; constraints: deterministic BEM names, no inline styles, no frameworks. Deliverables in order: HTML covering all variants/states; CSS (token map, component, responsive, focus-visible, reduced motion); minimal JS; usage example.
- **Acceptance checklist:** tokens only; BEM consistent; keyboard navigation and visible focus pass; ARIA reflects state changes; no breakage at 360/768/1024.
- Tuning advice: let accessibility shape structure; every visual choice a variable; keep behavior declarative; separate variants from states; breakpoints as contracts; test real keyboard paths; plan for long and right-to-left (RTL) text; no external deps or inline styles, so the component stays auditable, themeable, framework-agnostic.

### Conclusion (lines 7631–7636)
- Recap; next chapter: applied, portfolio-style projects.

### Points to Remember (lines 7637–7660)
- Components are reusable blocks; anatomy = structure + behavior; four categories; accessibility via ARIA, semantic HTML, visible focus; tokens; BEM; AI prompts for scaffolding and theming; responsiveness; templates standardize building and testing; variants and states.

### Multiple Choice Questions and Answers (lines 7661–7833)
- 12 questions: components as reusable blocks; structure and behavior; progress bar = feedback; BEM = Block, Element, Modifier; tokens = reusable design decisions; card is not an input; `aria-expanded`; modals need focus kept inside; prompt variations create styled versions; cards are display components; breakpoints 360/768/1024; `aria-describedby`. Answers 7807–7832.

### Key Terms (lines 7835–7862)
- UI component, structure, behavior, design tokens, BEM, ARIA, variants, states, responsive design, prompt templates.

---

## Chapter 9: Applied Prompt Workflows (lines 7863–8996)

### Introduction (lines 7879–7884)
- From idea to interface with precise, testable prompts that encode layout rules, accessibility and responsiveness. Case studies: IoT agriculture landing page, personal bio, fintech landing page, IoT dashboard. Covers review and iteration. Goals: blueprints that turn goals into component lists, layout rules and acceptance criteria; semantic landmarks, tokens, mobile-first Grid/Flexbox; review against measurable performance and accessibility targets; capture defects and iterate with focused prompts.

### Structure (lines 7885–7902)
- Six sections: blueprint planning; IoT landing page; bio; fintech; IoT dashboard; review and iteration.

### Planning UI Blueprint with Prompts (lines 7903–7906)
- Like an architect's blueprint: plan hierarchy (what users notice first), layout zones (navigation, content, CTAs), and visual rhythm (consistent type, color, spacing) before code. Low-fidelity wireframes find problems early. Prompts can act as "digital blueprints" interpreted by ChatGPT or Framer AI.

### Defining Layout Hierarchy (lines 7907–8003)
- Write structured descriptions of zones, flows, spacing and responsiveness instead of sketches.
- Four wireframe prompts:
  - IoT agriculture landing: header (logo left, nav center, CTA right); hero (heading, subtext, buttons left, illustration placeholder right); three equal feature boxes; full-width case study; logo grid of 5–6 partners; three-column link footer. Figure 9.1. Note: grayscale, simple rectangles only.
  - Personal bio: centered name and subtitle; two columns (circular avatar left, bio text and buttons right); single column on small screens. Note: focus on scannability, no color.
  - Fintech landing: sticky nav with CTA; hero; three feature cards; metrics row of three counters; testimonial carousel of 2–3 cards; footer. Note: emphasize CTA hierarchy and trust signals.
  - IoT dashboard: left sidebar nav; top bar with search and icons; three metric cards; large chart; devices table; alerts with filters and table. Note: gray boxes and labels, no branding.
- Wireframe rules: validate hierarchy, navigation flow and CTA placement before gradients or animation; grayscale boxes, labels, outlines only. Planning defines audience (farmers, investors), core flows (sign-up, request demo, view dashboard), content order, constraints (devices, accessibility, brand). A wireframe answers "does this structure work?"

### Responsive IoT Marketing Landing Page (lines 8004–8059)
- **Master prompt (one HTML file, embedded CSS, minimal inline JS, no frameworks):** WCAG AA, semantic HTML5, ARIA roles, keyboard navigation, logical heading order. Global: neutral light background, green primary, warm yellow secondary, clear type hierarchy, reduced motion respected. Header: fixed nav with `role="navigation"` and `aria-label`, inline SVG leaf logo with `<title>`, four links, "Request Demo" CTA, visible hover/focus, JS ripple on tap, accessible hamburger with `aria-expanded`/`aria-controls`. Hero: gradient background, h1, subline, gradient primary and outline secondary buttons, inline SVG farm illustration with `role="img"` and `<desc>`, gentle fade-in respecting reduced motion. Features: three-column cards with SVG icon, hover lift, solid focus outline, spacing tokens, 24px gaps, stacking on mobile. Case study: full-width crop image with gradient overlay for legibility, quote with name and role, alt plus `aria-describedby`, fade-up on scroll. Partners: grayscale SVG logos that color on hover, contrast and aria-labels. Footer: dark high-contrast, links, social SVGs with titles, privacy and terms, "Back to top" with aria-label. Responsiveness: mobile/tablet/desktop; mobile stacks, full-width buttons, collapsed nav, prominent CTAs. Accessibility: alt for all images and SVGs, AA contrast, focus styles everywhere, landmarks, accessible names. Performance/SEO: meta description, Open Graph, defer non-critical JS, inline critical CSS. Micro-interactions: buttons 150–200ms plus ripple; cards 100–150ms lift; reveals disabled under reduced motion.
- Result (Figure 9.2) differed slightly: the hero image on the right was missing; further prompting needed. The book then describes the output as WCAG AA-adherent (the book's claim; not verified).

### Designing a Responsive Personal Bio Layout (lines 8060–8109)
- **Master prompt (one HTML file, embedded CSS, no frameworks; optional tiny JS for skip link):** centered h1 name with gradient text, muted subtitle, skip-to-content link; two-column profile (circular photo with descriptive alt, soft shadow, hover zoom `scale(1.02)`; summary paragraphs with steady line height); 2–3 social buttons with inline SVG and `<title>`, hover/focus color shift and slight scale, full width on small screens; light background, dark text, AA contrast or better, 8px or 4px spacing base, consistent heading rhythm; stack photo above text on mobile, constrain max width; optional skills chips and publications list with external-link indicators; alt/titles everywhere, visible focus, logical landmarks, disable hover zoom and fade-ins under reduced motion. Figure 9.3.

### Designing Fintech Landing Page (lines 8110–8167)
- Fintech pages depend on trust and clarity: hero message, trust signals, CTAs; prompts emphasize security, reliability, conversion.
- **Master prompt (one file; JS only for menu, counters, carousel):** fixed header with inline SVG shield, four links, "Open Account" CTA, ripple, mobile hamburger with ARIA and focus trapping; blue-to-purple hero with h1, subline, gradient primary and outline secondary CTAs, shield SVG with `<title>`/`<desc>`, fade-in; three feature cards with hover lift and focus rings; three animated counters with `aria-live="polite"`, labels, static fallback values without JS; testimonial carousel of 3–5 quotes with photos and alt, labeled prev/next controls, current slide announced via aria-live, subtle transition respecting reduced motion; grayscale partner logos with aria-labels; security/compliance badges (SOC 2, PCI DSS) with links to policy pages; dark footer with back-to-top link; single column on mobile, visible CTAs, limited line length; keyboard-operable carousel and menus, AA contrast; micro-interactions buttons 150–200ms, cards 120ms, counters 1.0–1.5s. Figure 9.4.

### Designing IoT Dashboard Components Layout (lines 8168–8248)
- Dashboards must balance clarity and density; prompts describe panels, widgets, zones; used on tablets and desktops.
- **Master prompt (one file; JS for sidebar toggle, chart stubs, mock live updates):** placeholder data and chart stubs (canvas or SVG) with accessible descriptions. Sidebar with SVG icons and titles, top bar with search, notifications, profile; navigation landmarks, focus order, hamburger collapse with `aria-expanded`. Three status cards (temperature, soil moisture, battery) with icon, value, unit, trend arrow, hover zoom, focus outline, aria-label with current value. Charts: 24h line chart and sparklines, gradient strokes, tooltips on hover or focus, `<figcaption>` and ARIA description, static fallback for reduced motion. Device list with status colors plus text labels (e.g. `aria-label="Status: Warning"`), row hover and focusability. Alerts table with All/Warning/Critical filters as `aria-pressed` toggles. Responsive: sidebar collapses, cards stack, charts fill width, touch targets 44px or more. Accessibility: alt text, focus indicators, labelled forms with `aria-describedby`, AA contrast. Micro-interactions: cards 100–120ms. Performance: defer JS, lean CSS, live regions only where necessary. Figure 9.5.

### Reviewing and Iterating AI-Generated Interfaces (lines 8249–8252)
- AI output is not final. Review checks alignment, accessibility, responsiveness; common errors: spacing, contrast, sizing, missing placeholders (e.g. the missing hero image). Rewrite prompts with precise adjustments; add missing alt text and ARIA. AI becomes "a co-creator rather than a one-time generator."

### Improving IoT Marketing Landing Page (lines 8253–8405)
- Diagnosis: the hero image vanished because the prompt named an "inline SVG illustration" without describing shapes or forbidding placeholders; models default to generic boxes when vague.
- Fixes: require real inline SVG markup; describe the scene (crop rows, three sensor nodes with antennas, drone, satellite, data grid lines); add `<title>`, `<desc>`, `aria-labelledby`, `role="img"`, responsive `viewBox`, stroke-only line art; define logos and icons as inline SVG or data-URI images, not text blocks; add a global ban on placeholder boxes and X marks; state that animations apply to content and must not hide the SVG during load.
- Improved prompt repeats the master prompt with: global rules (no placeholders; all visuals inline SVG or data-URI; every SVG titled and described; visible focus; reduced motion; inline critical CSS, deferred JS; colors; type hierarchy), header with keyboard-managed hamburger, hero with the detailed SVG, features 100–150ms lift and 24px gaps, case study background as inline SVG/data-URI with gradient overlay and alt or `aria-describedby`, partner logos inline SVG with aria-labels and AA contrast, footer, optional sticky mobile CTA, deliverable with meta description and Open Graph tags and no external links.

### Improving Personal Bio Page (lines 8406–8507)
- Risk: placeholder photo or icons. Fixes: inline SVG social icons with `<title>` and aria-label; real `<img>` with descriptive alt for the photo; semantic lists for skills and publications; global "no placeholder images or text blocks" rule; skip link focusable and visible on focus; hover zoom honors reduced motion.
- Improved prompt restates the layout with these rules, skills as `<ul>/<li>` chips, external links marked "↗", 4/8px spacing multiples, constrained width, no JS except optional skip-link helper.

### Improving Fintech Landing Page (lines 8508–8682)
- Gaps found in the first prompt: no ban on placeholder text like "logo"; carousel accessibility underspecified (no aria-live for active slide, no arrow keys); counters lacked structure — require `<span data-target>` with fallback text so values never show empty without JS; reduced motion not enforced; missing meta description, Open Graph, inline critical CSS; JS limits not explicit, risking extra scripts.
- Improved prompt adds: global bans and SVG rules; explicit "JS only for menu toggle, counters, carousel"; hamburger with `aria-expanded`, `aria-controls`, focus trapping; counters in `<span data-target="…">fallback</span>` with aria-live; carousel with Prev/Next, active slide via aria-live, arrow keys, focusable controls; inline SVG security badges with policy links; disable all motion under reduced motion; no external resources. "Explicit intent" gives a more predictable result.

### Improving IoT Dashboard Components (lines 8683–8798)
- Problems: repetitive wording; aria-live, ripple and reduced motion scattered instead of grouped; JS scope unclear; charts may be misread as full interactive charts — call them canvas/SVG stubs.
- Improved prompt is block-structured: Output; Goal; Layout (sidebar with focus trapping, header); Components (status cards, charts with figcaption and static fallback, device list with icon plus text status such as "Status: Critical", alerts with aria-pressed filters); Responsiveness (44px targets); Accessibility (use aria-live sparingly, only for updates that must be announced); Micro-interactions; Performance (defer JS, lean SVG assets); Deliverables. Lesson: grouping requirements by block makes them easier to digest.

### Conclusion (lines 8799–8802)
- Plan blueprints, structure prompts, review output; iteration moves output toward clarity and usability. Next: visual design tools.

### Points to Remember (lines 8803–8820)
- Prompts as blueprints; plan hierarchy, zones, flows before code; embed accessibility (landmarks, alt, ARIA, reduced motion); mobile-first Grid and Flexbox; review, do not accept blindly; inline SVG and gradients for light visuals; always include measurable success criteria (contrast ratios, keyboard navigation, performance limits).

### Multiple Choice Questions and Answers (lines 8821–8967)
- 10 questions: purpose is faster ideation keeping intent; avoid placeholder images or X marks; iteration refines to standards; aria roles and aria-expanded for collapsible nav; deliverable is single-file HTML+CSS+minimal JS; grayscale wireframes keep focus on structure; micro-interactions aid usability; carousels need labelled prev/next and aria-live; modular zones prevent overload; 24px gap tokens and scalable spacing. Answers 8945–8966.

### Key Terms (lines 8969–8996)
- Applied prompt workflow, wireframing, semantic HTML5, ARIA roles, design tokens, micro-interactions, iteration, WCAG AA (the book's definition), SVG, mobile-first design.

---

## Chapter 10: Visual Prompting in Design Tools (lines 8997–9439)

### Introduction (lines 9013–9020)
- Visual prompting = directing AI design tools (Framer AI, Wix, Webflow) with natural language to build layouts and flows without code. Teaches structure, tokens and responsive rules in prompts, and countering AI limits with acceptance criteria, human review and "prompt deltas" (small targeted prompt changes). Outcomes include reviewing against semantics, keyboard flow, contrast, responsiveness, load time, and documenting decisions for hand-off.

### Structure (lines 9021–9034)
- Four sections: why it matters; Framer AI; prompt-friendly habits; limitations.

### Why Visual Prompting Matters (lines 9035–9038)
- Tools shorten the path from idea to clickable layout, cutting handoffs and file juggling. Four benefits follow.

### Prototyping with Speed (lines 9039–9042)
- Prototype = early version to test assumptions and gather feedback. Example: an executive prompt for hero, CTA and pricing cards returns a responsive three-tier pricing page fast. The value is feedback speed: AI drafts the "80% solution", the team spends attention on the 20% that matters (messaging, offer, social proof, the one friction that blocks sign-ups). (The book also claims the output "already maps to common ARIA roles"; unverified.)

### Improving Collaboration and Communication (lines 9043–9046)
- Designers write prompts that encode system intent (spacing scale, font tokens, 12-column grid, named sections) instead of long specs. Developers receive layouts aligned to a component hierarchy (Page→Sidebar→NavItem, Header→KPIGroup→KPI, Table→Header→Row→Cell), enumerated variants, token spacing. Prompts can target a team's component dialect (use our Button/Card/Input, semantic tags, BEM). Engineers can prompt back (use new elevation tokens, swap inline SVGs for icon components, reduce DOM depth).

### Democratizing Design (lines 9047–9064)
- Non-designers (e.g. a marketer) can prompt a dark newsletter page; the book lists expected output: high-contrast palette meeting a baseline check (primary text at AA or better), image with overlay for legibility, value proposition, email field with validation hints, CTA, privacy reassurance, mobile breakpoints, keyboard-navigable controls. Removes waiting and fear of breaking production; hand off semantic HTML, tokenized stylesheet and a states checklist (success, error, loading); engineering adds auth, analytics, consent, localization.
- Vibe coding and low-code/no-code (LCNC) tools extend this: describe vibe, structure and purpose, get a working draft; they "do not replace careful design or development" but shorten the distance from intent to implementation.

### Improving Productivity (lines 9065–9070)
- Live iteration in meetings instead of static slide reviews. Fintech example in three cycles: (1) executive overview with KPI strip, recent transactions, risk heatmap; (2) compliance adds a timestamped activity log, keyboard-reachable KPI drill-downs, glossary tooltips; (3) legal adds striped badges and info tooltips on simulated projections, "last updated" timestamps, export buttons with progress feedback. Each role contributes (designer hierarchy, PM scope and acceptance, engineering performance concerns, compliance disclosures). The prompt history acts as a "living spec" recording why each change exists. Note: visual prompting compresses cycles, reduces miscommunication, empowers non-designers.

### Prompting in Framer AI (lines 9071–9118)
- Prompts become handoff, spec and prototype at once. Ten-step workflow:
  1. **Set up an account** at framer.com.
  2. **Blank canvas:** write a one-sentence goal for the page; start fresh to avoid inherited styles; name the page meaningfully with a version (e.g. "– v0"); load brand colors and type as tokens first.
  3. **Foundation:** place two or three anchor elements (logo, approved CTA, social icons) before prompting; name them clearly so they survive iterations; over-specifying limits the tool.
  4. **Focused prompt:** include structure (sections, components), purpose/goal, constraints (accessibility, responsiveness, tone); intent first, style later; tone words ("fintech", "minimal") shape the look.
  5. **Preview:** check requested sections exist, hierarchy is clear, interactive elements sit where expected, heading/body balance; quick canvas edits (spacing, swapping placeholders) before targeted prompts like "increase hero heading".
  6. **Iterate:** one-dimensional prompts (type size, alignment, background, states, responsiveness); loop "prompt, glance, tweak, repeat"; save versions at milestones; restate precisely if output drifts.
  7. **Style without breaking usability:** make accessibility a non-optional constraint — AA contrast, semantic headings, visible focus rings, alt text placeholders, inline form validation messages — to avoid rework.
  8. **Real content:** replace lorem ipsum with realistic copy (tagline, problem/outcome descriptions, actionable CTAs); ask for constrained placeholder copy if needed ("10-word tagline").
  9. **Micro-interactions:** for understanding, not decoration — hover lift, pressed and loading states, gentle scroll reveals; helpful empty states; systematize ("consistent 150–200ms ease on hover and focus").
  10. **Publish:** share link, publish live, or export code; final checklist: headings, alt text, contrast, CTAs, mobile layout; label export scope and readiness.
- The real benefit: feedback becomes visible and the prompt history doubles as documentation.

### Prompt-Friendly Design Habits (lines 9119–9122)
- Quotes James Clear: "You do not rise to the level of your goals. You fall to the level of your systems." Good output comes from a repeatable system (workflow, templates, environment), not one-off clever prompts.

### Prompting with Constraints (lines 9123–9136)
- Loose prompts invite random sections. Not preferred: "Make a homepage." Preferred: name hero contents, nav with four named links, three testimonials with avatars, footer with social icons. Constraints save revisions.

### Thinking in Hierarchy (lines 9137–9140)
- Mirror the DOM: header, main with ordered sections, footer. Lock the skeleton first (header, hero, features, testimonials, pricing, FAQ, footer), then style with precise instructions ("increase H1 scale by 20%"), so styling changes do not reshuffle layout. Order: skeleton → minimal content → visual style → interactive states.

### Leveraging Action Verbs (lines 9141–9144)
- Use verbs that name the operation (create, align, apply, replace, center, increase, resize, group). One operation per sentence keeps re-renders small and predictable.

### Prompting with Responsiveness in Mind (lines 9145–9148)
- State breakpoints up front, e.g. 3→2 columns at 768px, 1 at 480px; keep CTA above the fold on mobile; cover grids, images, navigation, forms. Without this you tend to get a good desktop design and a broken mobile one.

### Improving Prompt Flow (lines 9149–9196)
- Versioned prompt sequence, each pass "small, testable, and reversible":
  - v0 skeleton: SaaS homepage sections, goal (free-trial sign-ups), semantic headings and contrast.
  - v1 content: exact copy for H1, subtext, CTA, prices.
  - v2 responsiveness: grid to one column on mobile, CTA above the fold, hamburger under 768px.
  - v3 style: gradient, H1 +20%, centered CTA, 150ms card hover elevation.
  - v4 states: CTA loading state, focus outlines, empty FAQ state with contact link.
- Optional extensions: v5 animation, v6 accessibility refinement, v7 dark mode/theme switch, v8 error handling and edge cases, v9 final polish.

### Limitations in AI Designs (lines 9197–9200)
- AI recombines patterns well but struggles with innovation, consistency, accessibility, adaptability. Treat it as a co-creator; you own standards and polish; build a system around it that catches errors.

### Gaps in Visual Prompting (lines 9201–9204)
- Ambiguity: "modern and minimal" means different things; even "three-tier pricing table" leaves gaps (strict grid or fluid? line length?). Without named tokens, spacing scales and component labels the AI guesses, causing inconsistencies.

### Inconsistency in Outputs (lines 9205–9208)
- Same prompt can give different DOM, class names, spacing across runs or model versions; small drifts pile up (misaligned baselines, uneven padding, duplicated styles, conflicting breakpoints). Use strict schema-like values ("columns: 3, gap: token.spacing.md") or fixing costs exceed gains.

### The Limits of AI Creativity (lines 9209–9212)
- Models default to safe patterns (tiles, carousels, card stacks) when asked for something abstract or editorial. Push with specific guidance (asymmetry, oversized type, dominant negative space); a designer is often still needed. Upside: more ideas explored faster, effort shifted to judgment.

### Understanding Accessibility Challenges (lines 9213–9216)
- Common AI defects: missing ARIA roles and landmarks; poor contrast (worse once real content arrives, or in hover states and other backgrounds); buttons as styled `<div>`s; modals without focus traps; headings chosen for looks not structure; inconsistent screen-reader text, skip links, form labels unless prompted.
- Review: automated audits such as Lighthouse, heading structure validation, focus order checks, manual keyboard and screen-reader testing.

### Understanding Superficial Responsiveness (lines 9217–9222)
- AI often collapses grids at arbitrary breakpoints and stacks without regard for hierarchy. Real responsiveness adjusts type scale, spacing, reorganizes complex components, art-directs images per breakpoint. AI CSS often has a sprawl of custom media queries; refactor to your system's breakpoints and use container queries and min/max/clamp.
- Recommended pipeline: AI draft → automated checks → human critique → merge. Encode rules, tokens, components and accessibility in both the prompt and a validator; expect to refactor (spacing, semantics, breakpoints, proprietary bits); keep a golden set of examples and failures; promote only prompts that pass accessibility, responsiveness and portability standards.

### Conclusion (lines 9223–9226)
- Encode structure, tokens, interactions and acceptance criteria; pair with review and small iterations. Next: deploying AI code.

### Points to Remember (lines 9227–9246)
- Start prompts with purpose, audience, success metric; tokens not hard-coded values; specify sections, components, states, acceptance criteria; single H1, logical headings, focus visibility, AA contrast; breakpoints up front; action verbs, one operation per sentence, small versioned deltas; audit before export (semantics, keyboard flow, contrast, responsiveness, performance); keep prompt history as hand-off documentation.

### Multiple Choice Questions and Answers (lines 9247–9410)
- 12 questions: benefit is clear translation of intent; Framer prompt includes purpose, sections, tokens, acceptance criteria; single H1; CSS variables mapped to roles; contrast criterion; CTAs need accessible text and focus; AI may produce inaccessible interactions; small prompt deltas; hero images need `srcset` and size constraints; reusable named components; review semantics, keyboard, contrast, responsiveness, load time; reduced-motion handling. Answers 9384–9409.

### Key Terms (lines 9412–9439)
- Applied prompt workflow, visual prompting, tokens, acceptance criteria, prompt delta, component tree, micro-interaction, WCAG AA, responsive rules, prompt-friendly habits.

---

## Chapter 11: From AI Code to Live Website (lines 9440–9893)

### Introduction (lines 9456–9461)
- Deployment pipeline from AI code to a public site: export, review and clean code, GitHub basics, deploy on Vercel. AI output still needs a developer's cleanup and environment setup.

### Structure (lines 9462–9475)
- Four sections: export; cleanup; GitHub; Vercel.

### Exporting AI-Generated Code (lines 9476–9479)
- Uses the chapter 9 fintech page. Pick an export that fits the stack; the book focuses on plain HTML/CSS: no dependencies, fewer version conflicts, direct edits without a build step. The book claims search engines "tend to favor static sites" (stated without a source). Best practices: decide format, verify asset packaging, check mobile responsiveness.

### Exporting the Right Format (lines 9480–9483)
- Alternatives: Vue or React when interactivity grows (pricing toggles, lead forms); Next.js for server rendering, image optimization, internationalization. For static output: paste ChatGPT's code into VS Code as `.html` and `.css`, or ask ChatGPT to deliver downloadable files.

### Verifying Assets, Typography, and Brand Color (lines 9484–9499)
- Check logos, icons, device renders link to correct paths to avoid broken images. Fix typography and color with stable font names and hex codes.
- Checklist: static assets (images, favicons, robots.txt) in `/public/`; convert hero images to WebP/AVIF with a PNG fallback if needed; confirm relative paths such as `./images/device.webp` resolve locally.

### Mobile Responsiveness (lines 9500–9507)
- Test exports on small screens; use relative units (percent, viewport units); check media queries. Note: split ChatGPT snippets into separate HTML, CSS, JS files; avoid inline `<style>` where possible.

### Cleaning up the Code (lines 9508–9511)
- Prioritize semantics, accessibility (focus, contrast) and performance (image formats, font serving). Replace "generic `<div>` piles" with header, nav, main, section, footer. Move inline styles into a shared stylesheet. Fluid hero type; `object-fit` for crisp images. Native inputs, labels and helpful errors in the lead form. Add Prettier, ESLint and Stylelint before Git so code is easier to review, deploy and roll back.

### Semantic and Accessibility (lines 9512–9527)
- Semantics = using elements for their real meaning; helps browsers, screen readers and search engines (SEO).
- Checklist: one `<h1>`, logical heading order; labels bound via `for`/`id`, clear error text, visible focus rings; `aria-live="polite"` for form-submission feedback; native `<button>` and `<a href>` for keyboard support.
- Broader rules: landmarks for assistive tech; headings form an outline with no skipped levels; proper lists, buttons, images, tables, forms. The book's definition: content everyone can perceive, operate, understand and use; start with semantic HTML, labels, alt text, predictable focus, sufficient contrast, layouts that survive zoom, dark mode and reduced motion. "Use ARIA only to fill gaps, never replace native elements." Test with keyboard, screen readers and automated checkers.

### CSS Consolidation and Fluid Layout (lines 9528–9557)
- Goal: lean, predictable, reusable stylesheet.
- Practices: colors and spacing as custom properties in `:root`; replace fixed widths with `max-width` plus `margin-inline: auto`; fluid type with `font-size: clamp()` (the book announces an example but none follows — a gap in the source); Grid for 2-D, Flexbox for 1-D.
- Example: 12-column grid with `gap: var(--spacing)`; `.item { grid-column: span 6 }` takes half the width (worked arithmetic on a 1200px container; the book ignores the gaps in that arithmetic).

### GitHub Basics for Deployment (lines 9558–9622)
- GitHub = hosted Git with collaboration; "deployment control room"; main branch = production; lightweight branch strategy fits Vercel.
- Concepts: **commits** (snapshot; clear, small, single-purpose, imperative mood — "fix bug" not "fixed bug"); **pull requests** (branch, commit, open PR to propose, review, test before merge); **issues** (bugs, enhancements, tasks, assignment); **branches** (`feat/…`, `fix/…`, `release/v1.0`).
- Install Git: Linux `dnf` or `apt` package `git-all`; macOS check version or download installer; Windows installer with defaults.
- Steps: check `git --version`; create GitHub account and new repository; note its URL; in the project folder run init and rename branch to main, add, commit with message "core: import fintech marketing page", add remote origin, push with upstream to main (error "Repository not found" if the remote is wrong). (The source text shows `git –version` with an en dash and `gitinit` without space — extraction artifacts.)
- Note: well-structured commit messages communicate changes and track history.

### Deploying with Vercel (lines 9623–9651)
- Deployment = making the site live (upload, configure, verify). Vercel chosen for GitHub integration, optimization, automatic HTTPS, previews, rollbacks, monitoring.
- Steps: (1) sign up or log in (email, GitHub, GitLab, Bitbucket); (2) Add New project, import the repo, keep `index.html` at root; (3) set Output Directory to the folder holding `index.html`; (4) pushes to main deploy production, every branch push gets a preview deployment, a live `*.vercel.app` link is issued.

### Conclusion (lines 9652–9657)
- Recap of export, cleanup, tokens, fluid layout, Git, Vercel; a repeatable pipeline. Next: hallucinations and refinement.

### Points to Remember (lines 9658–9684)
- Plain HTML/CSS for simple static sites; `/public` and relative paths; typography and color tokens; mobile-first, test narrow viewports; landmarks and one h1; bound labels, kept focus rings, native controls; CSS variables, no fixed widths; clamp() and Grid+Flexbox; small focused commits; init, remote, push, PRs; connect GitHub to Vercel for previews and production; test with keyboard and screen readers; ARIA only to fill gaps.

### Multiple Choice Questions and Answers (lines 9686–9860)
- 12 questions: plain HTML/CSS for static site; verify paths to prevent broken images; labels with for/id plus visible focus; exactly one h1; ARIA only for semantic gaps; tokens in `:root`; Grid for 2-D; `clamp(min, pref, max)`; message "core: import fintech marketing page"; rename branch with `git branch -m main`; pull requests for review; previews on every branch push. Answers 9834–9859.

### Key Terms (lines 9862–9893)
- Export format, semantic HTML, accessibility (a11y), CSS variables, fluid typography, Grid vs Flexbox, commit, branch, pull request, issues, Vercel, GitHub push steps.

---

## Chapter 12: Refining AI-Generated Code (lines 9894–10432)

### Introduction (lines 9910–9915)
- Production code needs a human in the middle. Topics: spotting hallucinations and inconsistencies; systematic fixes for semantics, ARIA, contrast, responsive layout; low-risk performance tuning; refining prompts. Goals: catch invalid elements, duplicate IDs, broken labels; prompt revision with guardrails, constraints and self-checks; quick validation with HTML validators and DevTools; split work — humans set intent, review edge cases, give feedback; AI drafts, self-audits, refines.

### Structure (lines 9916–9927)
- Three sections: hallucinations; prompt revision patterns; human versus AI.

### Understanding AI Hallucinations (lines 9928–9931)
- A hallucination is output that looks plausible but is false; the model predicts likely tokens, not facts. In code it yields fake properties, elements or patterns that fail in the browser, sometimes silently. Larger models became more fluent and confident without matching precision; retrieval, function calling and interpreters did not remove the behavior. HTML/CSS lacks rigorous testing, so invented elements and attributes not grounded in W3C standards slip through. Causes: uneven spec/browser/blog signals in training data (models learn patterns, not implementation status) and vague prompts that invite guessing.

### Structural Hallucinations (lines 9932–10071)
- Definition: wrong semantic markup, duplicate IDs, broken label/input links, heading skips; they hurt screen-reader navigation, forms, document outline and SEO.
- Bad example defects: bogus viewport content ("responsive"); invented `<card>` element with invented attributes inside `<head>`; invented `<stack>` element; `<button>` nested inside `<a>` (invalid interactive nesting); framework class bleed (utility and Bootstrap-like classes without the framework) and duplicate `id="hero"`; invented ARIA role `navigation-bar` and misuse of `menuitem`; `loading="lazy"` on a `div` (does nothing).
- Fixed example: `lang="en"`; viewport `width=device-width, initial-scale=1`; title directly in head; `<nav aria-label="Primary">` with a list and a link styled as a button; unique IDs on a `<section>`; second nav with `aria-label="Utility"`; real `<img>` with alt and `loading="lazy"` inside `<figure>` with `<figcaption>`.

### Styling and Layout Hallucinations (lines 10072–10101)
- Definition: CSS targeting non-existent elements or using brittle, structure-dependent selectors; styles fail silently and edits regress. Match selectors to real markup and flatten specificity.
- Bad example: invented properties `text-color`, `display: inline-block-flex`, `border-radius-y`, `gap-y`; Sass-style `&` nesting in a .css file (the book calls it invalid; note: native CSS nesting now exists in current browsers, so this point is dated — still, the book's rule is to avoid it in plain CSS); undeclared `--surface`; `backdrop-filter` without fallback; `grid-template: masonry` (not supported in standard CSS).
- Fixes: `color`, `inline-flex`, `border-radius`, `row-gap`; flat `.nav a` with `var(--link, #0a58ca)` fallback; declare `--surface` in `:root`; add a solid `background-color` fallback next to backdrop-filter; gallery via `repeat(auto-fill, minmax(16rem, 1fr))` with gap.
- **Detection checklist:** validate HTML with the W3C validator (unknown elements, duplicate IDs); lint CSS with Stylelint (unknown properties and values); DevTools for console errors, crossed-out and computed styles; check framework bleed; audit ARIA roles and attributes; ensure every CSS variable is declared or has a fallback; cross-browser tests with Playwright; simplify over-specific selectors.

### Prompt Revision Patterns (lines 10102–10105)
- Failure mode: good-looking code that fails silently on semantics, accessibility, maintainability. Fix is not just longer prompts or linting afterwards but an iterative, "contract-driven" prompt with guardrails, budgets and self-checks. Process: start with guardrails, add numeric limits, ask for verification; compare old and new prompts, keep what helps, cut the rest.

### Guardrails for Reliable Outputs (lines 10106–10113)
- Guardrails = explicit non-negotiable rules for output; linked to Human in the Loop (HITL) review of high-impact output and to responsible AI (fair, transparent, accountable, safe). Front-loading semantics and accessibility narrows output space and prevents later refactoring; invariants like "do not remove focus outlines" and "associate `<label>` with inputs" catch regressions visual review misses.
- **Guardrail template:** HTML5 landmarks; one h1 with strictly descending headings; WCAG AA with focus outlines kept; real lists for grouped items; labels tied to inputs; `aria-current` on the active nav item.

### Optimizing with Constraints and Budgets (lines 10114–10121)
- Budgets = limits on CSS size, selector depth, token use; force deliberate choices and prevent bloat. Selector depth ≤ 2 curbs "specificity wars"; capping CSS (e.g. 150 lines) pushes styles into `:root` variables and logical properties; consistent BEM or token naming keeps iterations stable.
- Performance link: leaner DOM, fewer blocking resources, images with width, height and `loading="lazy"` help First Contentful Paint and layout-shift stability.
- Scope budgets in tiers tied to component count or supported modes, not one universal ceiling. **Example budget:** CSS ≤ 150 lines, selector chains ≤ 2 deep, colors and spacing in `:root` variables, plus 30 lines allowed for RTL and 50 for dark mode.

### Improving Reliability with Self-Checks (lines 10122–10141)
- Ask the model to verify its own output. **Self-check template:** landmarks present yes/no; one h1, descending; labels match inputs; count of images with width/height and lazy loading; list of contrast risks.
- Limits: models can be overconfident and drift in report format. Counter by requesting evidence snippets (e.g. list the h1 and h2 texts found), versioning the audit schema, and pairing with external linters.
- Revised prompts turn one-off fixes into standard patterns.

### Human versus AI Comparison (lines 10142–10218)
- Humans ensure meaning, accessibility, usability; AI builds from clear instructions. Humans write a mini-spec (guardrails, constraints, budgets), review edge cases such as dark mode and RTL, and turn each useful edit into a new rule. AI drafts with tokens and shallow selectors and self-audits. Figure 12.1 shows the loop: spec → AI draft and self-audit → human review → revised spec → redraft.
- Worked example:
  1. **Mini-spec prompt:** landmarks; one h1, descending; keep focus outlines; real lists; `:root` tokens, no raw hex or ad-hoc spacing; selector depth ≤ 2; images with width, height, `loading="lazy"`; append a 5-bullet self-audit.
  2. **AI first draft:** product card markup; button uses raw hex and hard-coded white; image lacks size; its own audit admits "images sized? NO; tokens? partial".
  3. **Human edits:** add width, height, lazy loading to the image; tokens `--brand`, `--fg`, `--bg`, `--space`; button uses tokens; `.btn:focus-visible` outline 2px with offset — used as a few-shot example.
  4. **Spec revision:** make those three rules explicit (sized lazy images, tokens only, visible focus). Reviews shrink over iterations. (The book says the model "learns"; in practice the revised spec carries the rules forward.)
- Summary: "Guardrails keep structure and accessibility intact; budgets keep CSS lean and predictable." Tokens keep design consistent; self-audit keeps reviews factual.

### Conclusion (lines 10219–10224)
- Guardrails, budgets, self-checks, plus human review of intent, edge cases and accessibility; each loop yields smaller changes. Next: the final chapter.

### Points to Remember (lines 10225–10240)
- Treat hallucinations as predictable failure modes; landmarks, one h1, real lists, label/input links; valid shallow CSS (depth ≤ 2), `:root` tokens, fallbacks; images with width/height and lazy loading; back claims with validators, linters and the self-audit; turn each useful human edit into a rule.

### Multiple Choice Questions and Answers (lines 10241–10403)
- 12 questions: hallucination = plausible but invalid/unimplemented code; replace invented `<card>` with semantic elements and classes; `aria-label="Primary"` on nav; one h1 then descending; `&` nesting invalid in plain .css (per the book); budgets prevent specificity wars and bloat; explicit width and height prevent layout shift; depth ≤ 2 for shallow CSS; W3C validator + Stylelint + DevTools; report image count in self-audit; tokens for theming; humans focus on edge cases, intent, accessibility, rules. Answers 10377–10402.

### Key Terms (lines 10405–10432)
- Hallucination, structural hallucination, guardrails, budgets, self-checks, framework bleed, tokens, specificity wars, landmarks, accessibility invariants.

---

## Chapter 13: AI-Driven Frontend Mastery and Future Readiness (lines 10433–10773)

### Introduction (lines 10449–10456)
- Systematize AI in the workflow: clean-code practices (cohesive modules, descriptive names, automated quality gates), a personal prompt library (templates with purpose, constraints, tokens, acceptance criteria), and the job market. Through-line: treat AI output as a draft, encode standards in both code and prompts, let continuous integration (CI) enforce them. Goals include DRY ("Don't Repeat Yourself") prompt modules and a versioned prompt library with variables and few-shot examples.

### Structure (lines 10457–10468)
- Three sections: clean code; prompt library; job market.

### Clean Code and Maintainability (lines 10469–10504)
- Clean code is easy to read, understand, modify. Without oversight AI adds technical debt (future cost of shortcuts). Cites Stack Overflow 2024 survey: 81% name productivity as AI's biggest benefit (footnote 1). More code is not better code; AI quick fixes can duplicate code and reduce refactoring. Quotes GitHub Docs Copilot guidance to review suggestions for readability and maintainability as well as function and security. Treat output as a first draft.
- Practices:
  - **Review critically:** is it the simplest, clearest solution? Refactor large functions, simplify conditionals, remove redundancy.
  - **Enforce standards:** AI does not know your conventions; run linter and formatter; tell the model your rules (semantic tags, CSS naming).
  - **Stay DRY and modular:** AI may not see the whole codebase; check for existing components; prompt it to reuse them; keep functions small.
  - **Use AI for quality assurance:** unit tests, bug and edge-case review, vulnerability scanning in IDE tools.
  - **Refactor regularly,** then run the test suite.
  - **Security:** suggestions can hide vulnerabilities; review, test, use security linters and audits. Cites a user study (Perry et al., ACM CCS 2023, footnote 2): participants with an AI assistant "wrote significantly less secure code than those without access".
- Think of AI as a co-worker; you are the senior reviewer; consider flagging AI-written code for extra scrutiny in review.

### Creating Your Own Prompt Library (lines 10505–10510)
- A prompt library = curated, reusable prompts for common coding and debugging tasks (e.g. "Explain what this CSS snippet does and how I can improve it"). Reasons: saves time and mental effort; consistency across a team; prompt quality improves as tested prompts accumulate.

### Building and Curating Your Prompt Library (lines 10511–10542)
- Treat it like a design system in plain English: organized, versioned, tailored.
  - **Collect winning prompts:** save prompts that worked, with the output and your tweaks; review regularly.
  - **Organize by category:** HTML/CSS layouts, CSS debugging, accessibility checks, code explanations, bug fixing, optimization/refactoring.
  - **Template variables:** abstract repeating parts with clearly marked placeholders like `[code snippet]` or `[error message]`.
  - **Shared team repository:** e.g. a markdown file in the repo; helps onboarding and standardizes AI use.
  - **Refine through feedback:** evaluate each response; tighten wording (e.g. "Explain this code at a high level").
  - **Tools:** a text file or notes app is enough; browser extensions exist (the book names one Chrome extension, "Saved Prompts"); the system matters more than the tool.
- Note (checklist): group by intent; name by action plus outcome; template with variables and metadata; embed context, constraints, acceptance criteria with examples or tests; version and prune; remove sensitive data.

### The Role of AI in the Developers' Job Market (lines 10543–10548)
- AI rearranges rather than removes frontend jobs; humans keep semantics, accessibility, performance budgets, safe integration. Cites Stack Overflow: 76% using or planning AI tools in 2024, 84% in 2025 (footnote 3); GitHub research: 55% faster on a targeted exercise and shorter time-to-merge; McKinsey 2025: nearly three-quarters of organizations use AI in at least one function. New responsibilities: legal and security attention, data leaders watching prompt inputs, managers wanting measurable value. (These figures are the book's citations; not checked here.)
- Accessibility: axe-core scans for violations referencing WCAG criteria; AI drafts fixes and comments; developers keep oversight of semantics; result is an audit trail.
- Performance: thresholds from Core Web Vitals — Largest Contentful Paint (LCP) ≤ 2.5s, Cumulative Layout Shift (CLS) < 0.1, Interaction to Next Paint (INP) ≤ 200ms; AI suggests optimizations, verify with Lighthouse; enforce budgets with Lighthouse CI; Playwright to detect visual regressions.
- Governance: make AI output reviewable; treat generated code like third-party dependencies; small measurable improvements; documentation. Build meta-skills (analysis, design, communication) and core coding skills.

### Conclusion (lines 10549–10552)
- Balance: use AI for drafting, brainstorming, automation; double down on creativity, clean code, critical review, lifelong learning. The future is "AI and humans working together".

### Points to Remember (lines 10553–10571)
- AI suggestions are first drafts (simplicity, readability, security); readability over cleverness, small modules, descriptive names; linters/formatters/types/tests on every push and block merges when gates fail; DRY; encode tokens and conventions in prompts, parameterize; AI for QA with human oversight; track and pay technical debt; prioritize accessibility and ethics.

### Multiple Choice Questions and Answers (lines 10573–10736)
- 12 questions: small single-purpose tested modules; templates include constraints and acceptance criteria; Prettier and linter on every push; parameterize tokens and document scales; AI raises value of system design and governance; pure functions; versioned repo with changelogs for prompts; merges gated by automated checks plus human review; metric = percent of generations passing acceptance tests; consistent descriptive domain names; ethics covers privacy, attribution, bias; encode standards in prompts and enforce in CI. Answers 10710–10735.

### Key Terms and Footnotes (lines 10738–10773)
- Clean code, technical debt, DRY, cyclomatic complexity (count of decision paths; lower is easier), prompt library, acceptance criteria, design tokens, quality gates (CI), accessibility (a11y), governance.
- Footnotes: Stack Overflow 2024 AI survey; Perry, Srivastava, Kumar and Boneh, ACM CCS 2023; Stack Overflow 2025 AI survey.

---

## Index (lines 10774–11495)

Main terms only (page numbers omitted; many entries point to chapters 1–5, which part 1 covers):

- A: accessible form snippet; accessible modal dialog; accordion WAI-ARIA Disclosure pattern; AI-driven web development (bias, broken styles, caching and throttling, challenges, explainability, protecting form input, quality, talent); AI forms; AI frontend development; AI-generated code (export, assets, typography, brand color, mobile); AI-generated HTML/CSS (previewing, testing); AI-generated interfaces (review and iteration of the four projects); AI-generated micro-interactions; AI-generated shadow presets; AI hallucinations; AI model versus human; AI-powered design tools (limitations); AI prompts (debugging); animations; audio embedding.
- B: Block-Element-Modifier (BEM); box model; box-shadow; box-sizing; button components.
- C: card components; Cascading Style Sheets (cascade, specificity, history, selectors); ChatGPT for frontend development; clean code; code cleanup; CSS filters.
- D: data presentation (structured table); design tokens; design variants; developers' job market; developers' role; development environment and core tools (Git, GitHub, Node.js, VS Code and extensions, minimal project scaffold).
- E: external media embedding.
- F: few-shot prompting; finite animations; fintech landing page; Flexbox (versus Grid); Framer AI (ten steps); Framer AI prompting.
- G: Git; GitHub; GitHub Copilot; GitHub deployment; gradients for backgrounds and borders; Grid.
- H: hover state; HTML4; human versus AI model; HyperText Markup Language (history, foundations).
- I: image embedding; infinite animations; IoT agriculture marketing landing page; IoT dashboard component.
- K: keyframes.
- L: layout structure; logical content outline; low-code and no-code tools.
- M: media embedding; media queries; minimal project scaffold.
- N: navigation and footer components; Node.js.
- P: personal bio page; prompt accessibility features; prompt chaining pattern (scaffold, style, interact, critique, refine, generate, branching chains); prompt elements (clarity, constraints, context, abstraction levels, testing and iteration); prompt engineering; prompt-friendly design; prompt library; prompt pitfalls (vagueness, conflicts, overreach, hidden state, verification); prompt revision patterns; prompts for core page elements (role and goal, landmarks, content model, accessibility constraints, non-requirements, validation, reusable template); prompts for HTML/CSS; prompt structure and format.
- R: responsive IoT marketing landing page; reusable component patterns.
- S: semantic footer; semantic homepage with AI; semantic HTML; semantic structure access (ARIA, color and contrast, forms, headings, images, keyboard, landmarks); Standard Generalized Markup Language (SGML); structured table.
- T: Tailwind CSS development; text-shadow; transitions and hover effects.
- U: UI blueprint; UI components; user events; user interfaces.
- V: Vercel; video embedding; visual effects; visual prompting; Visual Studio Code; VS Code extensions.
- W: WHATWG; World Wide Web.
- X: XHTML.
