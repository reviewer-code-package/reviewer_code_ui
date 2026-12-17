import { httpClient } from '../../../shared/api/httpClient';
import type { Card, CardUserData } from '../models/Card';

export const cardApi = {
  list: (tags: string[]) => httpClient.get<Card[]>('/cards', { tags: tags.length > 0 ? tags : undefined }),
  create: (data: CardUserData) => httpClient.post<Card>('/cards', data),
};
