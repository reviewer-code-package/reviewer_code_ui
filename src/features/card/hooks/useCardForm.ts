import { useState, type FormEvent } from 'react';
import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { cardApi } from '../api/cardApi';
import type { Card } from '../models/Card';
import {
  EMPTY_CARD_DRAFT,
  hasErrors,
  toCardUserData,
  validateCardDraft,
  type CardDraft,
  type CardDraftErrors,
} from '../models/CardDraft';

/** Saisie, validation côté client puis création d'une fiche (placée au niveau 1 par le back). */
export function useCardForm(onCreated: (card: Card) => void) {
  const [draft, setDraft] = useState<CardDraft>(EMPTY_CARD_DRAFT);
  const [errors, setErrors] = useState<CardDraftErrors>({});
  const { run, loading, error } = useAsyncAction(cardApi.create);

  const setField = <K extends keyof CardDraft>(field: K, value: CardDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event?: FormEvent) => {
    event?.preventDefault();
    const validation = validateCardDraft(draft);
    setErrors(validation);
    if (hasErrors(validation)) return;
    const created = await run(toCardUserData(draft));
    if (created) {
      setDraft(EMPTY_CARD_DRAFT);
      onCreated(created);
    }
  };

  return { draft, errors, setField, submit, submitting: loading, serverError: error };
}
