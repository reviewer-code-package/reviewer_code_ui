import { Badge } from '../../../shared/components/Badge';
import { LevelBadge } from '../../card';
import { EvaluationResult } from '../../evaluation';
import { levelMoveLabel, levelMoveOf, type ReviewOutcome } from '../models/ReviewOutcome';

export interface ReviewOutcomeSummaryProps {
  outcome: ReviewOutcome;
  unit?: string;
}

export function ReviewOutcomeSummary({ outcome, unit }: ReviewOutcomeSummaryProps) {
  return (
    <div className="outcome">
      <p className="outcome__levels">
        <LevelBadge level={outcome.previousLevel} /> → <LevelBadge level={outcome.card.level} />
        {outcome.waived && <Badge tone="warning">Dérogation appliquée</Badge>}
      </p>
      <p>{levelMoveLabel(levelMoveOf(outcome))}</p>
      <EvaluationResult evaluation={outcome.evaluation} unit={unit} showConsequence={false} />
    </div>
  );
}
