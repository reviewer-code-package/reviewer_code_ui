import { ErrorMessage } from '../../../shared/components/ErrorMessage';
import { LevelBadge, type Card } from '../../card';
import { EvaluationResult } from '../../evaluation';
import { describeTarget, type Metric } from '../../metric';
import { useCardReview } from '../hooks/useCardReview';
import type { ReviewOutcome } from '../models/ReviewOutcome';
import { ReviewOutcomeSummary } from './ReviewOutcomeSummary';

export interface CardReviewPanelProps {
  card: Card;
  metric?: Metric;
  outcome?: ReviewOutcome;
  onReviewed: (outcome: ReviewOutcome) => void;
}

export function CardReviewPanel({ card, metric, outcome, onReviewed }: CardReviewPanelProps) {
  return (
    <article className={`card-item ${outcome ? 'card-item--done' : ''}`}>
      <header className="card-item__header">
        <code className="card-item__module">{card.module}</code>
        <LevelBadge level={card.level} />
      </header>
      <p className="card-item__metric">
        {metric?.label ?? card.metric}
        <strong> {metric ? describeTarget(metric, card.threshold) : card.threshold}</strong>
      </p>
      {outcome ? (
        <ReviewOutcomeSummary outcome={outcome} unit={metric?.unit} />
      ) : (
        <ReviewForm card={card} metric={metric} onReviewed={onReviewed} />
      )}
    </article>
  );
}

interface ReviewFormProps {
  card: Card;
  metric?: Metric;
  onReviewed: (outcome: ReviewOutcome) => void;
}

function ReviewForm({ card, metric, onReviewed }: ReviewFormProps) {
  const review = useCardReview(card.id, onReviewed);
  const inputId = `measure-${card.id}`;

  return (
    <div className="review-form">
      <label htmlFor={inputId}>Mesure relevée{metric?.unit && ` (${metric.unit})`}</label>
      <div className="review-form__row">
        <input
          id={inputId}
          type="number"
          min="0"
          step="any"
          value={review.measure}
          onChange={(event) => review.setMeasure(event.target.value)}
        />
        <button type="button" className="button button--secondary" onClick={review.preview} disabled={review.evaluating}>
          {review.evaluating ? 'Évaluation…' : 'Évaluer'}
        </button>
      </div>
      {review.measureError && <span className="field-error">{review.measureError}</span>}

      {review.evaluation && <EvaluationResult evaluation={review.evaluation} unit={metric?.unit} />}

      {review.canWaive && (
        <label className="checkbox">
          <input
            type="checkbox"
            checked={review.forceConformity}
            onChange={(event) => review.setForceConformity(event.target.checked)}
          />
          Forcer la conformité (dérogation)
        </label>
      )}

      <ErrorMessage message={review.error} />
      <button type="button" className="button" onClick={review.submit} disabled={review.submitting}>
        {review.submitting ? 'Enregistrement…' : 'Valider la revue'}
      </button>
    </div>
  );
}
