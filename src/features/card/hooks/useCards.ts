import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { cardApi } from '../api/cardApi';
import type { Card } from '../models/Card';

/** Fiches de l'utilisateur, rechargées à chaque changement de filtre. */
export function useCards(tags: string[]) {
  const [cards, setCards] = useState<Card[]>([]);
  const { run, loading, error } = useAsyncAction(cardApi.list);
  const tagsKey = tags.join('\u0000');
  const stableTags = useMemo(() => (tagsKey ? tagsKey.split('\u0000') : []), [tagsKey]);

  const reload = useCallback(async () => {
    const loaded = await run(stableTags);
    if (loaded) setCards(loaded);
  }, [run, stableTags]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { cards, loading, error, reload };
}
