import { describe, expect, it } from 'vitest';
import { ApiError, toErrorMessage } from './ApiError';

describe('ApiError', () => {
  it('reconnaît les conflits et les ressources introuvables', () => {
    expect(new ApiError(409, 'x').isConflict).toBe(true);
    expect(new ApiError(404, 'x').isNotFound).toBe(true);
    expect(new ApiError(400, 'x').isConflict).toBe(false);
  });

  it('traduit une erreur en message lisible', () => {
    expect(toErrorMessage(new ApiError(400, 'Seuil invalide'))).toBe('Seuil invalide');
    expect(toErrorMessage(new TypeError('Failed to fetch'))).toBe("Impossible de joindre l'API. Le back est-il démarré ?");
    expect(toErrorMessage('?')).toBe('Erreur inattendue');
  });
});
