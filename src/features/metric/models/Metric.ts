export const METRIC_CODES = [
  'TEST_COVERAGE',
  'CYCLOMATIC_COMPLEXITY',
  'FUNCTION_LENGTH',
  'PARAMETER_COUNT',
  'DUPLICATION_RATE',
] as const;

export type MetricCode = (typeof METRIC_CODES)[number];

/** AT_LEAST : conforme si mesure ≥ seuil ; AT_MOST : conforme si mesure ≤ seuil. */
export type Comparison = 'AT_LEAST' | 'AT_MOST';

export interface Metric {
  code: MetricCode;
  label: string;
  unit: string;
  comparison: Comparison;
}

const COMPARISON_SYMBOLS: Record<Comparison, string> = {
  AT_LEAST: '≥',
  AT_MOST: '≤',
};

const COMPARISON_LABELS: Record<Comparison, string> = {
  AT_LEAST: 'au moins',
  AT_MOST: 'au plus',
};

export function comparisonSymbol(comparison: Comparison): string {
  return COMPARISON_SYMBOLS[comparison];
}

export function comparisonLabel(comparison: Comparison): string {
  return COMPARISON_LABELS[comparison];
}

export function formatValue(value: number, unit: string): string {
  return unit ? `${value} ${unit}` : String(value);
}

/** Exemple : « ≤ 10 lignes ». */
export function describeTarget(metric: Metric, threshold: number): string {
  return `${comparisonSymbol(metric.comparison)} ${formatValue(threshold, metric.unit)}`;
}
