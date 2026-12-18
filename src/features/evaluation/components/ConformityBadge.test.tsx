import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ConformityBadge } from './ConformityBadge';

describe('ConformityBadge', () => {
  it.each([
    ['CONFORM', 'Conforme', 'badge--success'],
    ['MINOR_DEVIATION', 'Écart mineur', 'badge--warning'],
    ['MAJOR_DEVIATION', 'Écart majeur', 'badge--danger'],
  ] as const)('%s', (conformity, label, className) => {
    render(<ConformityBadge conformity={conformity} />);
    expect(screen.getByText(label)).toHaveClass(className);
  });
});
