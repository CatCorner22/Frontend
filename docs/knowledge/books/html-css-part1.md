# Prompting HTML and CSS for Frontend Development (part 1)

- **Title:** Prompting HTML and CSS for Frontend Development: Build Responsive Websites, Semantic Layouts, Accessible Interfaces, and Modern UI Components Faster with AI Prompt Engineering
- **Author:** Olatunde Adedeji
- **Year:** 2026 (first published May 2026, Orange Education Pvt Ltd, AVA)
- **Part covered:** source lines 1 to 5257: front matter, table of contents, chapters 1 to 5.

Ingested 2026-12-08 from the owner's copy; notes, not a copy of the text.

How to read these notes: each entry gives the heading, then what the section teaches, then its line range in the source file (`books/book2.txt`). Quotations are marked with quotation marks; everything else is paraphrase. Where the book contradicts itself or makes a claim these notes cannot support, a "Reader's note" says so. The book's own claims of "compliance" or "accessibility" are reported as the book's claims, not as facts about any output.

---

## Front matter (lines 1 to 1063)

### Cover, title page, copyright (lines 1 to 92)
The full title, the author (Olatunde Adedeji), the publisher (Orange Education Pvt Ltd, AVA, Delhi and London), first published May 2026, ISBN paperback 978-93-49887-45-9, e-book 978-93-49887-74-9. Standard rights reservation and no-warranty notice.

### Publisher offers (lines 93 to 165)
A free-e-book offer in exchange for an Amazon review, and one month of the publisher's SkillShelf course platform. Marketing only; no technical content.

### Code bundle and errata (lines 166 to 208)
The book's code and colour images live in a GitHub repository (`ava-orange-education/Prompting-HTML-and-CSS-for-Frontend-Development`); errata go to the publisher by email. Several later sections say "refer to GitHub" instead of printing the generated code.

### Dedication, about the author, about the technical reviewer, acknowledgements (lines 209 to 310)
The author is a full-stack engineer and AI solutions architect with over 15 years' experience (MERN, Python/Django). The technical reviewer is Dr. Sudin Baraokar, an AI and enterprise-architecture leader. The acknowledgements thank VS Code, GitHub, ChatGPT and GitHub Copilot as inspirations for the book's workflows. No technical content.

### Preface (lines 311 to 390)
The book treats AI as a development partner that needs direction, judgment and high standards, not as a shortcut. The skill it teaches: steering AI toward useful output and refining that output into production code. Goals: write effective prompts, generate semantic HTML, responsive CSS and reusable components, use visual prompting tools, refine AI output, deploy. It stresses that speed alone is not enough; clarity, usability and intent still matter. It then summarises all 13 chapters: (1) prompt-driven development and history; (2) tools (ChatGPT, Copilot, VS Code); (3) prompt engineering, few-shot, chaining; (4) core semantic HTML; (5) forms, tables, media; (6) CSS, Tailwind, Flexbox, Grid; (7) transitions, animations; (8) UI components; (9) case studies (fintech landing page, IoT dashboard); (10) visual prompting in Framer AI; (11) deployment with GitHub and Vercel; (12) fixing hallucinations, performance and accessibility; (13) clean code and a personal prompt library.

### Publisher notices (lines 391 to 427)
E-book upgrade, piracy reporting, call for authors, request for reviews. No technical content.

### Table of contents (lines 428 to 1063)
Lists every chapter and section heading for chapters 1 to 13. Chapters 6 to 13 fall outside this part; their headings are: (6) Styling basics, selectors, cascade and specificity, box model, Flexbox and Grid container and item properties, Tailwind, media queries; (7) transitions, hover states, micro-interactions, keyframes, shadows, gradients, filters; (8) component anatomy, navbar, footer, tokens and variants, button, card, form snippet, modal, accordion (WAI-ARIA disclosure), prompt templates; (9) UI blueprint, layout hierarchy, IoT marketing page, bio page, fintech page, IoT dashboard and their reviews; (10) Framer AI in ten steps, prompt-friendly habits, limits of AI design; (11) exporting, verifying assets, clean-up, GitHub, Vercel; (12) structural and styling hallucinations, prompt revision patterns, guardrails, budgets, self-checks, human versus AI; (13) clean code, prompt library, job market.

---

## Chapter 1: Introduction to Prompt-Driven Web Development (lines 1064 to 1627)

### Introduction (lines 1080 to 1087)
Defines the book's approach: prompt-first work that turns ideas into semantic, styled interfaces using large language models (LLMs: AI systems trained on large text collections) such as ChatGPT and GitHub Copilot. It traces web building from hand-written HTML/CSS through visual builders and low-code/no-code tools to AI-assisted work, and recasts the developer as an orchestrator of AI-assisted systems who guides results through prompts. Promised deliverables: UI blueprints, prompt workflows, production components.

### Structure (lines 1088 to 1113)
Lists the ten topics of the chapter.

### A Brief History of HTML and CSS (lines 1114 to 1119)
Frames HTML (structure) and CSS (presentation) as the base that later tools build on, and credits Tim Berners-Lee and Håkon Wium Lie with separating structure from style.

#### The Foundations beneath the Surface (lines 1120 to 1145)
Before the web, the Internet carried TCP/IP, FTP, Telnet and SMTP but had no web-like navigation. Precursors: Vannevar Bush's Memex (1945), Ted Nelson's "hypertext" and Project Xanadu (1960s), Douglas Engelbart's 1968 demo. Berners-Lee's ENQUIRE (1980, at CERN) stored information as nodes joined by typed, two-way links, an ancestor of linked-note tools such as Obsidian.

#### The Invention of the World Wide Web (1989–1991) (lines 1146 to 1155)
In 1989 Berners-Lee combined ENQUIRE's ideas with the Internet: documents addressed by URLs, served by HTTP, written in HTML. The first page went up in 1991 on a NeXT computer. The book quotes Berners-Lee: "The dream behind the Web is of a common information space in which we communicate by sharing information."

#### The First Markup for the Web (lines 1156 to 1175)
HTML came from SGML, simplified. The 1991 specification had 18 tags (headings, paragraphs, lists, links, inline images); its small size eased adoption. Mosaic (1993) started a browser race; Netscape and Internet Explorer added non-standard tags (`blink`, `marquee`, `font`) in the "browser wars". Berners-Lee founded the W3C in 1994 to set standards.

#### The Styling Revolution (lines 1176 to 1190)
Early pages faked layout with tables, inline fonts and spacer GIFs, which bloated code and hurt use by people with disabilities. Lie proposed CSS in 1994; it moved presentation into a central style sheet and introduced cascading priority for more specific rules. CSS1 (1996), CSS2 (1998: positioning, z-index, media types). Browser support was uneven until the Web Standards Project pushed for adherence.

#### HTML4, XHTML, and the Rise of Semantics (lines 1191 to 1194)
HTML 2.0 and 3.2 offered basic formatting. HTML4 (1997) added tables, forms, scripting, alt text and internationalisation. Developers then misused HTML for layout, undoing the separation of concerns. XHTML (1999) rewrote HTML as strict XML; pages broke too easily, which led to HTML5 and CSS3.

#### The Modern Web Emerges (lines 1195 to 1218)
WHATWG (Apple, Mozilla, Opera) evolved HTML in a backward-compatible way; HTML5 was finalised in 2014 with `audio`, `video`, `canvas`, SVG, semantic tags (`article`, `section`, `header`, `footer`) and web APIs. CSS3, released as modules, brought Flexbox, Grid, media queries, transitions, animations, transforms, custom properties (CSS variables) and `@font-face`. Component frameworks (React, Vue, Svelte) and CSS-in-JS libraries followed; Web Components (Shadow DOM, templates) promised encapsulated reusable units. AI tools that generate code from prompts still sit on top of HTML and CSS.

### The Rise of Low-Code and No-Code Tools (lines 1219 to 1226)
Low-code descends from Visual Basic, Delphi and PowerBuilder; Forrester named "low-code" in 2014; Bubble pursued no-code so domain experts could build web apps. The book introduces its own terms: "prompt-augmented low-code" and "prompt-assisted no-code", meaning visual building blocks plus natural-language prompts that generate or extend the HTML/CSS/JS for behaviour the visual builder lacks. An illustrative story: a law-firm partner builds an intake dashboard in Budibase in an afternoon with a little custom CSS. The section warns that moving building power to non-engineers demands new oversight.

#### Democratizing Creation and Collapsing Timelines (lines 1227 to 1230)
Organisations adopt low-code/no-code to clear backlogs and talent shortages; "citizen development" programmes give non-technical staff defined roles and reduce unapproved tool use. Reader's note: the book cites "recent studies" without naming them.

#### Visual Abstraction with HTML and CSS under the Hood (lines 1231 to 1238)
Visual builders still emit HTML, CSS and JavaScript (Webflow exports its code). Treating that output as a black box produces disorganised markup ("HTMLHell") that is hard to maintain, harms use by people with disabilities, and slows pages. Developers must check that exported markup keeps semantic structure, that custom CSS causes no regressions, and that needs of people with disabilities are designed in from the start. Proposed actions: pick one backlog item to try with low-code, pair a business user with an engineer, and set governance early.

### Overview of AI in Frontend Development (lines 1239 to 1242)
AI now acts as co-author, editor and validator. Two effects: learners climb faster, because a good prompt and its output work as a live lesson; experienced developers move from boilerplate to system coherence, performance and mentoring. Responsibility remains: output must be checked to be semantic, usable by people with disabilities, secure and consistent with the architecture.

#### Translating Intent to Interface (lines 1243 to 1250)
A plain-language description (for example a hero section with gradient, call to action, mobile-first) can yield semantic HTML, Flexbox or Grid CSS, alt-text suggestions and contrast checks. Models can follow conventions such as BEM class naming (Block__Element--Modifier), CSS custom properties, and light/dark variants. A story: a developer ("Michelle") prompts for a two-column comparison section plus signup form, then asks for a reduced-motion variant and dark theme, reviews it, and ships. The book quotes her: "AI did not replace my judgment." Reader's note: the 12% and 75% figures in the story are illustrative, not sourced.

#### Turning Design Intent into Actionable Markup (lines 1251 to 1282)
Four early prompting principles:
1. **Be specific.** Not "build a form" but a form with named fields, inline errors beneath invalid inputs, `aria-describedby` for help text, and a disabled submit until valid.
2. **Iterate.** Start with a base prompt, inspect, then add follow-ups (remove unused selectors; add a reduced-motion variant; stack columns on narrow screens).
3. **Anchor in context.** State conventions: utility class names, custom properties for colours, semantic elements (`section`, `h2`) over `div`.
4. **Chain prompts.** One pass for semantic HTML, the next for theming and reduced motion, a third for responsiveness and accessibility annotations.
Prompting is a dialogue: each output is feedback for the next input.

### Rethinking the Development Environment (lines 1283 to 1292)
In-editor assistants (Copilot, ChatGPT) suggest code and infer CSS from markup; they work best when given context (file history, naming conventions, surrounding code) and corrected selectively. Design-to-code tools such as Google's Stitch (announced at Google I/O 2025) turn text or sketches into UI variants with HTML/CSS. Recommended cycle: capture intent, generate by prompt, run a quick integrity review of semantics and accessibility, customise, then commit to version control ("prompt-iterate-validate").

### Challenges and Opportunities in AI-Driven Web Development (lines 1293 to 1298)
Introduces the sub-topics below.

#### Integrating AI into Markup and Styles (lines 1299 to 1388)
Legacy code (static templates, preprocessors, CSS-in-JS) may need refactoring to accept AI features. The book shows a pattern that loads AI-generated CSS from a remote URL through `<link>` with `onerror` disabling it, and AI-generated HTML through `<object>`, with an inline fallback style block and fallback content inside `<object>`. Stated risks: unstyled flashes, broken layouts, clashing class names when the service is slow, and leaking user data in prompts. Stated gains: restyling by changing a URL query, with fallbacks as a baseline. Reader's note: this pattern places a prompt in a URL and loads markup and styles from a remote service at run time; it conflicts with this repository's rule of no remote scripts or fonts and offers no integrity check. Record it as the book's idea, not as a practice to adopt.

#### Quality, Bias, and Explainability (lines 1389 to 1394)
Models carry the biases of their training data, which show up as default choices: trendy neon or dark palettes, headline-sized type scales, desktop spacing. These clash with brand rules and can harm readability. Example: an e-commerce widget paints product cards neon and oversizes text, truncating descriptions. Quick fix: send metadata restricting colours and font sizes. Better fix: attach a "style card" to each AI snippet listing the hue, saturation, font size, line height and spacing used, so outliers such as low contrast are visible; add a central prompt-tuning dashboard and one middleware layer that enforces style rules and logs every decision for audit.

#### Protecting Form Inputs and User-Generated Content (lines 1395 to 1400)
AI autocomplete and drafting features send typed data (names, addresses, notes) to external servers, risking logging and privacy-law breaches (GDPR, CCPA, HIPAA). Short-term: a proxy that strips or masks personal data (PII) before forwarding minimal context. Long-term: "hybrid inference": sensitive tasks on privately hosted models, less sensitive ones in the cloud; tokenise inputs in the browser with reversible placeholders; add end-to-end encryption, sanitisation and clear data-flow boundaries.

#### Caching Styles and Throttling Inference (lines 1401 to 1416)
Calling AI on every hover or resize adds about half a second and large costs (an example CMS saw a 300% cost rise until it cached by page slug, user ID and viewport width). Four actions: cache with smart keys on the client or a proxy; batch rapid UI events into one request; use small local models for common layouts and cloud LLMs for unusual ones; track cache hit rate, API use and median response time, and tune expiry times and thresholds from those numbers.

#### Tracing Broken Styles Back to the Model (lines 1417 to 1422)
Browser tools cannot show which prompt produced a bad snippet; a missing brace makes the browser drop a whole rule silently. Example: a 500 ms timeout truncated keyframes; raising it and retrying fixed a carousel. Practice: log each prompt, output, response time, HTTP status and a CSS validity check; set service-level objectives; alert on breaches; build dashboards that link each failure to prompt, model version and environment.

#### Talent and Skill Gaps (lines 1423 to 1428)
Without skill in prompting and in needs of people with disabilities, teams ship bloated nested code. Remedy: workshops that teach specifying breakpoints, semantic wrappers and ARIA; internal sandboxes that preview AI output with linting and accessibility warnings; editors that suggest prompt improvements (for example, missing alt attributes); a culture of prompt review.

### Why Use Prompts for HTML/CSS (lines 1429 to 1432)
Prompts let you describe intent in plain language instead of fighting nesting, class names and breakpoints. The book calls this a force multiplier, not a shortcut around craft. Learning loop: prompt for a structure, inspect, ask why tags were chosen, iterate.

#### How AI Helps with HTML and CSS (lines 1433 to 1442)
AI can produce semantic structures, breakpoint CSS and themes; refactor over-specific selectors; convert hard-coded values to CSS variables or BEM names; suggest fewer repaints; and flag missing labels, contrast failures and wrong heading order. Story: "Mabel" prompts for a product card with high-contrast mode and mobile stacking, then for BEM names and CSS variables, then for reduced motion. The book quotes her: "Prompts did not do the thinking for me". Reader's note: the 9% engagement figure is illustrative.

### The Changing Role of Developers (lines 1443 to 1446)
Developers become curators and enablers: building scaffolds, safe APIs and reusable extensions, handling integration and quality. AI can propose components but cannot replace human judgment on semantics, use by people with disabilities, security and architecture. The book promises checklists, review checkpoints, prompt templates and evaluation criteria for deciding when to accept, refactor or escalate.

### Who Should Read This Book (lines 1447 to 1450)
Beginners, mid-level developers, designers, product managers and tech leads; no machine-learning knowledge needed.

### How to Use This Book (lines 1451 to 1454)
Work through it hands-on using the Prompt–Refine–Validate (PRV) cycle: paste a prompt, review the HTML/CSS, adjust the prompt. Build a personal prompt catalogue; clone the companion repository; run accessibility checks; compare variants; use prompts to keep related components consistent.

### What Readers Will Build by the End (lines 1455 to 1458)
UI blueprints planned by prompt; three projects (personal bio page, fintech landing page, IoT dashboard layout); a component library (cards, forms, headers, comparison blocks) with CSS-variable themes; a PRV guardrail; Framer integration; a prompt-recipe catalogue that enforces naming conventions and design tokens.

### Conclusion (lines 1459 to 1462)
Recaps the chapter.

### Points to Remember (lines 1463 to 1486)
Prompt-driven development turns intent into semantic HTML; history from ENQUIRE to AI; prompt-augmented low/no-code; value comes from PRV plus human review; prompt with specificity, iteration, anchored conventions and chains (structure, theming, responsiveness, accessibility); keep guardrails (version control, reviews, accessibility checks); handle AI snippets safely (bias, PII, caching, telemetry); the developer's role grows toward curation and governance.

### Multiple Choice Questions and Answers (lines 1487 to 1585)
Seven questions. Answers: low-code/no-code paved the way for AI frontends; the core benefit is bridging design intent and code; AI can generate semantic HTML with breakpoints and ARIA; the role shifts to orchestrating and refining prompts; a deliverable is a prompt-recipe catalogue; PRV vets AI markup before it goes live; "prompt blueprints" are natural-language plans of UI structure before coding.

### Key Terms (lines 1586 to 1627)
Defines prompt-driven web development, PRV, prompt engineering, ENQUIRE, WWW, HTML and CSS, W3C/WaSP, WHATWG/HTML5, CSS3, semantic HTML, a11y/ARIA (ARIA: attributes that give assistive technology extra information), Web Components, design-to-code pipeline, bias and explainability, caching and throttling, AI telemetry, BEM/CSS variables.

---

## Chapter 2: Tools and Setup for Prompt-Based Development (lines 1628 to 2297)

### Introduction (lines 1644 to 1651)
Tools include both the workspace (editor, extensions, browsers) and AI collaborators. Metaphor: ChatGPT as a senior architect, Copilot as a fast intern. The chapter builds a small healthcare appointment page and teaches a prompt-first loop: structured spec in ChatGPT, iterate, let Copilot fill details inline, preview, test across devices, check accessibility and performance.

### Structure (lines 1652 to 1667)
Lists five topics.

### Setting up Your Development Environment (lines 1668 to 1671)
Defines a development environment as the combined tools and configuration used to create, test and refine code before release.

#### Installing Core Tools (lines 1672 to 1675)
A minimal kit worth installing even for HTML/CSS-only work.

#### Installing VS Code (lines 1676 to 1698)
Download, run the installer with defaults, launch. VS Code is the main editor. Reader's note: the figure caption says "Node.Js Download Page" though it shows VS Code, and the text expands IDE as "Independent Development Environment" (normally "Integrated").

#### Installing Node.js (lines 1699 to 1711)
Node gives live-preview servers, CSS linters and test runners even for HTML/CSS projects. Check with `node -v` and `npm -v`.

#### Git and GitHub (lines 1712 to 1747)
Git tracks changes; GitHub hosts them; GitHub Pages hosts static sites free. Install per platform (Windows installer, Homebrew, apt, dnf); set `user.name` and `user.email` once. Browsers: develop in Chrome (DevTools, Lighthouse audits of performance, accessibility and SEO, Device Toolbar) but always also test in Firefox (strong Grid/Flexbox inspectors) or Safari (iOS/macOS issues), because rendering engines differ. Tip: on Windows, enable WSL.

### Setting up a Minimal Project Scaffold (lines 1748 to 1846)
Keep one reusable folder ("prompt playground") so AI prompts always see the same structure. Steps: create a folder; add `index.html`, `styles.css`, `script.js`, `.editorconfig`, `.prettierrc`, `.stylelintrc.json`, `package.json`; run `npm init -y` and add scripts `dev` (live-server, no browser popup), `format` (Prettier), `lint:css` (Stylelint), `test:ui` (Playwright); install those as dev dependencies. Config: Prettier with single quotes, 2-space tabs, 100-character lines; Stylelint extending the standard config plus `color-no-invalid-hex`; EditorConfig with LF line endings and a final newline. Purpose: lint and format rules make AI output fit the house style from the start. Reader's note: the printed `lint:css` script lacks a space (`npxstylelint`), and the dependency list omits `stylelint-config-standard`.

### Getting VS Code Extensions Installed (lines 1847 to 1929)
Install a few extensions, not all: Copilot and Copilot Chat (inline completions and in-editor answers), Prettier (format on save), Stylelint (real-time CSS linting), HTMLHint (missing alt text, deprecated tags, bad nesting), Live Server (auto-refresh), Auto Rename Tag (keeps tag pairs in sync), CSS Peek (jump from class to rule), Color Highlight (swatches next to colour values), GitLens (line-level blame and diffs for reviewing AI changes), Error Lens (inline warnings). Settings: format on save, Stylelint fix-all on save, inline suggestions on, LF line endings, Prettier single quotes and width 100. Test with Live Server or `npm run dev` at `127.0.0.1:5500`. Introduces a "prompt, paste, save, verify" approach.

### Using ChatGPT for Frontend Development (lines 1930 to 1935)
Copilot is strongest at inline completions; ChatGPT at reasoning across the whole task: planning components, fixing layout quirks, organised HTML/CSS.

#### Architectural Guidance (lines 1936 to 1973)
Treat ChatGPT as an interface architect that offers rationale, alternatives and trade-offs. Begin with a constraint-rich spec. The book's seed-prompt template: a role (senior frontend developer); context (page or component, audience and brand tone); constraints (no frameworks, mobile-first from 320px, CSS variables, BEM, container queries where useful, WCAG AA contrast and keyboard navigation, CSS under about 200 lines); deliverables (one HTML file with external `styles.css`, plus a short checklist confirming responsiveness and accessibility). Why it works: role framing improves architectural choices; context adapts tone and structure; constraints prevent bloat; a deliverables list controls format. The book says "AI thrives better when you give it a box to work inside." Tip: save the template and reuse it as every project's seed prompt.

### Optimizing Development with GitHub Copilot (lines 1974 to 1988)
"Big moves" (structure, semantics, accessibility strategy) go to ChatGPT; "micro moves" (expanding CSS rules, repeating fragments, state variants, small docs, small refactors) go to Copilot. Technique: a file-scope intent comment at the top of `styles.css` (for example: BEM naming; CSS variables; prefer `@container`; respect `prefers-reduced-motion`; low specificity; no `!important`) steers suggestions toward `var(--brand)` and container queries. Note: switch Copilot off during major refactors until the new structure settles.

### Improving Workflow with Visual Studio Code Extensions (lines 1989 to 1996)
Restates the role of each extension as a safety net linking strategy and execution: Prettier as silent formatter, Stylelint guarding against invalid properties and specificity creep, HTMLHint validating ChatGPT scaffolds, Live Server for instant feedback, GitLens and Error Lens for auditing AI contributions.

### Previewing, Testing AI-Generated HTML and CSS (lines 1997 to 2079)
Rule: treat AI output as a hypothesis; render it, test responsiveness, semantics and accessibility before polishing visuals; keep the loop tight (preview, test, fix, repeat). Example prompt for a "Healthworx" appointment page: plain HTML and CSS only, no sidebar or legal footer, three CSS-only radio-based tabs reachable by keyboard with visible `:focus-visible`, mobile-first from 320px, `main`/`header`/`section` and a skip link, non-clickable `<time>` slots, CSS variables, BEM, low specificity, no `!important`, WCAG AA contrast, system fonts, about 200 lines of CSS with an intent header comment, deliverables limited to two files. Baseline checks in Chrome DevTools: Console shows no 404 for `styles.css`; open the stylesheet in Sources and look for parse errors; Device Toolbar at 320, 768 and 1200 px; use the accessibility panel for landmarks and headings and the contrast checker. Reader's note: the conclusion and quiz mention the Coverage panel, minimal diffs, PII warnings and golden breakpoints 375/1024 that the body does not teach.

### Conclusion (lines 2080 to 2085)
Recaps; claims the chapter taught trimming unused CSS via the Coverage panel (not in the body).

### Points to Remember (lines 2086 to 2103)
ChatGPT for big moves (new components, audits, large refactors, tests); Copilot for micro moves; spec-first prompts with role, constraints, deliverables; keep a minimal scaffold; intent comments; live preview with Device Toolbar at "golden breakpoints" 320/375/768/1024/1200 px; Coverage panel finds unused CSS/JS.

### Multiple Choice Questions and Answers (lines 2104 to 2267)
Twelve questions. Points taught by the answers: ChatGPT suits generating a new responsive component; Live Server gives real-time preview; an intent comment tells Copilot the house rules; a CSS line cap stops verbose styling; Coverage finds unused rules; 640 px is not a golden breakpoint; Auto Rename Tag syncs tags; a common AI failure is bloated, generic selectors; never paste secrets or PII into AI chats, because it may expose them; `prefers-reduced-motion` honours the operating-system setting; minimal diffs keep unrelated working code intact; Prettier's `singleQuote: true`. Reader's note: the answer key lists 13 letters for 12 questions; the letters from question 6 onward are offset and do not match the options (for example Q6's correct option is d, which the key gives at position 7).

### Key Terms (lines 2268 to 2297)
Spec-first prompt, minimal diff (only the lines that change), BEM, container queries (styles based on the containing element's size), intent comment, golden breakpoints, Lighthouse, Coverage tab, `prefers-reduced-motion`, Live Server, Error Lens.

---

## Chapter 3: Prompt Engineering for HTML and CSS (lines 2298 to 3568)

### Introduction (lines 2314 to 2319)
A prompt is a specification; its quality sets the code's semantic correctness, accessibility, responsiveness, maintainability and performance. Encode audience, brand, constraints, standards and acceptance criteria. Treat prompt design like code: versioned, reviewable, precise. Control drift with unified diffs (a patch format showing only changed lines). Guide the AI like a junior engineer: structure first, style second, minimal ARIA, success proven by a rubric. Mentions a "C.R.A.F.T.E.D." framework and WCAG 2.2 AA audits. Reader's note: the body never explains C.R.A.F.T.E.D.; it appears only in the summary lists, while the body teaches a different seven-part scaffold (R-G-C-S-A-O-V).

### Structure (lines 2320 to 2339)
Lists seven topics.

### Prompt Engineering for HTML and CSS (lines 2340 to 2349)
Defines prompt engineering as setting context, intent, constraints and examples to steer LLMs toward accurate, reliable, safe output. It is an art (word choice, tone) and a science (testing and refining methodically). Figure: ChatGPT producing a login form.

#### Shifting from Commands to Conversations (lines 2350 to 2361)
A prompt was once a terminal cursor taking literal commands; now it can be a paragraph, a dialogue or examples. Analogy: HTML gives structure and prompts set role and frame; CSS gives style and prompts set tone and detail. As a browser guesses at unclear markup, a model guesses at vague prompts and may hallucinate (invent content).

#### Structure and Reliability (lines 2362 to 2631)
Small wording changes shift results greatly. "HTML for a form" yields something minimal; "semantic HTML5 for a form with ARIA labels and accessibility best practices" yields a richer form. The printed output shows: a form named by its heading via `aria-labelledby`; a required-fields hint; a hidden error summary (`role="alert"`, `tabindex="-1"`) listing links to failing fields; `fieldset`/`legend` groups; explicit `label for`; asterisks hidden from screen readers with `aria-hidden`; `autocomplete` tokens (given-name, family-name, email, tel, country-name); `inputmode`; hints and errors joined by `aria-describedby`; a radio group in a fieldset; a required terms checkbox; a polite live region (`role="status"`) for async messages; submit and reset buttons. The book's note: "If a human junior dev would need more details, your AI likely does, too."

### What Makes a Good Prompt (lines 2632 to 2637)
Frontend work is visual, structured and sensitive to ambiguity, so it shows clearly what separates weak from strong prompts.

#### Clarity in Prompts (lines 2638 to 2647)
Be explicit. Weak: "a webpage with some text and colors". Strong: names the headline text, centring, background `#121212`, white text, sans-serif font, a teal `#00bfa5` button that changes colour on hover. Specifying content, structure, style and interaction reduces guessing.

#### Contextualizing Prompts with Information (lines 2648 to 2663)
Say where an element goes, what role it serves and how it behaves. Weak: "Add a navigation bar." Strong: a horizontal bar at the top of the existing portfolio page, with Home, Projects, Contact links, Flexbox layout, colour change on hover.

#### Adding Constraints (lines 2664 to 2667)
Constraints are limits that keep output focused (design language, layout system, palette). HTML and CSS are themselves languages of constraint; prompts should be too. Without them, "a landing page" yields unpredictable output.

#### Testing and Iteration (lines 2668 to 2671)
Rarely right first time; test, evaluate, refine, as when debugging a layout across browsers. Think of prompting as debugging, not ordering a pizza.

#### Abstraction Levels in Prompt Engineering (lines 2672 to 2675)
High-level prompts (a modern blog layout with header, sidebar, articles) give the model creative freedom; low-level prompts (Grid with full-width header, 25% sidebar, 75% main, set padding and type) dictate details. Choose the level, as with wireframes versus fine adjustments.

### Prompt Structure and Formatting (lines 2676 to 2747)
Make prompts scannable, consistent and machine-friendly. Seven-part scaffold, in this order: **Role** (persona), **Goal** (what success looks like), **Context** (constraints, prior work, assets, audience), **Specs** (exact requirements and acceptance criteria), **Accessibility** (non-negotiables, plus performance), **Output** (file format, structure, naming, length), **Verification** (checks, tests or self-review rubric). Drop irrelevant parts but keep the order. Worked example for a SaaS pricing section: senior front-end engineer; dark slate palette and system-ui font; B2B, professional tone; 3 cards on desktop, 2 at 900 px or less, 1 at 600 px or less; each card has name, price, feature list, CTA; Grid, max width 1100 px, 1rem gap, .75rem radius; slight lift on hover; focus-visible styles; semantic `section`, `article`, `h3`, `ul`, `button`; WCAG AA contrast; 44 px tap targets; working skip link; no motion under `prefers-reduced-motion`; one self-contained HTML file with embedded style, no libraries; verify breakpoints are CSS-only, keyboard reach and visible focus, and explain Grid versus Flex in 3 bullets.

### Few-Shot Prompting (lines 2748 to 2851)
Few-shot prompting means showing input-to-output examples before the real task, to fix naming (`.btn` versus `.cta`), layout strategy and accessibility habits. Zero-shot prompting (direct instruction only) risks inconsistent style and missed accessibility. Recipe: **Instruction** (the goal), **Examples** (1 to 3 input-to-output pairs), **Task** (the new input). The printed example shows a `.btn` with padding, radius, `var(--accent)`, a hover lift and a `:focus-visible` outline, and a `.hero` with Grid centring and `clamp()` heading size, then asks for a card in the same style. Five strategies: keep examples short (one button, one hero, one field); show your naming conventions consistently; build accessibility into examples (focus-visible, semantic tags) so the model repeats it; format consistently (models copy indentation and fences); mix descriptive and functional inputs.

### Prompt Chaining Techniques (lines 2852 to 2881)
Prompt chaining splits a complex request into connected prompts, each with one goal, mirroring scaffold-then-style-then-refine. Asking for semantics, layout, design and accessibility at once leads to omissions. Patterns named: Scaffold-Style-Interact; Generate-Critique-Refine (the model reviews its own output); Explain-Generate (approach first, then code); few-shot plus chain; branching chains (parallel subtasks merged later). Example chain replacing "build me a complete website": semantic skeleton; layout CSS; tokens and theming; interactions (hover, focus, responsive); review and document limits.

#### Scaffold - Style - Interact Approach (lines 2882 to 2919)
"Frame first, paint later, appliances last." Task 1: semantic HTML for a 3-plan pricing section, `article` per plan, no CSS. Task 2: Grid layout, 3/2/1 columns at 900 and 600 px, 1rem gap, 1100 px max width. Task 3: tokens, colours, hover and focus states, radius, reusing earlier tokens.

#### Generate Critique and Refine Approach (lines 2920 to 2937)
Generate a login form with CSS; ask for 3 accessibility or performance issues; ask to fix them while keeping the design. The AI becomes author and reviewer.

#### Explain – Generate Prompt Chaining Approach (lines 2938 to 2953)
First ask for 3 bullets on how to build a responsive Grid gallery (breakpoints, `object-fit`, hover); then ask for the code just described. Keeps the solution intentional.

#### Few-Shot + Chain (lines 2954 to 2971)
Give few-shot examples (button, card); scaffold gallery HTML; style with tokens; refine for accessibility. Teaches style first, then builds step by step.

#### Branching Chains (lines 2972 to 3007)
Example: a modal. Step 1 semantic HTML; step 2a layout CSS (centring, dimming overlay, radius) in parallel with step 2b theming CSS (dark tokens, button styles); step 3 merge into one file.

### Avoiding Prompt Mistakes (lines 3008 to 3011)
Five pitfalls, avoided by systematic prompting.

#### Vagueness (lines 3012 to 3057)
"Make a portfolio webpage" yields unwanted CSS/JS, unclear sections, generic copy, missing meta tags and accessibility, and extra prose. The rewrite: return only one code block of valid HTML; goal stated; `header`/`main`/`footer`; nav anchors to `#about`, `#projects`, `#contact`; about, three project `article`s, contact `mailto`; one `h1`, logical heading order, alt text, landmarks; `<title>` up to 60 characters, meta description about 155, viewport meta; no style, script, inline styles or comments; no lorem ipsum.

#### Conflicts (lines 3058 to 3133)
Incompatible asks force the model to guess which rule to break. Patterns: tech bans versus features (HTML-only but a responsive grid and modal; no frameworks but Tailwind; no external assets but Google Fonts); format versus narration (only HTML, but explain); structure versus semantics (one `h1` versus an `h1` per section). Fix: a **priority ladder** (output format, then tech constraints, then structure, then content, then aesthetics); **conflict rules** (if a feature needs banned tech, use the closest allowed alternative, such as `<details>/<summary>` for accordion or modal content; otherwise follow the higher priority or stricter rule); hard bans; a tight deliverable.

#### Overreach (lines 3134 to 3207)
Asking for everything at once (site, modal, copy, WCAG AA, SEO, explanations) produces bloated, error-prone output. The six-step replacement: (1) lock the spec as JSON only (title, meta description, sections, nav order, accessibility rules, SEO rules, constraints); (2) draft copy as JSON; (3) generate the HTML wireframe from both JSON files, structure only; (4) audit against quick accessibility and SEO checks, returning at most 12 findings with "Fix:" actions and no code; (5) regenerate applying only approved fixes; (6) acceptance gate returning PASS or FAIL with 3 to 5 reasons.

#### Hidden State (lines 3208 to 3243)
Earlier chat messages bias later output and cause drift. Remedies: say "Treat this as a new, independent task. Use only the instructions in THIS message."; restate constraints verbatim; add a priority ladder; require an **echo check** (the model first restates the constraints as a small JSON object, and writes HTML only if that echo is right). Better still, start a new conversation with a standard reset, constraints and output contract.

#### No Verifiability (lines 3244 to 3265)
Without a checklist, output cannot be judged. Include an acceptance checklist (output format; doctype, head, meta; mobile and SEO; tech bans; landmarks, `aria-label`, alt text; link and reference integrity) and a strict pass/fail gate. Add search-style micro-tests: scan for `<style>`, `<script>`, `style=`, `http(s)://`; count exactly one `h1`; confirm each nav target ID exists; measure title (60 or fewer characters) and description (155 or fewer); any failure marks the document FAIL with reasons.

### Debugging Prompts with AI (lines 3266 to 3325)
Treat the prompt like code: reproduce, isolate, fix, prevent. **Step 1, minimal reproduction:** ask for the smallest snippet that still shows the bug (for example a card overflowing at 360 px, no icons or animation). **Step 2, isolation and ablation:** ask for a diff that removes parts (all transforms and transitions) to see whether the bug remains. **Step 3, constraint re-statement:** chats drift, so restate the exact spec or start a fresh thread (width 300 px, padding 20 px, border, 16 px type, 360 px breakpoint). **Step 4, verification layer:** have the model write a short checklist that checks each requirement.

### Conclusion (lines 3326 to 3331)
Recaps: encode context, role, standards, acceptance criteria; prioritise semantics and accessibility; use tokens and diffs; avoid the five mistakes; debug by reduction and verification.

### Points to Remember (lines 3332 to 3355)
Prompts are specifications; clarity over cleverness. C.R.A.F.T.E.D. is listed as Context, Role, Acceptance, Format, Tone/Tactics, Examples, Done-definition. Design with semantics and WCAG 2.2 AA, keep ARIA minimal. Control output with code fences, section order, file blocks. Specify breakpoints and mobile-first. CSS hygiene: tokens, no inline styles, predictable names. Use few-shot sparingly. Chain: spec, code, critique, fix, finalise. Prevent drift with unified diffs. Add self-checks and rubrics.

### Multiple Choice Questions and Answers (lines 3356 to 3530)
Points taught by the questions: acceptance criteria make success verifiable; "apply only these changes as a unified diff" prevents uncontrolled rewrites; `<main>` marks the main content; few-shot examples should be short and pattern-focused; inline styles are an anti-pattern to forbid; add ARIA roles only when HTML cannot express the meaning; visible focus states that do not rely on colour alone support accessibility; critique follows the first draft; the Format clause controls structure and verbosity; prompt bisection isolates a failing instruction; 320/375 signals mobile-first (the key gives a, the 1280-down set, which does not fit the question); CSS variables for colour and spacing tokens keep CSS maintainable. Reader's note: the answer key does not line up with several questions (for example it gives c for the unified-diff question but also c for the `<main>` question and b for "short and pattern focused"); treat the key as unreliable.

### Key Terms (lines 3531 to 3568)
Prompt engineering, C.R.A.F.T.E.D., few-shot, prompt chaining, acceptance criteria (for example landmarks present, contrast at least 4.5:1), semantic HTML, WCAG 2.2 AA, ARIA (minimal), output control, unified diff, token-first CSS (design tokens as variables for colour, spacing, radius), landmarks, focus-visible, mobile-first, anti-pattern (inline styles, unnecessary ARIA, fixed heights for layout).

---

## Chapter 4: Core HTML with AI Assistance (lines 3569 to 4582)

### Introduction (lines 3585 to 3592)
Builds a workflow for page structure with semantic HTML, using AI as collaborator, then checking the result with accessibility reviews and checklists. Goals: choose the right element per region; map content to an H1-H2-H3 outline; one page-level H1; distinguish multiple navs with `aria-label`; labelled form controls; visible skip link; separate semantics from layout (Grid/Flexbox); test keyboard flow and contrast; refactor div-heavy pages.

### Structure (lines 3593 to 3608)
Lists five topics.

### Understanding Semantic HTML and Layout Structure (lines 3609 to 3714)
Semantic HTML follows the meaning and structure of content, not its look. It makes structure clear to browsers, assistive technology (screen readers, voice control, switch devices) and search engines, and helps teams. Typical layout: site header, primary nav, one main, optional asides, footer. Per element:
- **`header`**: branding, global actions, top intro; may appear at page level and inside sections or articles. Example with logo link and a `form role="search"`.
- **`nav`**: major link sets; if more than one, give each an `aria-label` (Primary, Footer) so screen readers can tell them apart; links in `ul`/`li`.
- **`main`**: the page's unique content, exactly one per page, and the target of a skip link (`href="#main"` to `main id="main"`).
- **`section`**: a thematic group with a visible heading; not a generic wrapper; may be named by `aria-labelledby` pointing to its heading.
- **`article`**: content that stands alone (post, product card, news item, forum post), usually with its own heading and metadata.
- **`aside`**: complementary content (related links, tips, promos); screen readers announce it as complementary.
- **`footer`**: closing information (contact, copyright, small print, secondary nav labelled "Footer"); can also sit inside an article.
Reader's note: two printed snippets have typos (`<imgsrc=`, an unclosed `</section`).

### Prompting for Core Page Elements (lines 3715 to 3718)
There is no magic phrase, but a clear structure reliably yields clean semantic markup. Speak to the AI as a frontend architect would.

#### Why Targeting Core Elements Matters (lines 3719 to 3742)
Core elements create the document outline, give assistive technology its structure, and reduce the ARIA needed. Naming them in the prompt stops "div soup" (excess, meaningless `div`s that harm navigation and maintenance). A strong prompt answers six questions: role and goal; required landmarks; content model; accessibility constraints; non-requirements; validation.

#### Role and Goal (lines 3743 to 3750)
Say who the AI is and what it delivers, for example a front-end architect producing a semantic scaffold for a small-business homepage. Vague requests ("Make a homepage") invite extra libraries, frameworks and decorative markup.

#### Required Landmarks (lines 3751 to 3754)
List them so none are skipped: `header`, `nav[aria-label="Primary"]`, `main`, `footer`, one `aside` inside `main`, and a visible skip link (critical for keyboard users). Multiple navs each need a distinct name (Primary, Footer, Utility).

#### Content Model (lines 3755 to 3758)
One page-level `h1` in `main`; `h2` for subsections; every section has a visible heading. Screen reader users navigate by the heading outline; an unheaded section becomes anonymous.

#### Accessibility Constraints (lines 3759 to 3762)
Put them in the prompt to avoid rework: visible focus styles; tab order following DOM order; reduced-motion handling; `aria-describedby` linking help and errors to fields; `aria-label` on multiple navs; `role="search"` on site search.

#### Non-Requirements (lines 3763 to 3776)
State what you do not want: no inline styles (they hide specificity problems), no framework classes (add later by choice, not by accident), minimal placeholder text (bulk hides the real structure).

#### Validation (lines 3777 to 3796)
Ask the AI to help check the result and to add HTML comments explaining each element choice, which exposes invented attributes, non-standard ARIA and other hallucinations. Example prompt: a marketing homepage scaffold with skip link, header with logo and utility nav, primary nav, main with hero `h1`, features and testimonials sections with `h2`, a newsletter form separate from a `form role="search"`, one aside inside main, a footer, `aria-label` where needed, no CSS/JS, no inline styles, no framework classes, minimal placeholder text, explanatory comments.

#### Turning Structure into a Reusable Prompt Template (lines 3797 to 3882)
A fill-in template: role (front-end architect) and page type; landmarks (skip link to `#main`, header with branding and `nav[aria-label="Utility"]`, `nav[aria-label="Primary"]`, main with listed sections, one aside inside main, footer with secondary nav and address); content model (one `h1` in main, `h2` sections, optional `h3`, every section headed); accessibility (`aria-label` on multiple navs, meaningful alt text, search as `form role="search"`, newsletter as a labelled standard form, labels and `aria-describedby`); non-requirements (no CSS, JS, inline styles, framework classes; minimal placeholder); validation (explanatory comments; pass the checklist). Variation A, a service business (phone link, services, pricing, reviews, FAQ with disclosure controls, opening hours aside). Variation B, a conference (speakers as article cards, schedule, call for papers, travel aside, code of conduct and accessibility statement in footer). Advice: keep templates versioned so improvements accumulate.

### Creating a Logical Content Outline (lines 3883 to 4136)
Map information architecture (the organisation of content into a hierarchy) to headings and sections, using a fictional "Oupex Bikes" homepage: `h1` with value proposition and CTA; `h2` Featured Models with an `article` per bike (name, price, specs); `h2` Why Choose Oupex as a list; `h2` Stories From Riders as `article`s or `figure`s with quotes (`blockquote`, `cite`); `h2` Latest Insights as a link list; `h2` Stay in the Loop with a labelled email form; an `aside` with store hours, support links, phone; a `footer` with nav, `address`, social links, `small` copyright. Rules of thumb: one `h1`, then `h2` per major section; every section needs a heading because screen readers build a table of contents from them; `article` for units that make sense alone. Reader's note: one list item says "Acme Bikes" instead of Oupex, the printed footer nav lacks the `aria-label` the chapter requires elsewhere, and the social links carry an `aria-label` that only repeats their visible text.

### Scaffolding a Semantic Homepage with AI (lines 4137 to 4182)
AI does well at rule-bound tasks such as semantic markup. A three-prompt sequence for "Oupex & Co.": (1) header and primary nav, HTML only, `aria-label` on nav, the single `h1` lives in `main`, not the header; (2) convert an outline (header, hero with title and CTA, 3 services, 2 testimonials, footer with contact and social) into semantic HTML with one `main`, correct heading order, explicit landmarks, `aria-label`s on multiple navs; (3) accessibility audit: confirm one `main`, heading order, clear link purpose, alt text coverage, and return a bullet list of issues plus a minimal diff of corrected lines only. Expected audit catches: duplicate `main`, misplaced `h1`, ambiguous links, missing alt text, unclear `aria-label`s. Defines a diff as a text summary of what was removed and added between versions.

### Making Semantic Structure Accessible (lines 4183 to 4186)
Semantic structure gives a consistent framework that people with disabilities rely on; the subsections list key points.

#### Headings (lines 4187 to 4204)
One page-level `h1`; levels in order without skipping; never use headings only for visual size.

#### Landmarks (lines 4205 to 4258)
Use `header`, `nav`, `main`, `footer`; always include `main`; distinguish navs with `aria-label` ("Primary Navigation", "Footer Navigation"). Make the skip link the first focusable element, pointing to `#main`, so users can bypass repeated navigation.

#### Images (lines 4259 to 4266)
Concise `alt` for informative images; empty `alt=""` for decorative ones.

#### Forms (lines 4267 to 4276)
Associate labels with `label for` or `aria-labelledby`; mark required inputs; tie error messages to fields with `aria-describedby`.

#### ARIA (lines 4277 to 4290)
Prefer native elements, which carry built-in semantics; use ARIA roles and states only when no native element achieves the result, because ARIA adds maintenance and testing. Example where ARIA is right: `role="search"` on the site-wide search form (with a real label).

#### Keyboard Navigation (lines 4291 to 4310)
Three practices: DOM order must be logical and match visual order, since it sets focus order; give `:focus` a visible style (example: 2 px solid blue outline); avoid `tabindex` above 0, which jumps the natural order, confuses keyboard users and makes screen readers announce things out of order; fix order in the DOM and arrange visually with CSS.

#### Color and Contrast (lines 4311 to 4316)
Never convey meaning by colour alone (for example red/green for error/success); add text labels or icons for people with colour-vision deficiency or low vision. Contrast: the book cites WCAG 2.1 minimums of 4.5:1 for normal text and 3:1 for large text (18 pt or larger); check with a contrast analyser; generate palettes with online tools. Reader's note: WCAG's large-text threshold is 18 pt, or 14 pt bold; the book omits the bold case.

### Conclusion (lines 4317 to 4322)
Semantic HTML is the application's backbone; AI can scaffold it efficiently when prompted for core elements.

### Points to Remember (lines 4323 to 4372)
Semantics first, CSS later. Landmarks define regions; `section` groups topics; `article` stands alone; every section gets a heading. Skip link first, targeting `#main`; exactly one `main`; one `h1` inside `main`; `h2` and `h3` with no skipping. Distinguish navs with `aria-label`. Prefer native elements; ARIA only for gaps (for example `role="search"`). Label every control; join help and errors with `aria-describedby`; mark required inputs. Logical DOM/tab order, visible focus, no positive `tabindex`. Contrast 4.5:1 body, 3:1 large; not colour alone. State non-requirements in prompts. Validate AI output with explanatory comments; watch for invented attributes and non-standard ARIA. `aside` is complementary; headers and footers may be page- or section-level. Separate semantics from layout. Refactor div soup. Treat prompts as mini-specs. Keep site search in its own `form role="search"`.

### Multiple Choice Questions and Answers (lines 4373 to 4536)
Points taught: `main` for unique content; `nav` for site menus; one `h1` then descend; `article` for a standalone blog preview; ARIA only when no native element exists; skip link to `#main`; `aside` for tangential content; distinguish navs by `aria-label`; `form role="search"` labels a search landmark; `address` holds contact details; semantic elements for meaning and Grid/Flexbox for layout; `main > article + aside` for an article with related links. The key matches these.

### Key Terms (lines 4537 to 4582)
Semantic HTML, landmarks, section, article, aside, skip link, heading hierarchy, ARIA (`aria-label`, `aria-labelledby`, `aria-describedby`), `role="search"`, div soup, content model, accessibility audit (one `main`, heading order, link purpose, alt text, labels, ARIA use), contrast ratio, logical DOM order, `:focus` styles, `tabindex` (avoid positive values; use only 0 or -1 where appropriate), information architecture, prompt as specification, diff.

---

## Chapter 5: Content-Specific HTML with AI (lines 4583 to 5246)

### Introduction (lines 4599 to 4606)
The gap between a design that looks good in a screenshot and one ready for production lies in how prompts are written and outputs checked. Covers forms, data tables, media and external embeds, with accessibility, performance and security first. Promises a contact form with validation, keyboard support, autocomplete tokens and inline errors; a sortable, CSV-exportable table with `caption`, `thead`, `tbody`, `tfoot`, `th scope`; a responsive `picture` image with `srcset` and `sizes`; a captioned video with transcript. Reader's note: the chapter body never shows `picture`, `srcset`, `sizes` or sorting.

### Structure (lines 4607 to 4622)
Lists five topics.

### Generating Forms with AI (lines 4623 to 4626)
Claims AI is changing form generation across healthcare, finance, customer service, education and manufacturing, with templates, automated coding and accessibility support. Reader's note: these are general claims without sources.

#### Understanding the Minimum Viable Structure (lines 4627 to 4796)
Forms are where users share sensitive data and where accessibility and validation flaws do the most harm. First prompt (a contact form in pure HTML5 with minimal inline CSS): `fieldset`/`legend` grouping; `label for` on every control; semantic input types; `main` and one `h1`; hints in `small` elements joined by `aria-describedby`; `required` plus a visual asterisk; buttons with accessible names and visible focus; logical tab order and full keyboard use; native validation only (`required`, `min`, `max`, `pattern`, `inputmode`, `autocomplete`); explicit Submit and Reset; consistent styling of inputs, errors and focus; no JavaScript; sections for contact details, inquiry details (reason, team size, date), message, preferred contact method (radio), consent (checkbox). Critique: detailed prompts can become rigid; balance must-haves with room for the model. Six improvements:
1. State the output format exactly (one full HTML5 file with `html`, `head`, `body`, inline style) so the model does not return a fragment.
2. Name WCAG 2.1 AA for fields, labels, focus and contrast; require `aria-describedby` for hints and error placeholders.
3. Ask for `<p class="error-text">` placeholders next to fields so JavaScript can be added later.
4. Require the form to keep working if CSS fails or is disabled (progressive enhancement: core function first, extras layered on).
5. Group requirements under headings (Structure, Accessibility, Validation, Usability, Output) so nothing is missed.
6. Ask for a short explanation of how accessibility is achieved, to make output auditable.
The improved prompt combines all six and ends with a 3 to 4 sentence explanation. Reader's note: the improved prompt says "Ensure WCAG 2.1 AA compliance"; by this repository's rules that wording is an instruction to the model, not a result anyone has checked.

### Creating Structured Tables for Data Presentation (lines 4797 to 4800)
Tables remain the clearest way to show structured data despite charts and dashboards, but are easy to misuse: a spreadsheet pasted into `div`s fails on small screens and for assistive technology. Treat tables as data with relationships.

#### The Impact of Structure on Usability (lines 4801 to 4868)
Each header describes a row or column; each cell is read in that context. Without structure, screen readers cannot announce cells meaningfully and sighted users cannot match headers to values. Good structure lets screen readers announce the right headers per cell, lets tables adapt to small screens, eases later changes, and gives predictable patterns (`thead`, `tbody`, `tfoot`). The reusable table prompt asks for: a `caption` describing the dataset and a short summary paragraph linked by `aria-describedby`; `thead`, `tbody`, `tfoot`; one grouped header row with `scope="colgroup"`; `scope="col"` and `scope="row"`; `id` on `th` and `headers` on `td` where needed; a `.table-wrap` container with `overflow-x: auto` for small screens; good contrast and focus outlines; numbers right-aligned with a `.num` class; units only in header cells; a "Download CSV" link using `download` and a `data:text/csv` URI matching the table, with no JavaScript; neutral colours and rounded wrapper; a sample dataset of three projects with totals in `tfoot`; one complete HTML document with inline style. Reader's note: the sample's totals row gives average latency 152 ms, and the three values (112, 265, 78) average to about 151.7 ms; the SLA "average" 99.95% equals the rounded mean, so the row mixes a sum and averages.

### Embedding Media (lines 4869 to 4882)
Media embedding adds images (`img`), video (`video`) and audio (`audio`). Embedding without alternatives excludes people using assistive technology. `alt` gives a short description that screen readers announce. AI can suggest alt text, produce captions and transcripts from video, and refine descriptions with natural-language processing, but these tools "should complement, and not replace, human oversight."

### Embedding Images, Videos, and External Media (lines 4883 to 4886)
HTML5 offers `img`, `video`, `audio` and `iframe`; alternatives (alt text, captions, transcripts, titles) make them usable by everyone.

#### Accessible Image Embedding (lines 4887 to 4902)
`src` is the path; `alt` describes the image for screen readers and when it fails to load. Decorative images get `alt=""`. Set `width` and `height` to reserve space and prevent layout shift. For charts and diagrams, give a short `alt` and link a longer description with `aria-describedby` (the example points to a `hidden` paragraph).

#### Accessible Video Embedding (lines 4903 to 4918)
`controls` gives play, pause and volume; several `source` elements give format fallbacks (mp4, webm, ogg); `track` adds WebVTT captions or subtitles; fallback text serves old browsers. Practices: add a captions or subtitles track; put a transcript below the player; do not autoplay with sound. Reader's note: the example uses `kind="subtitles"`; the quiz answer prefers `kind="captions"`, which is the kind meant for deaf and hard-of-hearing viewers because it includes sound cues.

#### Accessible Audio Embedding (lines 4919 to 4952)
`controls` gives play, seek and volume; MP3 and OGG sources cover browsers. Practices: a transcript below the player; a clear, descriptive title; players that work with screen readers. The example shows an audio element followed by a "Transcript" paragraph (with lorem ipsum placeholder).

#### Embedding External Media (lines 4953 to 5004)
A YouTube `iframe` with a `title` (needed so screen readers can describe the frame) and `allowfullscreen`. For responsiveness, wrap it in a container with relative position, `padding-bottom: 56.25%` (16:9) and zero height, and absolutely position the iframe to fill it. Practices: responsive wrapper; descriptive `title`; check that the embed is usable by people with disabilities. Reader's note: the example title is the generic "YouTube video player", which contradicts the advice to use a descriptive title; the quiz names `sandbox` plus a descriptive title as the safest embed, but the body never mentions `sandbox`; the padding-bottom technique is older than the CSS `aspect-ratio` property, which the book does not mention.

### Adding Accessibility Features via Prompting (lines 5005 to 5022)
Prompting means asking AI tools to add cues, descriptions, captions or structure. Five feature types with sample prompts: alt text ("a concise alt text ... main subject without interpretation"); captions and subtitles in WebVTT with speaker changes and timing; audio descriptions (one to two sentences per scene); timestamped podcast transcripts; semantic markup for a video player with ARIA roles and labels. AI does not replace human oversight; combine its speed with human judgment. Reader's note: asking for "appropriate ARIA roles" on a native video player sits uneasily with chapter 4's rule to prefer native semantics.

### Conclusion (lines 5023 to 5026)
Recaps forms, tables, media; stresses accessibility-first design, responsive layouts and progressive enhancement, with human review.

### Points to Remember (lines 5027 to 5048)
AI can generate semantic forms with validation and keyboard support; forms use `fieldset`, `legend`, `label for`, semantic types and validation attributes; tables use `thead`, `tbody`, `tfoot`, `caption` and scroll on small screens; CSV export works through `data:text/csv` links without JavaScript; media needs `alt`, `track`, transcripts and titles; AI can draft captions, transcripts and alt text; the book says to "always enforce WCAG 2.1 AA compliance" (its wording); progressive enhancement keeps things working without CSS or JS; human review is required.

### Multiple Choice Questions and Answers (lines 5049 to 5218)
Points taught: `aria-describedby` links help text; a data table minimally needs `table`, `caption` and correct `th`; first step for video is a captions track plus transcript; `srcset` and `sizes` make images responsive without JavaScript; for complex tables put `id` on `th` and `headers` on `td`; `inputmode="numeric"` improves number entry on mobile; embed external content with `iframe`, `sandbox` and a descriptive title; `th scope="col"` marks column headers; `preload="metadata"` is the best video default; visible focus and logical DOM order make the keyboard path discoverable; use ARIA only when no native element fits; `autocomplete="street-address"` for a street address. The printed key matches these.

### Key Terms (lines 5219 to 5246)
AI-powered prompting, semantic HTML, accessibility (a11y), ARIA, WCAG 2.1 AA, progressive enhancement, alt text, captions and transcripts, responsive design, CSV export.

### Start of chapter 6 file header (lines 5247 to 5257)
Only the file marker and running title; chapter 6 content begins after line 5257 and belongs to the next part.

---

## Cross-chapter observations (for the reader of these notes)

- The book cites three accessibility guideline versions without reconciling them: "WCAG AA" (chapter 2), WCAG 2.2 AA (chapter 3) and WCAG 2.1 AA (chapters 4 and 5).
- Chapter 3's named framework C.R.A.F.T.E.D. appears only in summaries; the body teaches R-G-C-S-A-O-V.
- Several summaries and quizzes test material the body does not teach (Coverage panel, minimal diffs and PII in chapter 2; `picture`/`srcset`, `sandbox`, `preload` in chapter 5).
- Answer keys for chapters 2 and 3 do not line up with their questions.
- Success stories (Michelle, Mabel, the law-firm dashboard) carry percentages without sources.
