import type { Card } from '../models/Card';

export function aCard(overrides: Partial<Card> = {}): Card {
  return {
    id: 'card-1',
    module: 'src/order/OrderService.ts',
    metric: 'CYCLOMATIC_COMPLEXITY',
    threshold: 10,
    tags: ['back'],
    level: 'LEVEL_1',
    lastReviewDate: null,
    ...overrides,
  };
}
