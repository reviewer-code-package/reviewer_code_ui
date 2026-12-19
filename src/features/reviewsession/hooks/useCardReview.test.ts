import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { evaluationApi } from '../../evaluation/api/evaluationApi';
import { anEvaluation, CONFORM_EVALUATION } from '../../evaluation/testing/evaluationFixtures';
import { reviewSessionApi } from '../api/reviewSessionApi';
import { anOutcome } from '../testing/reviewFixtures';
import { useCardReview } from './useCardReview';

describe('useCardReview', () => {
  it('refuse une mesure invalide sans appeler le back', async () => {
    const review = vi.spyOn(reviewSessionApi, 'reviewCard');
    const { result } = renderHook(() => useCardReview('a', vi.fn()));
    act(() => result.current.setMeasure('-3'));
    await act(() => result.current.submit());
    expect(result.current.measureError).toBe('La mesure doit être positive ou nulle.');
    expect(review).not.toHaveBeenCalled();
  });

  it("ne propose la dérogation que si l'aperçu n'est pas conforme", async () => {
    const evaluate = vi.spyOn(evaluationApi, 'evaluate').mockResolvedValue(CONFORM_EVALUATION);
    const { result } = renderHook(() => useCardReview('a', vi.fn()));
    act(() => result.current.setMeasure('8'));
    await act(() => result.current.preview());
    expect(result.current.canWaive).toBe(false);

    evaluate.mockResolvedValue(anEvaluation());
    act(() => result.current.setMeasure('12'));
    await act(() => result.current.preview());
    expect(result.current.canWaive).toBe(true);
  });

  it('envoie la dérogation choisie et remonte le résultat', async () => {
    vi.spyOn(evaluationApi, 'evaluate').mockResolvedValue(anEvaluation());
    const review = vi.spyOn(reviewSessionApi, 'reviewCard').mockResolvedValue(anOutcome());
    const onReviewed = vi.fn();
    const { result } = renderHook(() => useCardReview('a', onReviewed));
    act(() => result.current.setMeasure('12'));
    await act(() => result.current.preview());
    act(() => result.current.setForceConformity(true));
    await act(() => result.current.submit());
    expect(review).toHaveBeenCalledWith('a', { measuredValue: 12, forceConformity: true });
    expect(onReviewed).toHaveBeenCalledWith(anOutcome());
  });

  it("annule la dérogation quand la mesure change", async () => {
    vi.spyOn(evaluationApi, 'evaluate').mockResolvedValue(anEvaluation());
    const review = vi.spyOn(reviewSessionApi, 'reviewCard').mockResolvedValue(anOutcome());
    const { result } = renderHook(() => useCardReview('a', vi.fn()));
    act(() => result.current.setMeasure('12'));
    await act(() => result.current.preview());
    act(() => result.current.setForceConformity(true));
    act(() => result.current.setMeasure('13'));
    expect(result.current.forceConformity).toBe(false);
    await act(() => result.current.submit());
    expect(review).toHaveBeenCalledWith('a', { measuredValue: 13, forceConformity: false });
  });
});
