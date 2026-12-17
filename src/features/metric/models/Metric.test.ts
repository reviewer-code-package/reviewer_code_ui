import { describe, expect, it } from 'vitest';
import { COMPLEXITY, COVERAGE, FUNCTION_LENGTH } from '../testing/metricFixtures';
import { comparisonLabel, describeTarget, formatValue } from './Metric';

describe('Metric', () => {
  it('décrit la cible selon le sens de comparaison et l’unité', () => {
    expect(describeTarget(COVERAGE, 80)).toBe('≥ 80 %');
    expect(describeTarget(FUNCTION_LENGTH, 20)).toBe('≤ 20 lignes');
    expect(describeTarget(COMPLEXITY, 10)).toBe('≤ 10');
  });

  it('formate une valeur sans unité', () => {
    expect(formatValue(3, '')).toBe('3');
  });

  it('nomme le sens de comparaison', () => {
    expect(comparisonLabel('AT_LEAST')).toBe('au moins');
    expect(comparisonLabel('AT_MOST')).toBe('au plus');
  });
});
