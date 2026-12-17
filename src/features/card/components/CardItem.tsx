import { describeTarget, type Metric } from '../../metric';
import type { Card } from '../models/Card';
import { CardSchedule } from './CardSchedule';
import { LevelBadge } from './LevelBadge';
import { TagList } from './TagList';

export interface CardItemProps {
  card: Card;
  metric?: Metric;
  onTagClick?: (tag: string) => void;
}

export function CardItem({ card, metric, onTagClick }: CardItemProps) {
  return (
    <article className="card-item">
      <header className="card-item__header">
        <code className="card-item__module">{card.module}</code>
        <LevelBadge level={card.level} />
      </header>
      <p className="card-item__metric">
        {metric ? metric.label : card.metric}
        <strong> {metric ? describeTarget(metric, card.threshold) : card.threshold}</strong>
      </p>
      <TagList tags={card.tags} onTagClick={onTagClick} />
      <p className="card-item__schedule">
        <CardSchedule card={card} />
      </p>
    </article>
  );
}
