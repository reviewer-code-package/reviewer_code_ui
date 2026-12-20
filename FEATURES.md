# Features et démarche

Ce document liste les fonctionnalités du front de la revue de code espacée et retrace, dans l'ordre, la manière dont le projet a été construit.
Pour l'installation et l'architecture détaillée, voir le [README](README.md). Le back correspondant est `clean_clode_test` (contrat `Swagger.yaml`).

## Liste des features

| # | Feature | Écran | Endpoint(s) | Dossier | Ce que ça fait |
|---|---|---|---|---|---|
| 1 | Noyau partagé | *(transverse)* | *(toutes)* | `shared` | Client HTTP (paramètres `tags` répétés, erreurs `{ "message": ... }` traduites en `ApiError`), hook `useAsyncAction` (chargement + erreur), composants `Badge`, `ErrorMessage`, `Loader`, `EmptyState`, utilitaires de date. |
| 2 | Référentiel des métriques | `/metrics` | `GET /metrics` | `features/metric` | Affiche les métriques avec leur libellé, leur unité et leur sens de comparaison (`≥` / `≤`). Fournit `useMetrics` et `MetricSelect` aux autres features. |
| 3 | Liste des fiches filtrée par tags | `/cards` | `GET /cards?tags=` | `features/card` | Affiche les fiches de l'utilisateur. Filtre par un ou plusieurs tags (saisie ou clic sur un tag) ; une fiche s'affiche si elle a au moins l'un des tags. |
| 4 | Création de fiche | `/cards` | `POST /cards` | `features/card` | Formulaire module / métrique / seuil / tags. Validation côté client identique aux invariants du back (module non vide, métrique choisie, seuil > 0), puis affichage des erreurs 400 du back. |
| 5 | Niveaux et planification | `/cards` | *(règle affichée)* | `features/card` | Niveau de chaque fiche (1 à 6, `Stabilisée`) et prochaine date de revue : dernière revue + délai du niveau (1, 2, 3, 5, 8, 13 jours) ; jamais revue → due tout de suite. |
| 6 | Évaluation d'une mesure | `/review-session` | `POST /cards/{cardId}/evaluation` | `features/evaluation` | Aperçu de la conformité d'une mesure sans modifier la fiche : conforme, écart mineur (≤ 20 %) ou écart majeur, avec l'écart et la conséquence sur le niveau. |
| 7 | Session de revue quotidienne | `/review-session` | `POST /review-sessions` | `features/reviewsession` | Démarre la session du jour ou d'une date simulée et liste les fiches dues. Affiche le 409 si une session existe déjà ce jour-là. La session est conservée dans le navigateur (`localStorage`). |
| 8 | Revue d'une fiche | `/review-session` | `PATCH /cards/{cardId}/review` | `features/reviewsession` | Mesure → aperçu → validation. Affiche l'ancien et le nouveau niveau et le mouvement (monte, recule, retour au niveau 1, stabilisée). Barre de progression de la session. |
| 9 | Dérogation | `/review-session` | `PATCH /cards/{cardId}/review` (`forceConformity`) | `features/reviewsession` | Case « Forcer la conformité », proposée seulement si l'aperçu n'est pas conforme et annulée si la mesure change. Le résultat signale « Dérogation appliquée » quand `waived` est vrai. |
| 10 | Navigation | `/` → `/cards` | *(aucun)* | `app` | Layout avec les onglets Fiches, Session de revue et Métriques ; toute route inconnue renvoie vers les fiches. |

## Comment le projet a été commencé et construit

Le projet suit le même **git flow** que le back (`feature/*` → `develop` → `release/*` → `main`, une PR par branche, merge commit) et du **TDD** : pour chaque feature, un commit `test(...)` rouge, puis un commit `feat(...)` qui le fait passer.

### Étape 0 : poser les bases (`feature/project-setup`)

1. Initialisation de Vite, React 19, TypeScript strict et React Router, avec la coquille de l'app (`src/app` : point d'entrée, layout, styles).
2. Outillage de test : Vitest, Testing Library et jsdom.
3. Noyau `shared`, test d'abord : client HTTP conforme aux erreurs du Swagger, `ApiError`, `useAsyncAction`, dates, composants d'interface génériques.

### Étape 1 : partir du plus simple (`feature/metrics`)

Le référentiel des métriques n'a aucune dépendance et un seul endpoint en lecture. Il a validé tout le chemin d'une feature (`models` → `api` → `hooks` → `components` → page → `index.ts`) avant d'attaquer les règles métier.

### Étape 2 : les fiches (`feature/cards`)

- modèles `Level` (délais, stabilisation) et `Card` (`scheduleOf`, `isDueOn`), `CardDraft` (validation du formulaire) ;
- hooks `useCards`, `useTagFilter`, `useCardForm` ;
- écran `/cards` : liste, filtre par tags, création.

### Étape 3 : l'évaluation (`feature/measure-evaluation`)

- modèle `Evaluation` (conformité, tolérance de 20 %, validation de la mesure) ;
- hook `useMeasureEvaluation` et composants `ConformityBadge`, `EvaluationResult`, réutilisés ensuite par la session.

### Étape 4 : le flux de revue (`feature/review-session`)

- modèles `ReviewSession` (progression) et `ReviewOutcome` (`levelMoveOf`) ;
- hooks `useReviewSession` (session du jour, conservation dans le navigateur) et `useCardReview` (mesure, aperçu, dérogation, revue) ;
- écran `/review-session`, puis branchement de toutes les routes dans l'app.

### Étape 5 : documentation et livraison

- README avec installation, écrans et architecture (`docs/readme`) ;
- branche `release/1.0.0` avec le CHANGELOG, mergée dans `main` puis reportée dans `develop` ;
- ce document (`docs/features`).

### En résumé

| Ordre | Branche | PR | Résultat |
|---|---|---|---|
| 1 | `feature/project-setup` | #1 | Outillage, coquille de l'app, noyau `shared` |
| 2 | `feature/metrics` | #9 | `GET /metrics`, écran `/metrics` |
| 3 | `feature/cards` | #10 | `GET /cards?tags=`, `POST /cards`, écran `/cards` |
| 4 | `feature/measure-evaluation` | #11 | `POST /cards/{cardId}/evaluation` |
| 5 | `feature/review-session` | #12 | `POST /review-sessions`, `PATCH /cards/{cardId}/review`, écran `/review-session` |
| 6 | `docs/readme` | #13 | README |
| 7 | `release/1.0.0` | #14, #15 | Version 1.0.0 sur `main`, reportée dans `develop` |
| 8 | `docs/features` | — | Ce document |

## Commits par branche

Chaque branche `feature/*` contient d'abord un commit `test(...)` (rouge), puis un commit `feat(...)` qui le fait passer. Les commits sont listés du plus ancien au plus récent.

### `main` (initialisation)

- `9683ea4` first commit

### `feature/project-setup`

- `f8da186` chore(setup): bootstrap Vite, React, TypeScript and Vitest with the app shell
- `46e7bb3` test(shared): specify HTTP client, API errors, async actions and dates
- `1661e3d` feat(shared): add HTTP client following the Swagger error contract, async action hook and UI primitives

### `feature/metrics`

- `0956d54` test(metric): specify metric targets, useMetrics hook and metric screens
- `1a41859` feat(metric): list available metrics through GET /metrics

### `feature/cards`

- `ee52b7b` test(card): specify levels, schedule, draft validation, tag filter and card screens
- `95931d5` feat(card): list cards filtered by tags and create cards through /cards

### `feature/measure-evaluation`

- `2fcde85` test(evaluation): specify conformity, deviation display and measure evaluation hook
- `d54ad6e` feat(evaluation): evaluate a measure against the card threshold through POST /cards/{cardId}/evaluation

### `feature/review-session`

- `205ffde` test(review): specify review session, card review with waiver and level moves
- `33c7f10` feat(review): start the daily review session and review proposed cards with optional waiver

### `docs/readme`

- `e025266` docs: add README with setup, screens and screaming architecture

### `release/1.0.0`

- `4e7a290` chore(release): add changelog for 1.0.0

### `docs/features`

- docs: add features list and project build steps
