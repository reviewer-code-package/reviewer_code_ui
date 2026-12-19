import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '../../../shared/models/ApiError';
import { reviewSessionApi } from '../api/reviewSessionApi';
import { anOutcome, aSession } from '../testing/reviewFixtures';
import { useReviewSession } from './useReviewSession';

describe('useReviewSession', () => {
  it("démarre la session du jour sans date, ou une date simulée", async () => {
    const start = vi.spyOn(reviewSessionApi, 'start').mockResolvedValue(aSession());
    const { result } = renderHook(() => useReviewSession());
    await act(() => result.current.start());
    expect(start).toHaveBeenLastCalledWith({});
    await act(() => result.current.start('2026-12-20'));
    expect(start).toHaveBeenLastCalledWith({ date: '2026-12-20' });
    expect(result.current.session).toEqual(aSession());
    expect(result.current.progress).toEqual({ reviewed: 0, total: 2, remaining: 2, isComplete: false });
  });

  it('affiche le conflit quand une session existe déjà ce jour-là', async () => {
    vi.spyOn(reviewSessionApi, 'start').mockRejectedValue(new ApiError(409, 'A review session has already been done'));
    const { result } = renderHook(() => useReviewSession());
    await act(() => result.current.start());
    expect(result.current.error).toBe('A review session has already been done');
    expect(result.current.session).toBeNull();
  });

  it('enregistre les revues et fait avancer la progression', async () => {
    vi.spyOn(reviewSessionApi, 'start').mockResolvedValue(aSession());
    const { result } = renderHook(() => useReviewSession());
    await act(() => result.current.start());
    act(() => result.current.recordOutcome(anOutcome()));
    expect(result.current.outcomes.a).toEqual(anOutcome());
    expect(result.current.progress?.reviewed).toBe(1);
  });

  it('retrouve la session après un rechargement, et l’oublie à la fermeture', async () => {
    vi.spyOn(reviewSessionApi, 'start').mockResolvedValue(aSession());
    const first = renderHook(() => useReviewSession());
    await act(() => first.result.current.start());
    act(() => first.result.current.recordOutcome(anOutcome()));
    first.unmount();

    const reloaded = renderHook(() => useReviewSession());
    expect(reloaded.result.current.session).toEqual(aSession());
    expect(reloaded.result.current.progress?.reviewed).toBe(1);

    act(() => reloaded.result.current.close());
    expect(reloaded.result.current.session).toBeNull();
    expect(localStorage.length).toBe(0);
  });
});
