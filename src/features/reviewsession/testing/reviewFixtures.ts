import { aCard } from '../../card/testing/cardFixtures';
import { anEvaluation } from '../../evaluation/testing/evaluationFixtures';
import type { ReviewOutcome } from '../models/ReviewOutcome';
import type { ReviewSession } from '../models/ReviewSession';

export function aSession(overrides: Partial<ReviewSession> = {}): ReviewSession {
  return { date: '2026-12-09', cards: [aCard({ id: 'a' }), aCard({ id: 'b', module: 'src/b.ts' })], ...overrides };
}

export function anOutcome(overrides: Partial<ReviewOutcome> = {}): ReviewOutcome {
  return {
    card: aCard({ id: 'a', level: 'LEVEL_2', lastReviewDate: '2026-12-09' }),
    evaluation: anEvaluation(),
    previousLevel: 'LEVEL_1',
    waived: true,
    ...overrides,
  };
}
