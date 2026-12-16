import { describe, expect, it } from 'vitest';
import { addDays, formatDate, toIsoDate } from './date';

describe('date', () => {
  it('formate une date locale en ISO', () => {
    expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('ajoute des jours en changeant de mois et d’année', () => {
    expect(addDays('2026-01-30', 3)).toBe('2026-02-02');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('affiche une date au format français', () => {
    expect(formatDate('2026-12-09')).toBe('09/12/2026');
  });
});
