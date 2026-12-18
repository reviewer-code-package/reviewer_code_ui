import type { Comparison } from '../../metric';

export type Conformity = 'CONFORM' | 'MINOR_DEVIATION' | 'MAJOR_DEVIATION';

/** Écart ≤ 20 % → mineur ; au-delà → majeur. */
export const MINOR_DEVIATION_TOLERANCE = 0.2;

export interface Evaluation {
  measuredValue: number;
  threshold: number;
  comparison: Comparison;
  /** Écart relatif au seuil, |mesure − seuil| / seuil (0 si conforme). */
  deviationRate: number;
  conformity: Conformity;
}

const CONFORMITY_LABELS: Record<Conformity, string> = {
  CONFORM: 'Conforme',
  MINOR_DEVIATION: 'Écart mineur',
  MAJOR_DEVIATION: 'Écart majeur',
};

const CONFORMITY_CONSEQUENCES: Record<Conformity, string> = {
  CONFORM: 'La fiche passera au niveau suivant.',
  MINOR_DEVIATION: "La fiche reculera d'un niveau (minimum niveau 1).",
  MAJOR_DEVIATION: 'La fiche retournera au niveau 1.',
};

export function conformityLabel(conformity: Conformity): string {
  return CONFORMITY_LABELS[conformity];
}

export function conformityConsequence(conformity: Conformity): string {
  return CONFORMITY_CONSEQUENCES[conformity];
}

export function isConform(evaluation: Evaluation): boolean {
  return evaluation.conformity === 'CONFORM';
}

export function formatDeviationRate(rate: number): string {
  return `${Math.round(rate * 1000) / 10} %`;
}

/** Une mesure valide est un nombre ≥ 0 (value object `MeasuredValue` du back). */
export function validateMeasure(raw: string): string | null {
  if (raw.trim() === '') return 'La mesure est obligatoire.';
  const value = Number(raw);
  if (Number.isNaN(value)) return 'La mesure doit être un nombre.';
  if (value < 0) return 'La mesure doit être positive ou nulle.';
  return null;
}
