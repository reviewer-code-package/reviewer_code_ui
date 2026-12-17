import { describe, expect, it } from 'vitest';
import { allTagsOf, isDueOn, scheduleOf, type Card } from './Card';
import { levelLabel, reviewDelayInDays } from './Level';

const card = (overrides: Partial<Card> = {}): Card => ({
  id: 'c1',
  module: 'src/order/OrderService.ts',
  metric: 'CYCLOMATIC_COMPLEXITY',
  threshold: 10,
  tags: ['back'],
  level: 'LEVEL_1',
  lastReviewDate: null,
  ...overrides,
});

describe('Level', () => {
  it.each([
    ['LEVEL_1', 1],
    ['LEVEL_2', 2],
    ['LEVEL_3', 3],
    ['LEVEL_4', 5],
    ['LEVEL_5', 8],
    ['LEVEL_6', 13],
  ] as const)('%s se revoit tous les %i jours', (level, delay) => {
    expect(reviewDelayInDays(level)).toBe(delay);
  });

  it("une fiche stabilisée n'a plus de délai", () => {
    expect(reviewDelayInDays('STABILIZED')).toBeNull();
    expect(levelLabel('STABILIZED')).toBe('Stabilisée');
  });
});

describe('Card schedule', () => {
  it('une fiche jamais revue est due immédiatement', () => {
    expect(scheduleOf(card())).toEqual({ kind: 'NEVER_REVIEWED' });
    expect(isDueOn(card(), '2026-01-01')).toBe(true);
  });

  it('une fiche est due quand dernière revue + délai ≤ date', () => {
    const reviewed = card({ level: 'LEVEL_4', lastReviewDate: '2026-01-28' });
    expect(scheduleOf(reviewed)).toEqual({ kind: 'PLANNED', nextReviewDate: '2026-02-02' });
    expect(isDueOn(reviewed, '2026-02-01')).toBe(false);
    expect(isDueOn(reviewed, '2026-02-02')).toBe(true);
  });

  it("une fiche stabilisée n'est jamais due", () => {
    expect(isDueOn(card({ level: 'STABILIZED', lastReviewDate: '2020-01-01' }), '2026-01-01')).toBe(false);
  });
});

describe('allTagsOf', () => {
  it('renvoie les tags distincts triés', () => {
    expect(allTagsOf([card({ tags: ['front', 'back'] }), card({ tags: ['back', 'domain'] })])).toEqual([
      'back',
      'domain',
      'front',
    ]);
  });
});
