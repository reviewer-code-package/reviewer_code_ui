import { describe, expect, it } from 'vitest';
import { formatDeviationRate, validateMeasure } from './Evaluation';

describe('Evaluation', () => {
  it("formate l'écart en pourcentage", () => {
    expect(formatDeviationRate(0.2)).toBe('20 %');
    expect(formatDeviationRate(0.3333)).toBe('33.3 %');
  });

  it.each([
    ['', 'La mesure est obligatoire.'],
    ['abc', 'La mesure doit être un nombre.'],
    ['-1', 'La mesure doit être positive ou nulle.'],
    ['0', null],
    ['12.5', null],
  ])('valide la mesure "%s"', (raw, expected) => {
    expect(validateMeasure(raw)).toBe(expected);
  });
});
