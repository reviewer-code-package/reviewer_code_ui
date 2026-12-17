import { describe, expect, it } from 'vitest';
import { parseTags, toCardUserData, validateCardDraft } from './CardDraft';

describe('CardDraft', () => {
  it('refuse un module vide, une métrique absente et un seuil ≤ 0', () => {
    expect(validateCardDraft({ module: '  ', metric: '', threshold: '0', tags: '' })).toEqual({
      module: 'Le module est obligatoire.',
      metric: 'Choisissez une métrique.',
      threshold: 'Le seuil doit être strictement positif.',
    });
  });

  it('accepte un brouillon valide et le convertit en données de fiche', () => {
    const draft = { module: ' src/a.ts ', metric: 'TEST_COVERAGE' as const, threshold: '80', tags: 'back, domain, back' };
    expect(validateCardDraft(draft)).toEqual({});
    expect(toCardUserData(draft)).toEqual({ module: 'src/a.ts', metric: 'TEST_COVERAGE', threshold: 80, tags: ['back', 'domain'] });
  });

  it('ignore les tags vides', () => {
    expect(parseTags(' , back ,, ')).toEqual(['back']);
  });
});
