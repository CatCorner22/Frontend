import { describe, expect, it } from 'vitest';
import { LOAD_RULES, LOAD_VIEW, loadReport, type LoadCounts } from '../src/index.js';

// Cognitive-load counts of the first screen (decision D112): the book's budgets, as advice on the Summary.
describe('the cognitive-load rules', () => {
  it('holds one rule for each count, each with a plain name, a budget, a source, a grade, and a review date (hard rule 5)', () => {
    expect(LOAD_RULES.map((r) => r.count).sort()).toEqual(['colors', 'filled', 'fills', 'interactive', 'sizes', 'words']);
    for (const rule of LOAD_RULES) {
      expect(rule.name.length).toBeGreaterThan(20);
      expect(rule.why.length).toBeGreaterThan(20);
      // What the owner can do, and where (first-time-user review, 2026-12-18).
      expect(rule.remedy.length).toBeGreaterThan(30);
      expect(Number.isInteger(rule.budget) && rule.budget > 0).toBe(true);
      expect(rule.evidence).toBe('expert-opinion');
      expect(rule.source.basis).toBe('owner-file');
      expect(rule.source.record).toBe('docs/research/book-frontend-everything-ix.md');
      expect(rule.reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(LOAD_VIEW).toEqual({ width: 1280, height: 800 });
  });

  it('says "holds" at the budget and "does not hold" above it, with the measured number', () => {
    const atBudget = Object.fromEntries(LOAD_RULES.map((r) => [r.count, r.budget])) as unknown as LoadCounts;
    const report = loadReport(atBudget)!;
    expect(report.every((r) => r.holds)).toBe(true);
    const over = loadReport({ ...atBudget, words: 121 })!;
    const words = over.find((r) => r.rule.count === 'words')!;
    expect(words.holds).toBe(false);
    expect(words.found).toBe('Measured: 121 (budget 120).');
  });

  it('gives no report when nothing was counted', () => {
    expect(loadReport(null)).toBeNull();
  });
});
