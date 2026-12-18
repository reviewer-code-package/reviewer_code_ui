import { httpClient } from '../../../shared/api/httpClient';
import type { Evaluation } from '../models/Evaluation';

export const evaluationApi = {
  evaluate: (cardId: string, measuredValue: number) =>
    httpClient.post<Evaluation>(`/cards/${encodeURIComponent(cardId)}/evaluation`, { measuredValue }),
};
