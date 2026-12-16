import { useCallback, useState } from 'react';
import { toErrorMessage } from '../models/ApiError';

/** Exécute une action asynchrone en exposant son état de chargement et son erreur. */
export function useAsyncAction<Args extends unknown[], Result>(action: (...args: Args) => Promise<Result>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (...args: Args): Promise<Result | undefined> => {
      setLoading(true);
      setError(null);
      try {
        return await action(...args);
      } catch (caught) {
        setError(toErrorMessage(caught));
        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [action],
  );

  const clearError = useCallback(() => setError(null), []);

  return { run, loading, error, clearError };
}
