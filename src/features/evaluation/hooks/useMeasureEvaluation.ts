import { useCallback, useState } from 'react';
import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { evaluationApi } from '../api/evaluationApi';
import type { Evaluation } from '../models/Evaluation';

/** Évalue une mesure contre le seuil d'une fiche, sans la modifier. */
export function useMeasureEvaluation(cardId: string) {
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const { run, loading, error, clearError } = useAsyncAction(evaluationApi.evaluate);

  const evaluate = useCallback(
    async (measuredValue: number) => {
      const result = await run(cardId, measuredValue);
      setEvaluation(result ?? null);
      return result;
    },
    [run, cardId],
  );

  const reset = useCallback(() => {
    setEvaluation(null);
    clearError();
  }, [clearError]);

  return { evaluation, evaluate, evaluating: loading, error, reset };
}
