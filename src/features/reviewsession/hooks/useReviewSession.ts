import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import type { IsoDate } from '../../../shared/utils/date';
import { reviewSessionApi } from '../api/reviewSessionApi';
import type { ReviewOutcome } from '../models/ReviewOutcome';
import { progressOf, type ReviewSession } from '../models/ReviewSession';

interface StoredSession {
  session: ReviewSession;
  outcomes: Record<string, ReviewOutcome>;
}

const STORAGE_KEY = 'clean-code-ui.review-session';

function loadStored(): StoredSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
}

/**
 * Session de revue en cours. Elle est conservée dans le navigateur, car le back
 * n'accepte qu'une session par jour : recharger la page ne doit pas la perdre.
 */
export function useReviewSession() {
  const [stored, setStored] = useState<StoredSession | null>(loadStored);
  const { run, loading, error } = useAsyncAction(reviewSessionApi.start);

  useEffect(() => {
    if (stored) localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    else localStorage.removeItem(STORAGE_KEY);
  }, [stored]);

  const start = useCallback(
    async (date?: IsoDate) => {
      const session = await run(date ? { date } : {});
      if (session) setStored({ session, outcomes: {} });
    },
    [run],
  );

  const recordOutcome = useCallback((outcome: ReviewOutcome) => {
    setStored((current) =>
      current ? { ...current, outcomes: { ...current.outcomes, [outcome.card.id]: outcome } } : current,
    );
  }, []);

  const close = useCallback(() => setStored(null), []);

  const progress = useMemo(
    () => (stored ? progressOf(stored.session, Object.keys(stored.outcomes)) : null),
    [stored],
  );

  return {
    session: stored?.session ?? null,
    outcomes: stored?.outcomes ?? {},
    progress,
    start,
    starting: loading,
    error,
    recordOutcome,
    close,
  };
}
