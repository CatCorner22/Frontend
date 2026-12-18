// Cognitive-load rules (decision D112): what the first screen of the Mockup asks of a visitor's mind, counted in the browser and
// held against the budgets that the owner's book proposes. The book's author calls the budgets a proposal, so each rule is graded
// "expert opinion": the Summary shows it as advice, never as a Floor. The Studio counts; this file holds the budgets and the words.

import type { Evidence, SourceRef } from './types.js';

/** The six counts of the first screen, as the Studio measures them. */
export interface LoadCounts {
  /** Links, buttons, and fields that stand in view. */
  interactive: number;
  /** Links and buttons with a filled ground. */
  filled: number;
  /** Words of text in view. */
  words: number;
  /** Distinct colors of text in view. */
  colors: number;
  /** Distinct sizes of text in view, to half a pixel. */
  sizes: number;
  /** Areas of strong, saturated color larger than 400 square pixels. */
  fills: number;
}

export interface LoadRule {
  count: keyof LoadCounts;
  /** The rule, as a sentence that is either true or false of a first screen. */
  name: string;
  why: string;
  budget: number;
  evidence: Evidence;
  source: SourceRef;
  /** The date of the last review, as YYYY-MM-DD. */
  reviewed: string;
}

export interface LoadFinding {
  rule: LoadRule;
  holds: boolean;
  found: string;
}

/** The window in which the first screen is counted. */
export const LOAD_VIEW = { width: 1280, height: 800 } as const;

const BOOK: SourceRef = {
  text: 'Your book “Frontend Everything”, ninth edition, chapters 3b and V9a: budgets for the first screen, which its author calls a proposal.',
  basis: 'owner-file',
  record: 'docs/research/book-frontend-everything-ix.md',
};
const REVIEWED = '2026-12-12';
const rule = (count: keyof LoadCounts, budget: number, name: string, why: string): LoadRule => ({ count, budget, name, why, evidence: 'expert-opinion', source: BOOK, reviewed: REVIEWED });

export const LOAD_RULES: readonly LoadRule[] = [
  rule('interactive', 12, 'The first screen offers at most 12 links, buttons, and fields', 'Each control is a choice that the visitor must weigh; many choices slow the first decision.'),
  rule('filled', 1, 'The first screen holds at most 1 filled button', 'A filled button says “do this first”; two of them make the visitor choose which comes first.'),
  rule('words', 120, 'The first screen holds at most 120 words', 'A visitor scans the first screen before reading it; many words hide the main message.'),
  rule('colors', 4, 'The first screen uses at most 4 text colors', 'Each color of text asks the visitor what it means; few colors keep the meaning clear.'),
  rule('sizes', 4, 'The first screen uses at most 4 text sizes', 'Each size of text is a level of importance; many sizes blur which text matters most.'),
  rule('fills', 2, 'The first screen holds at most 2 areas of strong color', 'Strong color draws the eye; many such areas compete with the main action.'),
];

/** Holds each count against its budget. Null when nothing was counted. */
export function loadReport(counts: LoadCounts | null): LoadFinding[] | null {
  if (counts === null) return null;
  return LOAD_RULES.map((r) => {
    const n = counts[r.count];
    return { rule: r, holds: n <= r.budget, found: `Measured: ${String(n)} (budget ${String(r.budget)}).` };
  });
}
