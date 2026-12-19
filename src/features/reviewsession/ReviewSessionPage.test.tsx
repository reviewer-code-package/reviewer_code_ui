import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { metricApi } from '../metric/api/metricApi';
import { METRICS } from '../metric/testing/metricFixtures';
import { reviewSessionApi } from './api/reviewSessionApi';
import { ReviewSessionPage } from './ReviewSessionPage';
import { aSession } from './testing/reviewFixtures';

describe('ReviewSessionPage', () => {
  it('démarre la session et affiche les fiches proposées', async () => {
    vi.spyOn(metricApi, 'list').mockResolvedValue(METRICS);
    vi.spyOn(reviewSessionApi, 'start').mockResolvedValue(aSession());
    render(<ReviewSessionPage />);

    await userEvent.click(screen.getByRole('button', { name: 'Démarrer la session' }));
    expect(await screen.findByText('Session du 09/12/2026')).toBeInTheDocument();
    expect(screen.getByText('0 / 2 fiches revues')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Quitter la session' }));
    expect(screen.getByRole('button', { name: 'Démarrer la session' })).toBeInTheDocument();
  });
});
