import { EmptyState } from '../../../shared/components/EmptyState';
import type { Metric, MetricCode } from '../../metric';
import type { Card } from '../models/Card';
import { CardItem } from './CardItem';

export interface CardListProps {
  cards: Card[];
  findMetric: (code: MetricCode) => Metric | undefined;
  onTagClick?: (tag: string) => void;
}

export function CardList({ cards, findMetric, onTagClick }: CardListProps) {
  if (cards.length === 0) return <EmptyState>Aucune fiche ne correspond.</EmptyState>;
  return (
    <div className="card-grid">
      {cards.map((card) => (
        <CardItem key={card.id} card={card} metric={findMetric(card.metric)} onTagClick={onTagClick} />
      ))}
    </div>
  );
}
