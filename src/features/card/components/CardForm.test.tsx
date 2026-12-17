import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { METRICS } from '../../metric/testing/metricFixtures';
import { cardApi } from '../api/cardApi';
import { aCard } from '../testing/cardFixtures';
import { CardForm } from './CardForm';

describe('CardForm', () => {
  it('affiche les erreurs de validation sans appeler le back', async () => {
    const create = vi.spyOn(cardApi, 'create');
    render(<CardForm metrics={METRICS} onCreated={vi.fn()} />);
    await userEvent.click(screen.getByRole('button', { name: 'Créer la fiche' }));
    expect(screen.getByText('Le module est obligatoire.')).toBeInTheDocument();
    expect(screen.getByText('Choisissez une métrique.')).toBeInTheDocument();
    expect(create).not.toHaveBeenCalled();
  });

  it('indique le sens de comparaison de la métrique choisie puis crée la fiche', async () => {
    const created = aCard();
    vi.spyOn(cardApi, 'create').mockResolvedValue(created);
    const onCreated = vi.fn();
    render(<CardForm metrics={METRICS} onCreated={onCreated} />);

    await userEvent.type(screen.getByLabelText('Module'), 'src/a.ts');
    await userEvent.selectOptions(screen.getByLabelText('Métrique'), 'Couverture de test');
    expect(screen.getByText(/conforme si mesure ≥ seuil, en %/)).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText(/^Seuil/), '80');
    await userEvent.click(screen.getByRole('button', { name: 'Créer la fiche' }));

    expect(onCreated).toHaveBeenCalledWith(created);
  });
});
