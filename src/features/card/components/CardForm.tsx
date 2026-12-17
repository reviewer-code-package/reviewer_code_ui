import { ErrorMessage } from '../../../shared/components/ErrorMessage';
import { comparisonSymbol, MetricSelect, type Metric } from '../../metric';
import { useCardForm } from '../hooks/useCardForm';
import type { Card } from '../models/Card';

export interface CardFormProps {
  metrics: Metric[];
  onCreated: (card: Card) => void;
}

export function CardForm({ metrics, onCreated }: CardFormProps) {
  const { draft, errors, setField, submit, submitting, serverError } = useCardForm(onCreated);
  const selectedMetric = metrics.find((metric) => metric.code === draft.metric);

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>Nouvelle fiche</h2>

      <label htmlFor="card-module">Module</label>
      <input
        id="card-module"
        placeholder="src/order/OrderService.ts"
        value={draft.module}
        onChange={(event) => setField('module', event.target.value)}
      />
      <FieldError message={errors.module} />

      <label htmlFor="card-metric">Métrique</label>
      <MetricSelect id="card-metric" metrics={metrics} value={draft.metric} onChange={(code) => setField('metric', code)} />
      <FieldError message={errors.metric} />

      <label htmlFor="card-threshold">
        Seuil
        {selectedMetric && (
          <span className="muted">
            {' '}
            (conforme si mesure {comparisonSymbol(selectedMetric.comparison)} seuil{selectedMetric.unit && `, en ${selectedMetric.unit}`})
          </span>
        )}
      </label>
      <input
        id="card-threshold"
        type="number"
        min="0"
        step="any"
        value={draft.threshold}
        onChange={(event) => setField('threshold', event.target.value)}
      />
      <FieldError message={errors.threshold} />

      <label htmlFor="card-tags">Tags (séparés par des virgules)</label>
      <input
        id="card-tags"
        placeholder="back, domain"
        value={draft.tags}
        onChange={(event) => setField('tags', event.target.value)}
      />

      <ErrorMessage message={serverError} />
      <button type="submit" className="button" disabled={submitting}>
        {submitting ? 'Création…' : 'Créer la fiche'}
      </button>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="field-error">{message}</span> : null;
}
