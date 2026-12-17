import type { Metric, MetricCode } from '../models/Metric';

export interface MetricSelectProps {
  id?: string;
  metrics: Metric[];
  value: MetricCode | '';
  onChange: (code: MetricCode) => void;
}

export function MetricSelect({ id, metrics, value, onChange }: MetricSelectProps) {
  return (
    <select id={id} value={value} onChange={(event) => onChange(event.target.value as MetricCode)}>
      <option value="" disabled>
        Choisir une métrique
      </option>
      {metrics.map((metric) => (
        <option key={metric.code} value={metric.code}>
          {metric.label}
        </option>
      ))}
    </select>
  );
}
