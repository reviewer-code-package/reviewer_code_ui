import { useState } from 'react';
import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { isConform, useMeasureEvaluation, validateMeasure } from '../../evaluation';
import { reviewSessionApi } from '../api/reviewSessionApi';
import type { ReviewOutcome } from '../models/ReviewOutcome';

/**
 * Revue d'une fiche proposée : saisie de la mesure, aperçu de l'évaluation
 * (sans effet sur la fiche), dérogation éventuelle, puis enregistrement.
 */
export function useCardReview(cardId: string, onReviewed: (outcome: ReviewOutcome) => void) {
  const [measure, setMeasureValue] = useState('');
  const [forceConformity, setForceConformity] = useState(false);
  const [measureError, setMeasureError] = useState<string | null>(null);
  const { evaluation, evaluate, evaluating, error: evaluationError, reset } = useMeasureEvaluation(cardId);
  const { run, loading: submitting, error: reviewError } = useAsyncAction(reviewSessionApi.reviewCard);

  const setMeasure = (value: string) => {
    setMeasureValue(value);
    setMeasureError(null);
    setForceConformity(false);
    reset();
  };

  const validMeasure = (): number | null => {
    const validation = validateMeasure(measure);
    setMeasureError(validation);
    return validation ? null : Number(measure);
  };

  const preview = async () => {
    const value = validMeasure();
    if (value !== null) await evaluate(value);
  };

  const submit = async () => {
    const value = validMeasure();
    if (value === null) return;
    const outcome = await run(cardId, { measuredValue: value, forceConformity });
    if (outcome) onReviewed(outcome);
  };

  /** La dérogation n'a de sens que si la mesure n'est pas conforme. */
  const canWaive = evaluation !== null && !isConform(evaluation);

  return {
    measure,
    setMeasure,
    measureError,
    evaluation,
    preview,
    evaluating,
    canWaive,
    forceConformity: canWaive && forceConformity,
    setForceConformity,
    submit,
    submitting,
    error: reviewError ?? evaluationError,
  };
}
