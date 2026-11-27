# TAMPON !

Jeu idle / incremental pour navigateur. Tu es le dernier guichetier d'une administration sans fin : tamponne les formulaires d'une file d'attente qui ne s'arrête jamais, et qui devient de plus en plus étrange.

## Lancer le jeu

Prérequis : Node.js 20 ou plus récent.

```bash
npm install
npm run dev        # serveur de développement (http://localhost:5173)
npm run build      # build de production dans dist/
npm run preview    # sert la build de production
npm test           # tests unitaires (Vitest)
npm run lint       # analyse statique (oxlint)
```

## Contrôles

| Action | Contrôle |
|---|---|
| Tamponner | Clic sur le formulaire (dans le cadre réservé = tampon parfait) |
| Tamponner au clavier | Espace ou Entrée, le formulaire ayant le focus |
| Servir un usager prioritaire | Clic sur le ticket doré quand il apparaît |
| Menu debug | F1 |
| Fermer une fenêtre | Échap |

## Stack

React 19, TypeScript strict, Vite, Tailwind CSS 4, Zustand, Motion, Lucide, break_infinity.js (grands nombres), Vitest.

## Organisation

- `src/data/` — toutes les valeurs de jeu (personnel, améliorations, succès, usagers, équilibrage). Aucune valeur économique dans le code.
- `src/features/` — logique par domaine (économie, gameplay, améliorations, progression, succès, prestige, paramètres, debug) et leurs composants.
- `src/stores/` — état global (Zustand).
- `src/services/` — boucle de jeu, sauvegarde, hors ligne, bus d'événements.
- `Docs/` — GDD, backlog, journal, décisions, changelog, recherches.
- `ArtDirection/` — bible artistique, moodboards, logos, key art.

Voir `CLAUDE.md` pour les règles de développement.
