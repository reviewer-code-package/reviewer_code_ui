import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '../../../shared/models/ApiError';
import { cardApi } from '../api/cardApi';
import { EMPTY_CARD_DRAFT } from '../models/CardDraft';
import { aCard } from '../testing/cardFixtures';
import { useCardForm } from './useCardForm';

function fillValidDraft(setField: ReturnType<typeof useCardForm>['setField']) {
  setField('module', 'src/a.ts');
  setField('metric', 'TEST_COVERAGE');
  setField('threshold', '80');
  setField('tags', 'back, domain');
}

describe('useCardForm', () => {
  it("n'appelle pas l'API si le brouillon est invalide", async () => {
    const create = vi.spyOn(cardApi, 'create');
    const { result } = renderHook(() => useCardForm(vi.fn()));
    await act(() => result.current.submit());
    expect(create).not.toHaveBeenCalled();
    expect(result.current.errors.module).toBe('Le module est obligatoire.');
  });

  it("efface l'erreur d'un champ dès qu'il est modifié", async () => {
    const { result } = renderHook(() => useCardForm(vi.fn()));
    await act(() => result.current.submit());
    act(() => result.current.setField('module', 'src/a.ts'));
    expect(result.current.errors.module).toBeUndefined();
  });

  it('crée la fiche, vide le formulaire et prévient le parent', async () => {
    const created = aCard();
    const create = vi.spyOn(cardApi, 'create').mockResolvedValue(created);
    const onCreated = vi.fn();
    const { result } = renderHook(() => useCardForm(onCreated));
    act(() => fillValidDraft(result.current.setField));
    await act(() => result.current.submit());
    expect(create).toHaveBeenCalledWith({ module: 'src/a.ts', metric: 'TEST_COVERAGE', threshold: 80, tags: ['back', 'domain'] });
    expect(onCreated).toHaveBeenCalledWith(created);
    expect(result.current.draft).toEqual(EMPTY_CARD_DRAFT);
  });

  it("garde la saisie et affiche l'erreur du back", async () => {
    vi.spyOn(cardApi, 'create').mockRejectedValue(new ApiError(400, 'Unknown metric'));
    const onCreated = vi.fn();
    const { result } = renderHook(() => useCardForm(onCreated));
    act(() => fillValidDraft(result.current.setField));
    await act(() => result.current.submit());
    expect(result.current.serverError).toBe('Unknown metric');
    expect(result.current.draft.module).toBe('src/a.ts');
    expect(onCreated).not.toHaveBeenCalled();
  });
});
