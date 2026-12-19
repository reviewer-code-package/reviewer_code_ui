import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { aCard } from '../../card/testing/cardFixtures';
import { evaluationApi } from '../../evaluation/api/evaluationApi';
import { anEvaluation } from '../../evaluation/testing/evaluationFixtures';
import { COMPLEXITY } from '../../metric/testing/metricFixtures';
import { reviewSessionApi } from '../api/reviewSessionApi';
import { anOutcome } from '../testing/reviewFixtures';
import { CardReviewPanel } from './CardReviewPanel';

describe('CardReviewPanel', () => {
  it('évalue la mesure, propose la dérogation puis enregistre la revue', async () => {
    vi.spyOn(evaluationApi, 'evaluate').mockResolvedValue(anEvaluation());
    const review = vi.spyOn(reviewSessionApi, 'reviewCard').mockResolvedValue(anOutcome());
    const onReviewed = vi.fn();
    render(<CardReviewPanel card={aCard({ id: 'a' })} metric={COMPLEXITY} onReviewed={onReviewed} />);

    expect(screen.queryByLabelText(/Forcer la conformité/)).not.toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Mesure relevée'), '12');
    await userEvent.click(screen.getByRole('button', { name: 'Évaluer' }));
    expect(await screen.findByText('Écart mineur')).toBeInTheDocument();

    await userEvent.click(screen.getByLabelText(/Forcer la conformité/));
    await userEvent.click(screen.getByRole('button', { name: 'Valider la revue' }));
    expect(review).toHaveBeenCalledWith('a', { measuredValue: 12, forceConformity: true });
    expect(onReviewed).toHaveBeenCalledWith(anOutcome());
  });

  it('affiche le résultat quand la fiche a déjà été revue', () => {
    render(<CardReviewPanel card={aCard({ id: 'a' })} metric={COMPLEXITY} outcome={anOutcome()} onReviewed={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Valider la revue' })).not.toBeInTheDocument();
    expect(screen.getByText('Dérogation appliquée')).toBeInTheDocument();
    expect(screen.getByText('La fiche monte au niveau suivant.')).toBeInTheDocument();
  });
});
