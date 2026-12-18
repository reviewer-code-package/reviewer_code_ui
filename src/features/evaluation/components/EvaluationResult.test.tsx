import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { anEvaluation, CONFORM_EVALUATION } from '../testing/evaluationFixtures';
import { EvaluationResult } from './EvaluationResult';

describe('EvaluationResult', () => {
  it("affiche l'écart et la conséquence d'un écart mineur", () => {
    render(<EvaluationResult evaluation={anEvaluation()} unit="lignes" />);
    expect(screen.getByText('Écart mineur')).toBeInTheDocument();
    expect(screen.getByText('Écart de 20 %')).toBeInTheDocument();
    expect(screen.getByText('12 lignes')).toBeInTheDocument();
    expect(screen.getByText('≤ 10 lignes')).toBeInTheDocument();
    expect(screen.getByText("La fiche reculera d'un niveau (minimum niveau 1).")).toBeInTheDocument();
  });

  it("n'affiche pas d'écart pour une mesure conforme", () => {
    render(<EvaluationResult evaluation={CONFORM_EVALUATION} showConsequence={false} />);
    expect(screen.getByText('Conforme')).toBeInTheDocument();
    expect(screen.queryByText(/Écart de/)).not.toBeInTheDocument();
    expect(screen.queryByText(/niveau suivant/)).not.toBeInTheDocument();
  });

  it('signale un écart majeur', () => {
    render(<EvaluationResult evaluation={anEvaluation({ measuredValue: 20, deviationRate: 1, conformity: 'MAJOR_DEVIATION' })} />);
    expect(screen.getByText('Écart majeur')).toBeInTheDocument();
    expect(screen.getByText('La fiche retournera au niveau 1.')).toBeInTheDocument();
  });
});
