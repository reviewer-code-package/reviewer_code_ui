import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { anOutcome, aSession } from '../testing/reviewFixtures';
import { SessionCardList } from './SessionCardList';
import { SessionProgressBar } from './SessionProgressBar';

describe('SessionCardList', () => {
  it("indique qu'il n'y a rien à revoir", () => {
    render(<SessionCardList cards={[]} outcomes={{}} findMetric={() => undefined} onReviewed={vi.fn()} />);
    expect(screen.getByText('Aucune fiche à revoir pour cette date.')).toBeInTheDocument();
  });

  it('distingue les fiches revues des fiches à revoir', () => {
    render(
      <SessionCardList cards={aSession().cards} outcomes={{ a: anOutcome() }} findMetric={() => undefined} onReviewed={vi.fn()} />,
    );
    expect(screen.getAllByRole('button', { name: 'Valider la revue' })).toHaveLength(1);
  });
});

describe('SessionProgressBar', () => {
  it('affiche le nombre de fiches revues', () => {
    render(<SessionProgressBar progress={{ reviewed: 1, total: 4, remaining: 3, isComplete: false }} />);
    expect(screen.getByText('1 / 4 fiches revues')).toBeInTheDocument();
  });
});
