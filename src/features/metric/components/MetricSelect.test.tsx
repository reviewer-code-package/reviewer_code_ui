import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { METRICS } from '../testing/metricFixtures';
import { MetricSelect } from './MetricSelect';

describe('MetricSelect', () => {
  it('remonte le code de la métrique choisie', async () => {
    const onChange = vi.fn();
    render(<MetricSelect metrics={METRICS} value="" onChange={onChange} />);
    await userEvent.selectOptions(screen.getByRole('combobox'), 'Couverture de test');
    expect(onChange).toHaveBeenCalledWith('TEST_COVERAGE');
  });
});
