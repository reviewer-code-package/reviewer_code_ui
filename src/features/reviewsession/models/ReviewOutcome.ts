import { isStabilized, levelRank, type Card, type Level } from '../../card';
import type { Evaluation } from '../../evaluation';

export interface ReviewRequest {
  measuredValue: number;
  /** Dérogation : la fiche est considérée conforme quelle que soit la mesure. */
  forceConformity: boolean;
}

export interface ReviewOutcome {
  card: Card;
  evaluation: Evaluation;
  previousLevel: Level;
  /** Vrai seulement si la dérogation a changé le résultat. */
  waived: boolean;
}

export type LevelMove = 'STABILIZED' | 'PROMOTED' | 'DEMOTED' | 'RESET' | 'UNCHANGED';

export function levelMoveOf(outcome: ReviewOutcome): LevelMove {
  const { previousLevel, card, evaluation, waived } = outcome;
  if (isStabilized(card.level)) return 'STABILIZED';
  const delta = levelRank(card.level) - levelRank(previousLevel);
  if (delta > 0) return 'PROMOTED';
  if (!waived && evaluation.conformity === 'MAJOR_DEVIATION') return 'RESET';
  return delta < 0 ? 'DEMOTED' : 'UNCHANGED';
}

const LEVEL_MOVE_LABELS: Record<LevelMove, string> = {
  STABILIZED: 'Fiche stabilisée : elle sort du système de revue.',
  PROMOTED: 'La fiche monte au niveau suivant.',
  DEMOTED: "La fiche recule d'un niveau.",
  RESET: 'La fiche retourne au niveau 1.',
  UNCHANGED: 'La fiche reste au même niveau.',
};

export function levelMoveLabel(move: LevelMove): string {
  return LEVEL_MOVE_LABELS[move];
}
