import { comparisonLabel, comparisonSymbol, type Metric } from '../models/Metric';

export interface MetricListProps {
  metrics: Metric[];
}

export function MetricList({ metrics }: MetricListProps) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Code</th>
          <th>Libellé</th>
          <th>Unité</th>
          <th>Sens de comparaison</th>
        </tr>
      </thead>
      <tbody>
        {metrics.map((metric) => (
          <tr key={metric.code}>
            <td>
              <code>{metric.code}</code>
            </td>
            <td>{metric.label}</td>
            <td>{metric.unit || '—'}</td>
            <td>
              {comparisonSymbol(metric.comparison)} {comparisonLabel(metric.comparison)} le seuil
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
