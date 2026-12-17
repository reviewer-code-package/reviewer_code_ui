import type { MetricCode } from '../../metric';
import type { CardUserData } from './Card';

/** Formulaire de création tel que saisi (tout en texte), avant validation. */
export interface CardDraft {
  module: string;
  metric: MetricCode | '';
  threshold: string;
  tags: string;
}

export type CardDraftErrors = Partial<Record<keyof CardDraft, string>>;

export const EMPTY_CARD_DRAFT: CardDraft = { module: '', metric: '', threshold: '', tags: '' };

export function parseTags(raw: string): string[] {
  const tags = raw
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);
  return [...new Set(tags)];
}

/** Mêmes invariants que les value objects du back : module non vide, métrique connue, seuil > 0. */
export function validateCardDraft(draft: CardDraft): CardDraftErrors {
  const errors: CardDraftErrors = {};
  if (draft.module.trim() === '') errors.module = 'Le module est obligatoire.';
  if (draft.metric === '') errors.metric = 'Choisissez une métrique.';
  const threshold = Number(draft.threshold);
  if (draft.threshold.trim() === '' || Number.isNaN(threshold)) errors.threshold = 'Le seuil doit être un nombre.';
  else if (threshold <= 0) errors.threshold = 'Le seuil doit être strictement positif.';
  return errors;
}

export function hasErrors(errors: CardDraftErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** À n'appeler que sur un brouillon valide. */
export function toCardUserData(draft: CardDraft): CardUserData {
  return {
    module: draft.module.trim(),
    metric: draft.metric as MetricCode,
    threshold: Number(draft.threshold),
    tags: parseTags(draft.tags),
  };
}
