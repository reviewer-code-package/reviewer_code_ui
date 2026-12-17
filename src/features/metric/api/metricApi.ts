import { httpClient } from '../../../shared/api/httpClient';
import type { Metric } from '../models/Metric';

export const metricApi = {
  list: () => httpClient.get<Metric[]>('/metrics'),
};
