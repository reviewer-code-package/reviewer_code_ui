import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { cardApi } from '../features/card/api/cardApi';
import { metricApi } from '../features/metric/api/metricApi';
import { App } from './App';

describe('App', () => {
  it('ouvre les fiches par défaut et propose la navigation', async () => {
    vi.spyOn(metricApi, 'list').mockResolvedValue([]);
    vi.spyOn(cardApi, 'list').mockResolvedValue([]);
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Fiches de revue' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Session de revue' })).toHaveAttribute('href', '/review-session');
    expect(screen.getByRole('link', { name: 'Métriques' })).toHaveAttribute('href', '/metrics');
  });
});
