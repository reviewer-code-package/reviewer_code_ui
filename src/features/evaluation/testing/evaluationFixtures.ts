import type { Evaluation } from '../models/Evaluation';

export function anEvaluation(overrides: Partial<Evaluation> = {}): Evaluation {
  return { measuredValue: 12, threshold: 10, comparison: 'AT_MOST', deviationRate: 0.2, conformity: 'MINOR_DEVIATION', ...overrides };
}

export const CONFORM_EVALUATION = anEvaluation({ measuredValue: 8, deviationRate: 0, conformity: 'CONFORM' });
