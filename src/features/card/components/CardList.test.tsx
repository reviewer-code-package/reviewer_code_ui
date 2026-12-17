import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aCard } from '../testing/cardFixtures';
import { CardList } from './CardList';

describe('CardList', () => {
  it('affiche un message quand aucune fiche ne correspond', () => {
    render(<CardList cards={[]} findMetric={() => undefined} />);
    expect(screen.getByText('Aucune fiche ne correspond.')).toBeInTheDocument();
  });

  it('affiche une carte par fiche', () => {
    render(<CardList cards={[aCard({ id: 'a' }), aCard({ id: 'b', module: 'src/b.ts' })]} findMetric={() => undefined} />);
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
});
