import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '../../../shared/models/ApiError';
import { evaluationApi } from '../api/evaluationApi';
import { anEvaluation } from '../testing/evaluationFixtures';
import { useMeasureEvaluation } from './useMeasureEvaluation';

describe('useMeasureEvaluation', () => {
  it("évalue la mesure pour la fiche donnée puis peut l'oublier", async () => {
    const evaluate = vi.spyOn(evaluationApi, 'evaluate').mockResolvedValue(anEvaluation());
    const { result } = renderHook(() => useMeasureEvaluation('card-1'));
    await act(() => result.current.evaluate(12));
    expect(evaluate).toHaveBeenCalledWith('card-1', 12);
    expect(result.current.evaluation).toEqual(anEvaluation());
    act(() => result.current.reset());
    expect(result.current.evaluation).toBeNull();
  });

  it('expose une fiche introuvable', async () => {
    vi.spyOn(evaluationApi, 'evaluate').mockRejectedValue(new ApiError(404, 'Card not found'));
    const { result } = renderHook(() => useMeasureEvaluation('unknown'));
    await act(() => result.current.evaluate(1));
    expect(result.current.error).toBe('Card not found');
    expect(result.current.evaluation).toBeNull();
  });
});
