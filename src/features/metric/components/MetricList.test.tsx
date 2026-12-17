import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { METRICS } from '../testing/metricFixtures';
import { MetricList } from './MetricList';

describe('MetricList', () => {
  it('affiche une ligne par métrique avec son sens de comparaison', () => {
    render(<MetricList metrics={METRICS} />);
    expect(screen.getAllByRole('row')).toHaveLength(METRICS.length + 1);
    expect(screen.getByText('Couverture de test')).toBeInTheDocument();
    expect(screen.getByText('≥ au moins le seuil')).toBeInTheDocument();
  });
});
