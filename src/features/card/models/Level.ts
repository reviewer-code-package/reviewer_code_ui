export const LEVELS = ['LEVEL_1', 'LEVEL_2', 'LEVEL_3', 'LEVEL_4', 'LEVEL_5', 'LEVEL_6', 'STABILIZED'] as const;

/** Niveau de répétition espacée. STABILIZED = fiche sortie du système. */
export type Level = (typeof LEVELS)[number];

/** Délais entre deux revues (suite de Fibonacci), comme dans le domaine du back. */
const REVIEW_DELAY_IN_DAYS: Record<Exclude<Level, 'STABILIZED'>, number> = {
  LEVEL_1: 1,
  LEVEL_2: 2,
  LEVEL_3: 3,
  LEVEL_4: 5,
  LEVEL_5: 8,
  LEVEL_6: 13,
};

export function isStabilized(level: Level): level is 'STABILIZED' {
  return level === 'STABILIZED';
}

/** `null` pour une fiche stabilisée : elle n'est plus revue. */
export function reviewDelayInDays(level: Level): number | null {
  return isStabilized(level) ? null : REVIEW_DELAY_IN_DAYS[level];
}

export function levelRank(level: Level): number {
  return LEVELS.indexOf(level);
}

export function levelLabel(level: Level): string {
  return isStabilized(level) ? 'Stabilisée' : `Niveau ${levelRank(level) + 1}`;
}
