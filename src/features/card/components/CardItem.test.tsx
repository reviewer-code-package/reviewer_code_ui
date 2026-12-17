import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { COMPLEXITY } from '../../metric/testing/metricFixtures';
import { aCard } from '../testing/cardFixtures';
import { CardItem } from './CardItem';

describe('CardItem', () => {
  it('affiche le module, la cible, le niveau et la planification', () => {
    render(<CardItem card={aCard({ level: 'LEVEL_3', lastReviewDate: '2026-12-01' })} metric={COMPLEXITY} />);
    expect(screen.getByText('src/order/OrderService.ts')).toBeInTheDocument();
    expect(screen.getByText('≤ 10', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('Niveau 3')).toBeInTheDocument();
    expect(screen.getByText('Dernière revue le 01/12/2026 · prochaine le 04/12/2026')).toBeInTheDocument();
  });

  it("signale une fiche jamais revue et une fiche stabilisée", () => {
    const { rerender } = render(<CardItem card={aCard()} />);
    expect(screen.getByText(/Jamais revue/)).toBeInTheDocument();
    rerender(<CardItem card={aCard({ level: 'STABILIZED', lastReviewDate: '2026-01-01' })} />);
    expect(screen.getByText('Sortie du système de revue')).toBeInTheDocument();
  });

  it('permet de filtrer en cliquant sur un tag', async () => {
    const onTagClick = vi.fn();
    render(<CardItem card={aCard({ tags: ['back', 'domain'] })} onTagClick={onTagClick} />);
    await userEvent.click(screen.getByRole('button', { name: '#domain' }));
    expect(onTagClick).toHaveBeenCalledWith('domain');
  });
});
