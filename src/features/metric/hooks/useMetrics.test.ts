import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '../../../shared/models/ApiError';
import { metricApi } from '../api/metricApi';
import { COVERAGE, METRICS } from '../testing/metricFixtures';
import { useMetrics } from './useMetrics';

describe('useMetrics', () => {
  it('charge le référentiel et retrouve une métrique par son code', async () => {
    vi.spyOn(metricApi, 'list').mockResolvedValue(METRICS);
    const { result } = renderHook(() => useMetrics());
    await waitFor(() => expect(result.current.metrics).toEqual(METRICS));
    expect(result.current.findMetric('TEST_COVERAGE')).toEqual(COVERAGE);
    expect(result.current.findMetric('DUPLICATION_RATE')).toBeUndefined();
  });

  it("expose l'erreur de chargement", async () => {
    vi.spyOn(metricApi, 'list').mockRejectedValue(new ApiError(500, 'Erreur serveur'));
    const { result } = renderHook(() => useMetrics());
    await waitFor(() => expect(result.current.error).toBe('Erreur serveur'));
  });
});
