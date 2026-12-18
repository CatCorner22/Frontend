import { describe, expect, it } from 'vitest';
import { SOURCE_BASES, STEPS, evidenceMix, type SourceRef } from '../src/index.js';

// The evidence bar of each Step (decision D112) counts its sources by how each one is known.
describe('evidenceMix', () => {
  it('counts each basis once, in the order of SOURCE_BASES', () => {
    const sources: SourceRef[] = [
      { text: 'a', basis: 'snippet', record: 'x' },
      { text: 'b', basis: 'read', record: 'x' },
      { text: 'c', basis: 'snippet', record: 'x' },
      { text: 'd', basis: 'builder' },
    ];
    expect(evidenceMix(sources)).toEqual([
      { basis: 'read', count: 1 },
      { basis: 'snippet', count: 2 },
      { basis: 'builder', count: 1 },
    ]);
  });

  it('gives an empty list for no sources', () => {
    expect(evidenceMix([])).toEqual([]);
  });

  it('accounts for every source of every Step, in SOURCE_BASES order', () => {
    for (const step of STEPS) {
      const mix = evidenceMix(step.sources);
      expect(mix.reduce((sum, part) => sum + part.count, 0)).toBe(step.sources.length);
      const order = mix.map((part) => SOURCE_BASES.indexOf(part.basis));
      expect(order).toEqual([...order].sort((a, b) => a - b));
    }
  });
});
