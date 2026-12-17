import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { metricApi } from '../metric/api/metricApi';
import { METRICS } from '../metric/testing/metricFixtures';
import { cardApi } from './api/cardApi';
import { CardsPage } from './CardsPage';
import { aCard } from './testing/cardFixtures';

describe('CardsPage', () => {
  it('liste les fiches et les filtre en cliquant sur un tag', async () => {
    vi.spyOn(metricApi, 'list').mockResolvedValue(METRICS);
    const list = vi.spyOn(cardApi, 'list').mockResolvedValue([aCard({ tags: ['back', 'domain'] })]);
    render(<CardsPage />);

    expect(await screen.findByText('src/order/OrderService.ts')).toBeInTheDocument();
    expect(screen.getByText('Complexité cyclomatique maximale', { selector: 'p' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '#domain' }));
    expect(list).toHaveBeenLastCalledWith(['domain']);
    expect(screen.getByRole('button', { name: '#domain ×' })).toBeInTheDocument();
  });
});
