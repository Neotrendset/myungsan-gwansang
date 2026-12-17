import { describe, expect, it } from 'vitest';
import { HEXAGRAMS } from '../data/hexagram64Data';
import { GLOSSARY_ENTRIES } from '../data/glossaryData';
import { TRIGRAMS } from '../data/ichingData';
import {
  analyzeFiveElementPair,
  computeDynamicHexagrams,
  findHexagram,
  resolveTrigramCandidates,
} from './ichingLogic';

describe('ichingLogic & datasets', () => {
  it('resolves exact 3-line binary values to the expected trigram', () => {
    expect(resolveTrigramCandidates(1, 1, 1)[0].id).toBe('qian');
    expect(resolveTrigramCandidates(0, 0, 0)[0].id).toBe('kun');
    expect(resolveTrigramCandidates(1, 0, 1)[0].id).toBe('li');
    expect(resolveTrigramCandidates(0, 1, 0)[0].id).toBe('kan');
  });

  it('expands ambiguous lines into multiple trigram candidates', () => {
    const twoCandidates = resolveTrigramCandidates(1, 'ambiguous', 1);
    expect(twoCandidates.map((t) => t.id)).toEqual(['li', 'qian']);

    const fourCandidates = resolveTrigramCandidates('ambiguous', 'ambiguous', 0);
    expect(fourCandidates).toHaveLength(4);
  });

  it('contains all 64 unique hexagrams covering every 8x8 trigram pair', () => {
    expect(HEXAGRAMS).toHaveLength(64);
    const numbers = new Set(HEXAGRAMS.map((h) => h.number));
    expect(numbers.size).toBe(64);

    const pairs = new Set<string>();
    for (const u of TRIGRAMS) {
      for (const l of TRIGRAMS) {
        const hex = findHexagram(u.id, l.id);
        expect(hex.upper).toBe(u.id);
        expect(hex.lower).toBe(l.id);
        pairs.add(`${u.id}-${l.id}`);
      }
    }
    expect(pairs.size).toBe(64);
  });

  it('computes nuclear, transformed, opposite, and reversed hexagrams accurately', () => {
    // 지천태 (upper: kun 000, lower: qian 111)
    const res = computeDynamicHexagrams('kun', 'qian', [1]);
    expect(res.original.name).toBe('지천태');
    expect(res.nuclear.name).toBe('뇌택귀매');
    expect(res.opposite.name).toBe('천지비');
    expect(res.reversed.name).toBe('천지비');
    // Flipping line 1 of qian (111 -> 011 = xun) => 지풍승
    expect(res.transformed?.name).toBe('지풍승');
  });

  it('analyzes five-element host/guest relationships accurately', () => {
    expect(analyzeFiveElementPair('earth', 'fire').type).toBe('상생(생조)');
    expect(analyzeFiveElementPair('earth', 'metal').type).toBe('상생(설기)');
    expect(analyzeFiveElementPair('wood', 'earth').type).toBe('상극(제어)');
    expect(analyzeFiveElementPair('earth', 'wood').type).toBe('상극(극입)');
    expect(analyzeFiveElementPair('water', 'water').type).toBe('비화(중화)');
  });

  it('has valid glossary entries and relatedIds references', () => {
    const ids = new Set(GLOSSARY_ENTRIES.map((e) => e.id));
    expect(ids.size).toBe(GLOSSARY_ENTRIES.length);
    for (const entry of GLOSSARY_ENTRIES) {
      for (const rel of entry.relatedIds) {
        expect(ids.has(rel)).toBe(true);
      }
    }
  });
});
