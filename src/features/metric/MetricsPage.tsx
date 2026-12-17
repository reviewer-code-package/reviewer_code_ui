import { ErrorMessage } from '../../shared/components/ErrorMessage';
import { Loader } from '../../shared/components/Loader';
import { MetricList } from './components/MetricList';
import { useMetrics } from './hooks/useMetrics';

export function MetricsPage() {
  const { metrics, loading, error } = useMetrics();

  return (
    <section className="page">
      <h1>Référentiel des métriques</h1>
      <p className="page__intro">Les métriques qu'une fiche de revue peut surveiller, avec leur sens de comparaison au seuil.</p>
      <ErrorMessage message={error} />
      {loading ? <Loader /> : <MetricList metrics={metrics} />}
    </section>
  );
}
