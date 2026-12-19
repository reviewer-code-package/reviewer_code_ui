import { httpClient } from '../../../shared/api/httpClient';
import type { ReviewOutcome, ReviewRequest } from '../models/ReviewOutcome';
import type { ReviewSession, ReviewSessionRequest } from '../models/ReviewSession';

export const reviewSessionApi = {
  start: (request: ReviewSessionRequest) => httpClient.post<ReviewSession>('/review-sessions', request),
  reviewCard: (cardId: string, request: ReviewRequest) =>
    httpClient.patch<ReviewOutcome>(`/cards/${encodeURIComponent(cardId)}/review`, request),
};
