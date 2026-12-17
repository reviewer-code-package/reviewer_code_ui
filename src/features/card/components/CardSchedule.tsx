import { formatDate } from '../../../shared/utils/date';
import { scheduleOf, type Card } from '../models/Card';

export interface CardScheduleProps {
  card: Card;
}

export function CardSchedule({ card }: CardScheduleProps) {
  const schedule = scheduleOf(card);
  switch (schedule.kind) {
    case 'STABILIZED':
      return <span className="muted">Sortie du système de revue</span>;
    case 'NEVER_REVIEWED':
      return <span>Jamais revue · à revoir dès la prochaine session</span>;
    case 'PLANNED':
      return (
        <span>
          Dernière revue le {formatDate(card.lastReviewDate!)} · prochaine le {formatDate(schedule.nextReviewDate)}
        </span>
      );
  }
}
