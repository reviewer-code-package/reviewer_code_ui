import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StartSessionForm } from './StartSessionForm';

describe('StartSessionForm', () => {
  it("démarre la session du jour sans date (date par défaut du back)", async () => {
    const onStart = vi.fn();
    render(<StartSessionForm starting={false} onStart={onStart} />);
    await userEvent.click(screen.getByRole('button', { name: 'Démarrer la session' }));
    expect(onStart).toHaveBeenCalledWith(undefined);
  });

  it('démarre une session à une date simulée', async () => {
    const onStart = vi.fn();
    render(<StartSessionForm starting={false} onStart={onStart} />);
    fireEvent.change(screen.getByLabelText('Date de la session'), { target: { value: '2030-01-15' } });
    await userEvent.click(screen.getByRole('button', { name: 'Démarrer la session' }));
    expect(onStart).toHaveBeenCalledWith('2030-01-15');
  });
});
