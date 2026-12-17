import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { metricApi } from './api/metricApi';
import { MetricsPage } from './MetricsPage';
import { METRICS } from './testing/metricFixtures';

describe('MetricsPage', () => {
  it('affiche le référentiel chargé depuis le back', async () => {
    vi.spyOn(metricApi, 'list').mockResolvedValue(METRICS);
    render(<MetricsPage />);
    expect(await screen.findByText('Couverture de test')).toBeInTheDocument();
  });
});
