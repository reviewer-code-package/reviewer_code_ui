import type { Metric } from '../models/Metric';

export const COMPLEXITY: Metric = {
  code: 'CYCLOMATIC_COMPLEXITY',
  label: 'Complexité cyclomatique maximale',
  unit: '',
  comparison: 'AT_MOST',
};

export const COVERAGE: Metric = { code: 'TEST_COVERAGE', label: 'Couverture de test', unit: '%', comparison: 'AT_LEAST' };

export const FUNCTION_LENGTH: Metric = {
  code: 'FUNCTION_LENGTH',
  label: "Longueur maximale d'une fonction",
  unit: 'lignes',
  comparison: 'AT_MOST',
};

export const METRICS: Metric[] = [COVERAGE, COMPLEXITY, FUNCTION_LENGTH];
