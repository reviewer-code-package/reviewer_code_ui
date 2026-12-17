import { useCallback, useEffect, useState } from 'react';
import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { metricApi } from '../api/metricApi';
import type { Metric, MetricCode } from '../models/Metric';

/** Référentiel des métriques, chargé une fois au montage. */
export function useMetrics() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const { run, loading, error } = useAsyncAction(metricApi.list);

  useEffect(() => {
    run().then((loaded) => loaded && setMetrics(loaded));
  }, [run]);

  const findMetric = useCallback(
    (code: MetricCode): Metric | undefined => metrics.find((metric) => metric.code === code),
    [metrics],
  );

  return { metrics, loading, error, findMetric };
}
