# Changelog

## 1.0.0 — 2026-12-10

Première version du front de la revue de code espacée, conforme au contrat `Swagger.yaml`.

### Features

- **metric** : référentiel des métriques et de leur sens de comparaison (`GET /metrics`).
- **card** : liste des fiches filtrée par tags (`GET /cards?tags=`) et création de fiche avec validation côté client (`POST /cards`). Affichage du niveau et de la prochaine date de revue.
- **evaluation** : aperçu de la conformité d'une mesure, sans modifier la fiche (`POST /cards/{cardId}/evaluation`).
- **reviewsession** : session du jour avec date simulable (`POST /review-sessions`), revue d'une fiche avec dérogation (`PATCH /cards/{cardId}/review`), progression et changement de niveau. La session est conservée dans le navigateur.

### Technique

- React 19, TypeScript strict, Vite, React Router.
- Screaming architecture : `models` / `api` / `hooks` / `components` / page par feature, noyau `shared`.
- 89 tests (Vitest + Testing Library) : modèles, hooks, composants et pages.
