import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TagFilterBar, type TagFilterBarProps } from './TagFilterBar';

function renderBar(overrides: Partial<TagFilterBarProps> = {}) {
  const props: TagFilterBarProps = {
    activeTags: [],
    suggestions: [],
    onAdd: vi.fn(),
    onRemove: vi.fn(),
    onClear: vi.fn(),
    ...overrides,
  };
  render(<TagFilterBar {...props} />);
  return props;
}

describe('TagFilterBar', () => {
  it('ajoute le tag saisi puis vide le champ', async () => {
    const props = renderBar();
    const input = screen.getByPlaceholderText(/Filtrer par tag/);
    await userEvent.type(input, 'back{Enter}');
    expect(props.onAdd).toHaveBeenCalledWith('back');
    expect(input).toHaveValue('');
  });

  it('retire un tag actif ou les efface tous', async () => {
    const props = renderBar({ activeTags: ['back', 'front'] });
    await userEvent.click(screen.getByRole('button', { name: '#front ×' }));
    expect(props.onRemove).toHaveBeenCalledWith('front');
    await userEvent.click(screen.getByRole('button', { name: 'Tout effacer' }));
    expect(props.onClear).toHaveBeenCalled();
  });
});
