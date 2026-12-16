import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '../models/ApiError';
import { httpClient } from './httpClient';

const fetchMock = vi.fn();

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

describe('httpClient', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockReset();
  });

  it('répète un paramètre de requête tableau (style form, explode)', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, []));
    await httpClient.get('/cards', { tags: ['back', 'front'] });
    expect(fetchMock.mock.calls[0][0]).toBe('http://localhost:8080/cards?tags=back&tags=front');
  });

  it('envoie le corps en JSON', async () => {
    fetchMock.mockResolvedValue(jsonResponse(201, { id: '1' }));
    await expect(httpClient.post('/cards', { module: 'a' })).resolves.toEqual({ id: '1' });
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(init.body).toBe('{"module":"a"}');
  });

  it("lève une ApiError avec le message de l'API", async () => {
    fetchMock.mockResolvedValue(jsonResponse(409, { message: 'Session déjà démarrée' }));
    await expect(httpClient.post('/review-sessions', {})).rejects.toEqual(new ApiError(409, 'Session déjà démarrée'));
  });

  it("garde un message par défaut quand l'erreur n'a pas de corps", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));
    await expect(httpClient.patch('/cards/x/review', {})).rejects.toEqual(new ApiError(404, 'Erreur HTTP 404'));
  });
});
