import { addDays, type IsoDate } from '../../../shared/utils/date';
import type { MetricCode } from '../../metric';
import { isStabilized, reviewDelayInDays, type Level } from './Level';

/** Données saisies par l'utilisateur (`CardUserData` du Swagger). */
export interface CardUserData {
  module: string;
  metric: MetricCode;
  threshold: number;
  tags: string[];
}

export interface Card extends CardUserData {
  id: string;
  level: Level;
  lastReviewDate: IsoDate | null;
}

export type CardSchedule =
  | { kind: 'STABILIZED' }
  | { kind: 'NEVER_REVIEWED' }
  | { kind: 'PLANNED'; nextReviewDate: IsoDate };

/** Une fiche est due quand dernière revue + délai du niveau ≤ date ; jamais revue → due tout de suite. */
export function scheduleOf(card: Card): CardSchedule {
  const delay = reviewDelayInDays(card.level);
  if (delay === null) return { kind: 'STABILIZED' };
  if (card.lastReviewDate === null) return { kind: 'NEVER_REVIEWED' };
  return { kind: 'PLANNED', nextReviewDate: addDays(card.lastReviewDate, delay) };
}

export function isDueOn(card: Card, date: IsoDate): boolean {
  const schedule = scheduleOf(card);
  switch (schedule.kind) {
    case 'STABILIZED':
      return false;
    case 'NEVER_REVIEWED':
      return true;
    case 'PLANNED':
      return schedule.nextReviewDate <= date;
  }
}

export function isInReviewSystem(card: Card): boolean {
  return !isStabilized(card.level);
}

/** Toutes les étiquettes distinctes, triées, pour proposer des filtres. */
export function allTagsOf(cards: Card[]): string[] {
  return [...new Set(cards.flatMap((card) => card.tags))].sort((a, b) => a.localeCompare(b));
}
