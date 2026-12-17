import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { cardApi } from '../api/cardApi';
import { aCard } from '../testing/cardFixtures';
import { useCards } from './useCards';

describe('useCards', () => {
  it('charge les fiches filtrées et recharge quand le filtre change', async () => {
    const list = vi.spyOn(cardApi, 'list').mockResolvedValue([aCard()]);
    const { result, rerender } = renderHook(({ tags }) => useCards(tags), { initialProps: { tags: [] as string[] } });
    await waitFor(() => expect(result.current.cards).toEqual([aCard()]));
    expect(list).toHaveBeenLastCalledWith([]);

    rerender({ tags: ['back'] });
    await waitFor(() => expect(list).toHaveBeenLastCalledWith(['back']));
  });

  it('ne recharge pas si le filtre a le même contenu', async () => {
    const list = vi.spyOn(cardApi, 'list').mockResolvedValue([]);
    const { rerender } = renderHook(({ tags }) => useCards(tags), { initialProps: { tags: ['back'] } });
    await waitFor(() => expect(list).toHaveBeenCalledTimes(1));
    rerender({ tags: ['back'] });
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(list).toHaveBeenCalledTimes(1);
  });
});
