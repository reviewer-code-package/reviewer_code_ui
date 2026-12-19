import { EmptyState } from '../../../shared/components/EmptyState';
import type { Card } from '../../card';
import type { Metric, MetricCode } from '../../metric';
import type { ReviewOutcome } from '../models/ReviewOutcome';
import { CardReviewPanel } from './CardReviewPanel';

export interface SessionCardListProps {
  cards: Card[];
  outcomes: Record<string, ReviewOutcome>;
  findMetric: (code: MetricCode) => Metric | undefined;
  onReviewed: (outcome: ReviewOutcome) => void;
}

export function SessionCardList({ cards, outcomes, findMetric, onReviewed }: SessionCardListProps) {
  if (cards.length === 0) return <EmptyState>Aucune fiche à revoir pour cette date.</EmptyState>;
  return (
    <div className="card-grid">
      {cards.map((card) => (
        <CardReviewPanel
          key={card.id}
          card={card}
          metric={findMetric(card.metric)}
          outcome={outcomes[card.id]}
          onReviewed={onReviewed}
        />
      ))}
    </div>
  );
}
