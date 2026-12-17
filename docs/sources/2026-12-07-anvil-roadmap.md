<!--
Source: owner-supplied PDF "Anvil North-Star UI/UX Architecture & Engineering Review" (6 pages),
reproduced in Kimi's volume "The Complete Frontend UI/UX Reference & North Star Manual",
Part VII.A, volume pages 236-241 (source pages 1 of 6 to 6 of 6; the volume's divider page is 235).
Extracted: 2026-12-07.
How obtained: from the PDF's selectable text (pdftotext page files pages_236.txt to pages_241.txt),
then checked line by line against the rendered pages (read visually) to restore reading order where the
text layer had split lines (source page 2, "Vision Science" item) and to restore mathematical notation
that the text layer dropped (subscripts in the radius formula, the exponent in 2^4).
Not corrected: the content is reproduced as written, including claims the reviewers judge wrong.
Apparent errors are listed in docs/reference/ui-ux-reference-v2.md, chapter 12.
Formatting: Markdown headings, lists, and tables follow the source layout. Bold and italic follow the
rendered page. Inline code follows the monospace runs on the page.
Limits: this is the copy inside Kimi's volume, not the owner's original file. The volume says the pages
are "embedded as selectable vector/text content after layout"; whether Kimi changed any wording cannot
be checked without the owner's original PDF. The volume's running header and footer
("THE COMPLETE FRONTEND UI/UX REFERENCE & NORTH STAR MANUAL", "SOURCE SCHEDULE · ANVIL · ORIGINAL PAGE n OF 6",
"Page 236" ...) are left out; the source's own footer is kept once per page as a page marker.
No part was unreadable.
Markdown escape: inside tables a literal pipe in code is written "\|" (Markdown table syntax); the source shows "|".
-->

# Anvil North-Star UI/UX Architecture & Roadmap (owner-supplied schedule)

<!-- Source page 1 of 6 (volume page 236) -->

ARCHITECTURAL SYNTHESIS & ENGINEERING ROADMAP

## From Empirical Human Factors to North-Star UI Engineering

A comprehensive review of multidisciplinary research synthesized, core design-science discoveries, the out-of-tree Anvil engine & visual workbench built, remaining roadmap tracks, and open frontier challenges.

**Constitutional Source:** `CatCorner22/frontend` (Read-Only ROM)

**Runtime Targets:** `~/anvil-engine/` & `~/anvil-workbench/`

**Regulatory Baseline:** WCAG 2.2 AA · EN 301 549 V4.1.1 · W3C COGA · WCAG 3.0

> **EXECUTIVE SUMMARY**
>
> Current AI coding and interface builders routinely regress toward median training clichés—unlayered layout markup, fragile boolean state flags, inaccessible focus geometry, and silent visual regressions—because they treat interface design as subjective aesthetics rather than verifiable human-factors engineering. Across this program, we synthesized a ten-domain empirical specification inside `CatCorner22/frontend` and engineered an out-of-tree execution architecture (**Anvil**) that locks the research repository behind an OS kernel read-only cryptographic fence while compiling psychophysical, neurolinguistic, optical, and accessibility invariants directly into live multi-branch Git worktrees, bidirectional AST tools, and in-process Chromium verification gates.

## 01 What We Researched: A 10-Domain Empirical Specification

We assembled a unified scientific and engineering corpus ( `CatCorner22/frontend` ) grounded in primary 2026 platform standards and benchmarked leading AI application builders (Cursor, Replit, Lovable, v0, and Bolt) against its quantitative thresholds across seven foundational pillars:

- **Platform Foundations & Intuitive Ergonomics:** Synthesized Apple’s Human Interface Guidelines (June 2026), Google’s Material 3 Expressive usability research, Vercel’s Web Interface Guidelines, and Alethea Blackler & Jörn Hurtienne’s 4-Tier Continuum of Intuitive Knowledge—mapping interfaces from innate sensorimotor schemas up to progressive expert accelerators.
- **Cognitive Load, Information Science & Industrial Human Factors:** Formalized Cowan’s *4 ± 1* working-memory chunk limit, Sweller’s Tripartite Cognitive Load framework, quantitative HCI laws (Hick-Hyman choice compression, Fitts’s Law target scaling, Tesler’s Conservation of Complexity, and the Doherty Threshold < *400* ms), Xerox PARC Information Foraging & Information Scent, Shannon Entropy salience rationing, Wurman’s single-axis LATCH menus, Ranganathan’s shallow URL-synced facets (≤ *2–3* levels), and Toyota Production System human factors (5S, *Mise en Place*, *Poka-Yoke*, *Jidoka*, Endsley’s 3-Level Situation Awareness, and Ecological Interface Design).

*Anvil North-Star UI/UX Architecture & Engineering Review — Page 1 of 6*

<!-- Source page 2 of 6 (volume page 237) -->

- **Vision Science & Oculomotor Mechanics:** Mapped retinal eccentricity constraints at a ~60 cm desktop viewing distance (*1° ≈ 38* CSS px)—foveal acuity (*1°–2°* / ~38–76 px), parafoveal preview (*2°–5°* / ~76–190 px), and magnocellular peripheral motion reflexes (> *5°*)—alongside saccadic masking, Bouma’s *0.5φ* visual crowding rule, locus-coeruleus pupillometry and regression friction markers, and Nielsen Norman Group gaze archetypes (unlocking Layer-Cake and Spotted scanning over F-pattern skipping).
- **Neurolinguistics, Psycholinguistics & Cross-Script Relativity:** Integrated ERP/EEG microcopy dynamics—preventing N400 semantic-jargon spikes (~400 ms), P600 passive/garden-path syntactic repair halts (~600 ms), and amygdala threat constriction caused by blaming error labels—paired with Bouma word-shape reading mechanics, premotor action-verb priming, Boroditsky’s spatiotemporal timelines (LTR, RTL, and Mandarin vertical metaphors), Reinecke’s cultural complexity calibration, CSS Logical Properties, 30–45% morphological string expansion, and CJK typographic legibility.
- **Positive-Intent Behavioral Science:** Established ethical choice architecture separating Thaler & Sunstein’s *Nudges* (transparent protective defaults) from Hertwig & Grüne-Yanoff’s *Boosts* (competence-building decision tools), Deci & Ryan’s Self-Determination Theory (Autonomy, Competence, Relatedness), and Buell & Norton’s operational transparency (*Labor Illusion*).
- **Optical Micro-Craft, Motion Physics & Runtime Type Systems:** Specified perceptually uniform `oklch()` color spaces, dual-gate WCAG 2.2 + APCA contrast ( `|Lc| ≥ 75–90` while avoiding pure `#000` / `#FFF` halation), concentric nested radii (*R*<sub>outer</sub> = *R*<sub>inner</sub> + *d*), W3C DTCG ( `2025.10` ) 3-tier design tokens, frequency-governed motion physics, local-first zero-latency stores, native web primitives ( `<dialog>` , `popover="auto"` , CSS Anchor Positioning, View Transitions), and type-safe runtimes (TypeScript discriminated unions, fine-grained signals, Rust/AccessKit, Swift 6, and Kotlin 2.2).
- **Neurodivergent Inclusion & 2026 Regulatory Standards:** Codified condition-specific countermeasures for ADHD, Autism, Dyslexia, Dyscalculia, Dyspraxia, and OCD/Anxiety aligned with normative mandates in **WCAG 2.2 Level AA**, the **EU European Accessibility Act / EN 301 549 V4.1.1** (September 2026), **W3C COGA**, and the **W3C WCAG 3.0 Working Draft** (September 2026).

## 02 What We Learned: Seven Architectural Truths

Translating empirical human-factors literature into deterministic software rules exposed seven structural insights that standard prompt-driven UI tools systematically overlook:

| Empirical Principle | Scientific Mechanism | Concrete Engineering Mandate |
|---|---|---|
| **1. Intuitiveness Is Zero Prediction Error** | Users remain in fast System 1 execution when controls match embodied priors. Task completion exceeds 87% when the first click succeeds, but drops below 46% when the first click misses. | Target **≥ 85–90% First-Click Accuracy**, < 100 ms tactile acknowledgment, and single-axis LATCH navigation with high Information Scent. |

*Anvil North-Star UI/UX Architecture & Engineering Review — Page 2 of 6*

<!-- Source page 3 of 6 (volume page 238); the table continues -->

| Empirical Principle | Scientific Mechanism | Concrete Engineering Mandate |
|---|---|---|
| **2. Retinal Geometry Invalidates Corner Toasts** | Parafoveal shape awareness ends ~190 CSS px from fixation, while peripheral motion (> 5°) triggers involuntary superior-colliculus distraction. | Render mutation acknowledgments inline within the **190 px parafoveal radius** of the trigger; eliminate auto-carousels and silent ultra-wide corner toasts. |
| **3. Microcopy Fires Pre-Conscious Brain Waves** | Jargon triggers N400 waves (~400 ms), passive or garden-path syntax triggers P600 repair halts (~600 ms), and hostile alerts ( `INVALID` , `FAILED` ) trigger amygdala working-memory constriction. | Enforce literal Subject–Verb–Object sentence-case copy (10–18% faster word-shape decoding), concrete action-verb CTAs, and constructive recovery guidance. |
| **4. Interaction Frequency Governs Motion** | Repeated 250 ms animations on high-frequency tools accumulate perceptual tax and motor lag across hundreds of daily invocations. | Enforce **0 ms entrance delay** on `⌘ + K` bars, tabs, and menus; cap spatial transitions at 150–250 ms from `scale(0.95–0.97)` ; degrade to 120 ms opacity fades under `prefers-reduced-motion` . |
| **5. Boolean State Flags Guarantee UI Bugs** | Four async booleans ( `isLoading` , `isError` , `isSuccess` , `hasData` ) yield *2*<sup>*4*</sup> *= 16* combinations—12 of which are invalid states. | Model every view with algebraic discriminated unions ( `Idle \| Loading \| OptimisticPending \| Ready \| Failed` ) and design Empty, Loading, Partial, Ideal, and Error states. |
| **6. Neurodivergent Design Is the Ultimate Curb-Cut** | Roughly 15–20% of users experience ADHD, autism, dyslexia, dyscalculia, dyspraxia, or anxiety; removing executive-function traps lowers fatigue for every rushed user. | Compute totals inline (zero mental math), keep ragged-right 60–68ch anti-halation prose, auto-save on blur, use ≥ 44×44 px pointer-up targets with drag alternatives, and support WebAuthn Passkeys. |
| **7. Prompting Alone Cannot Cure "AI UI Slop"** | Unconstrained LLMs regress toward training-distribution medians (indigo/beige clichés, `<div>` soup, missing focus rings, and overwritten manual tweaks). | Pair ephemeral decision-time rules (≤ 3 rules/turn) with deterministic AST splicing and unbypassable in-browser accessibility and geometry verifiers. |

## 03 What We Built: The Zero-Touch Anvil Architecture

To operationalize `CatCorner22/frontend` without ever mutating a single file byte, inode, or `.git` reference inside the source repository, we designed and implemented a four-layer out-of-tree platform spanning `~/anvil-engine/` , `~/anvil-workbench/` , and external target worktrees in `~/anvil-workspaces/` .

*Anvil North-Star UI/UX Architecture & Engineering Review — Page 3 of 6*

<!-- Source page 4 of 6 (volume page 239) -->

| Architectural Layer | Implemented Modules | Delivered Engineering Capabilities |
|---|---|---|
| **1. Zero-Touch Constitutional Vault & OS Kernel Locks** | `run-readonly-lock.sh`<br>`immutableFsGuard.ts`<br>`constitutionalVault.ts` | Enforces Shingo’s *Prevention Poka-Yoke* at the OS kernel boundary via macOS Seatbelt ( `sandbox-exec` ) and Linux Bubblewrap ( `bwrap --ro-bind` ), intercepts Node `fs` write syscalls via canonical `realpath` fencing, and verifies pre/post SHA-256 Merkle seals stored out-of-tree in `~/.anvil/seals/` . |
| **2. Electron 45 Multi-Branch Visual Workbench** | `workspaceForge.ts`<br>`astWriteback.ts`<br>`shell.html` | Initializes disjoint Git repositories and 4 parallel Git worktrees inside `~/anvil-workspaces/<slug>/` ; drives 4 live `WebContentsView` viewports across Quad, Single, and 320 CSS px (400% zoom) modes; enables < 20 ms live `oklch()` & concentric-radius scrubbing, Trait Crossover, X-Ray overlays (grid, 190 px retinal rings, 44 px hitboxes), Alt+Click provenance picking, and surgical Oxc + MagicString AST writeback. |
| **3. In-Process Chromium CDP *Jidoka* Auditor** | `cdpJidokaInspector.ts` | Attaches directly to each branch’s in-process Chromium debugger to inspect the live Accessibility Object Model ( `Accessibility.getFullAXTree` ) and layout bounds—verifying zero horizontal overflow at 320 px reflow, ≥ 24×24 px / 44×44 px hit targets, WCAG 2.5.3 Label-in-Name parity, unobscured focus, and 120 ms reduced-motion compliance. |
| **4. Synchronized Co-Design LLM Loop & Live MCP Server** | `decisionTimeConstitution.ts`<br>`llmCodingLoop.ts`<br>`mcpBridgeServer.ts`<br>`shellPreload.ts` & `index.ts` | Routes ≤ 3 task-specific constitutional micro-rules per prompt (preserving 100% prefix-cache hits); coordinates structured patches across local vLLM/SGLang ( `Anvil-UI` ), Claude, Gemini, and an offline deterministic synthesizer; runs closed-loop CDP *Jidoka* auto-repair with cross-provider fallback and atomic Git rollback/Undo; and serves Streamable HTTP MCP on `127.0.0.1:4499/mcp` for Claude Code and Cursor. |

## 04 What’s Left to Do: Five-Track Engineering Roadmap

Moving from our working multi-branch workbench and MCP co-design loop to a fully autonomous, self-hosted North-Star application generator requires completing five remaining tracks:

*Anvil North-Star UI/UX Architecture & Engineering Review — Page 4 of 6*

<!-- Source page 5 of 6 (volume page 240) -->

### Track 1 · Out-of-Tree Dataset & Browser-RLVR Training Pipeline ( `~/anvil-training-lake/` )

Build the streaming constitutional compiler that reads `/mnt/frontend-constitution:ro` and synthesizes contrastive Supervised Fine-Tuning (SFT) pairs contrasting median "AI UI slop" against compliant North-Star implementations. Pair this corpus with a headless Chromium Reinforcement Learning with Verifiable Rewards (RLVR / GRPO / DAPO) harness that scores generated UI rollouts on APCA contrast, 320 px reflow, AXTree completeness, Bouma crowding ratios, Interaction to Next Paint (INP), and zero runtime console errors—distilling a dedicated local `Anvil-UI` checkpoint for the workbench’s `ANVIL_LOCAL_BASE_URL` slot.

### Track 2 · Multi-File Statechart AST Splicing & Local-First Data Stores

Expand `astWriteback.ts` and `llmCodingLoop.ts` beyond single-component token and extension-slot patching to full multi-route React 19 and TypeScript application graphs. This includes automated synthesis of discriminated-union statecharts, W3C DTCG `2025.10` JSON-to-CSS token build pipelines, URL-synchronized facet routing, and local-first optimistic storage layers (SQLite WASM / IndexedDB sync) capable of sustaining < 100 ms tactile mutations.

### Track 3 · Psychophysical, BiDi & Neurodivergent Automated Verifier Expansion

Extend `cdpJidokaInspector.ts` to audit full cross-linguistic and cognitive compliance automatically: programmatic `<html dir="rtl">` flipping to catch residual physical CSS properties ( `margin-left` , `left` ), synthetic +35–45% German/Finnish string-expansion stress tests, CJK 1.7–1.8 line-height and 35–40 glyph line-length checks, N400/P600/blaming-lexicon static and DOM scanners, and automated 5-state view verification (Empty, Loading, Partial, Ideal, Error).

### Track 4 · Cross-Modality Assistive Technology & Frame-Timing Telemetry Gates

Incorporate full keyboard-tab traversal and sticky-header focus-occlusion testing (WCAG 2.4.11), pointer-up cancellation and click-alternative drag testing (WCAG 2.5.2 & 2.5.7), CPU-throttled synthetic INP profiling (< 50 ms main-thread task budgets via `scheduler.yield()` ), and Cumulative Layout Shift ( `CLS = 0.00` ) skeleton parity into every worktree commit gate.

### Track 5 · Production Packaging, Multi-Platform Export & Conformance Dossiers

Build one-click promotion pipelines from any winning Git worktree branch inside `~/anvil-workspaces/` into clean, standalone deployable web applications or native desktop/mobile token bundles (Tauri, SwiftUI, Jetpack Compose), accompanied by machine-readable WCAG 2.2 AA, EU EN 301 549 V4.1.1, and WCAG 3.0 scope assertions.

## 05 The Hardest Parts to Address for a North-Star-Capable App

Engineering an application platform that reliably achieves a Linear-caliber bar—instantaneously intuitive, inclusive across neurotypes and scripts, and mathematically free of impossible UI states—confronts six deep computer-science and human-factors tensions:

*Anvil North-Star UI/UX Architecture & Engineering Review — Page 5 of 6*

<!-- Source page 6 of 6 (volume page 241) -->

1. **Defeating Goodhart’s Law & Reward Hacking in Quantitative UX Verifiers:** Writing deterministic checks for `|Lc| ≥ 75` , target dimensions `≥ 44×44 px` , or `≤ 5` navigation items is straightforward; preventing an RL-trained model from gaming those metrics by producing sterile, lifeless layouts or burying essential actions inside awkward overflow drawers is genuinely difficult. Balancing hard browser verification rewards with emergent visual hierarchy, Information Scent, and aesthetic craft without reintroducing generic AI clichés is the central alignment problem.
2. **Lossless Two-Way Visual-to-Code Synchronization Over Dynamic Codebases:** Surgical AST byte-splicing works cleanly on static token declarations and JSX props, whereas real production views compute UI dynamically across mapped collections, conditional state machines, server/client boundaries, and derived stores. Preserving 1:1 provenance between rendered pixels in `WebContentsView` and clean, idiomatic TypeScript—without trapping developers in a proprietary canvas format or letting LLM turns overwrite visual scrubbing—requires sophisticated reactive dataflow tracing.
3. **Reconciling Adaptive Cultural & Neurodivergent Density with Layout Determinism:** Optimal visual density is not universal. A distraction-stripped `data-simplification="critical"` mode for an ADHD or dyscalculic user, a high-density CJK operational console, a +40% expanded German enterprise table, and a mirrored Arabic RTL workflow pull spatial geometry in opposite directions. Guaranteeing zero horizontal overflow at 320 CSS px (400% zoom) and `CLS = 0.00` across every permutation demands extraordinary intrinsic CSS and container-query discipline.
4. **Local-First Sub-100 ms Optimistic Physics Under Distributed Failure Modes:** Beating the Doherty Threshold requires committing optimistic UI mutations locally before network round-trips finish. The hardest UX edge cases emerge when offline edits collide, permissions expire mid-flight, or server rollbacks occur: surfacing conflict resolution within the user’s 190 px parafoveal field—honoring Grice’s Maxim of Quality ("never lie about saved state") without inducing panic or data loss—is orders of magnitude harder than designing static happy-path screens.
5. **Approximating Human Predictive Processing & First-Click Intuitiveness Offline:** Headless browser inspectors can prove a control is keyboard-focusable and high-contrast, yet they cannot natively prove that a stressed first-time user will achieve **≥ 85–90% First-Click Accuracy** or remain within Cowan’s *4 ± 1* working-memory budget in an unfamiliar domain. Simulating human semantic foraging, N400 vocabulary surprisal, and gaze competition via calibrated cognitive user models prior to live human usability testing remains an open research frontier.
6. **Long-Horizon Multi-Turn Coherence & Zero Architectural Drift (*Mura*):** As an application scales from three screens to fifty-plus interconnected routes, coding agents naturally drift—reintroducing ad-hoc boolean flags, unlayered CSS overrides, or inconsistent modal versus drawer conventions. Maintaining architectural invariants across hundreds of turns while keeping prompt contexts small requires pairing ephemeral decision-time rule routing with strict AST statechart compilers and unbypassable *Jidoka* commit gates.

*Anvil North-Star UI/UX Architecture & Engineering Review — Page 6 of 6*
