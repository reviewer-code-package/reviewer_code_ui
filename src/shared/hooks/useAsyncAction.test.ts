import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ApiError } from '../models/ApiError';
import { useAsyncAction } from './useAsyncAction';

describe('useAsyncAction', () => {
  it("renvoie le résultat de l'action", async () => {
    const { result } = renderHook(() => useAsyncAction(async (a: number, b: number) => a + b));
    let sum: number | undefined;
    await act(async () => {
      sum = await result.current.run(2, 3);
    });
    expect(sum).toBe(5);
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("expose le message d'erreur sans lever d'exception", async () => {
    const { result } = renderHook(() =>
      useAsyncAction(async () => {
        throw new ApiError(400, 'Données invalides');
      }),
    );
    await act(async () => {
      await expect(result.current.run()).resolves.toBeUndefined();
    });
    expect(result.current.error).toBe('Données invalides');
    act(() => result.current.clearError());
    expect(result.current.error).toBeNull();
  });
});
