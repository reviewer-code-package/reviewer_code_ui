import { ErrorMessage } from '../../shared/components/ErrorMessage';
import { formatDate } from '../../shared/utils/date';
import { useMetrics } from '../metric';
import { SessionCardList } from './components/SessionCardList';
import { SessionProgressBar } from './components/SessionProgressBar';
import { StartSessionForm } from './components/StartSessionForm';
import { useReviewSession } from './hooks/useReviewSession';

export function ReviewSessionPage() {
  const { findMetric } = useMetrics();
  const { session, outcomes, progress, start, starting, error, recordOutcome, close } = useReviewSession();

  if (!session || !progress) {
    return (
      <section className="page">
        <h1>Session de revue</h1>
        <p className="page__intro">Démarrez la session du jour pour obtenir les fiches dont le délai de revue est écoulé.</p>
        <StartSessionForm starting={starting} onStart={start} />
        <ErrorMessage message={error} />
      </section>
    );
  }

  return (
    <section className="page">
      <header className="page__header">
        <h1>Session du {formatDate(session.date)}</h1>
        <button type="button" className="button button--secondary" onClick={close}>
          {progress.isComplete ? 'Terminer la session' : 'Quitter la session'}
        </button>
      </header>
      <SessionProgressBar progress={progress} />
      {progress.isComplete && progress.total > 0 && <p className="success-message">Toutes les fiches ont été revues 🎉</p>}
      {!progress.isComplete && progress.reviewed > 0 && (
        <p className="muted">Les fiches non revues seront reproposées à la session suivante.</p>
      )}
      <SessionCardList cards={session.cards} outcomes={outcomes} findMetric={findMetric} onReviewed={recordOutcome} />
    </section>
  );
}
