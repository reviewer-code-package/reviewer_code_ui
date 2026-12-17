import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useTagFilter } from './useTagFilter';

describe('useTagFilter', () => {
  it('ajoute un tag une seule fois, sans espaces ni valeur vide', () => {
    const { result } = renderHook(() => useTagFilter());
    act(() => result.current.addTag(' back '));
    act(() => result.current.addTag('back'));
    act(() => result.current.addTag('   '));
    expect(result.current.tags).toEqual(['back']);
  });

  it('retire, bascule et efface les tags', () => {
    const { result } = renderHook(() => useTagFilter());
    act(() => result.current.toggleTag('back'));
    act(() => result.current.toggleTag('front'));
    act(() => result.current.toggleTag('back'));
    expect(result.current.tags).toEqual(['front']);
    act(() => result.current.removeTag('front'));
    expect(result.current.tags).toEqual([]);
    act(() => result.current.addTag('domain'));
    act(() => result.current.clear());
    expect(result.current.tags).toEqual([]);
  });
});
