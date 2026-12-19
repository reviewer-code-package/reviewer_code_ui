import { describe, expect, it } from 'vitest';
import type { Card, Level } from '../../card';
import type { Conformity } from '../../evaluation';
import { levelMoveOf, type ReviewOutcome } from './ReviewOutcome';
import { progressOf } from './ReviewSession';

const outcome = (previousLevel: Level, level: Level, conformity: Conformity, waived = false): ReviewOutcome => ({
  card: { id: 'c1', module: 'm', metric: 'TEST_COVERAGE', threshold: 80, tags: [], level, lastReviewDate: '2026-01-01' },
  evaluation: { measuredValue: 70, threshold: 80, comparison: 'AT_LEAST', deviationRate: 0.125, conformity },
  previousLevel,
  waived,
});

describe('levelMoveOf', () => {
  it.each([
    [outcome('LEVEL_2', 'LEVEL_3', 'CONFORM'), 'PROMOTED'],
    [outcome('LEVEL_6', 'STABILIZED', 'CONFORM'), 'STABILIZED'],
    [outcome('LEVEL_3', 'LEVEL_2', 'MINOR_DEVIATION'), 'DEMOTED'],
    [outcome('LEVEL_1', 'LEVEL_1', 'MINOR_DEVIATION'), 'UNCHANGED'],
    [outcome('LEVEL_2', 'LEVEL_1', 'MAJOR_DEVIATION'), 'RESET'],
    [outcome('LEVEL_2', 'LEVEL_3', 'MAJOR_DEVIATION', true), 'PROMOTED'],
  ])('%#', (reviewOutcome, expected) => {
    expect(levelMoveOf(reviewOutcome)).toBe(expected);
  });
});

describe('progressOf', () => {
  it('compte les fiches revues parmi les fiches proposées', () => {
    const card = (id: string) => ({ id }) as Card;
    expect(progressOf({ date: '2026-01-01', cards: [card('a'), card('b')] }, ['a', 'z'])).toEqual({
      reviewed: 1,
      total: 2,
      remaining: 1,
      isComplete: false,
    });
  });
});
