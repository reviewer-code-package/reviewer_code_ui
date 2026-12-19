import type { IsoDate } from '../../../shared/utils/date';
import type { Card } from '../../card';

export interface ReviewSession {
  date: IsoDate;
  /** Fiches proposées : délai écoulé, ou non évaluées lors de la session précédente. */
  cards: Card[];
}

export interface ReviewSessionRequest {
  date?: IsoDate;
}

export interface SessionProgress {
  reviewed: number;
  total: number;
  remaining: number;
  isComplete: boolean;
}

export function progressOf(session: ReviewSession, reviewedCardIds: string[]): SessionProgress {
  const proposed = new Set(session.cards.map((card) => card.id));
  const reviewed = reviewedCardIds.filter((id) => proposed.has(id)).length;
  const total = proposed.size;
  return { reviewed, total, remaining: total - reviewed, isComplete: reviewed === total };
}
