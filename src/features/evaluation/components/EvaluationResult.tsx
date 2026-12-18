import { comparisonSymbol, formatValue } from '../../metric';
import { conformityConsequence, formatDeviationRate, isConform, type Evaluation } from '../models/Evaluation';
import { ConformityBadge } from './ConformityBadge';

export interface EvaluationResultProps {
  evaluation: Evaluation;
  unit?: string;
  showConsequence?: boolean;
}

export function EvaluationResult({ evaluation, unit = '', showConsequence = true }: EvaluationResultProps) {
  return (
    <div className={`evaluation evaluation--${evaluation.conformity.toLowerCase()}`}>
      <div className="evaluation__header">
        <ConformityBadge conformity={evaluation.conformity} />
        {!isConform(evaluation) && <span>Écart de {formatDeviationRate(evaluation.deviationRate)}</span>}
      </div>
      <p>
        Mesure <strong>{formatValue(evaluation.measuredValue, unit)}</strong> · attendu{' '}
        <strong>
          {comparisonSymbol(evaluation.comparison)} {formatValue(evaluation.threshold, unit)}
        </strong>
      </p>
      {showConsequence && <p className="muted">{conformityConsequence(evaluation.conformity)}</p>}
    </div>
  );
}
