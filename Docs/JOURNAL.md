# Journal de développement — TAMPON !

Heures en heure de Paris.

## 2026-11-27

### 08:01 — Connexion du dépôt
- Dépôt `AkariSensei/idle_clicker` connecté et cloné (vide).

### 08:13 → 08:30 — Phases 0, 1, 2
- Inventaire des outils (`Docs/TOOLS.md`). **Problème** : Higgsfield introuvable (ni connecteur, ni registre). **Solution** : illustrations SVG codées, rendues en PNG avec Chrome headless.
- Étude de marché sur une douzaine d'idle Steam (`Docs/Research/tendance.md`).
- Trois concepts et trois key arts vectorielles (`Docs/Research/concepts.md`). Corrections après relecture des rendus : tampons trop érodés (filtre de bruit trop fort), police machine à écrire absente de Chrome, titres qui chevauchaient le décor.
- Commit `0afce6c`.

### 08:37 — Choix de Maitre : TAMPON !

### 08:40 → 08:55 — Phase 3 : fondations techniques
- Projet Vite + React + TS strict + Tailwind 4 + Zustand + Motion + Lucide + break_infinity.js + Vitest.
- `PreProd/` réorganisé dans l'arborescence cible.
- Données : 10 postes, 44 améliorations (dont 30 paliers générés), 28 succès, 15 usagers.
- Moteur pur : coûts géométriques, modificateurs, production, valeur de tampon, tampon parfait / combo / coup double, file d'attente, usager prioritaire, réforme, hors ligne.
- Sauvegarde : JSON versionné, checksum, secours, export / import base64.
- UI provisoire : barre du haut, guichet, boutique à onglets, modales (succès, paramètres, hors ligne), notifications, menu debug F1.
- **Problèmes** :
  - Typage du bus d'événements refusé par TS 7 (union de handlers) → table `Map` avec handlers typés à l'émission.
  - Test navigateur : deux formulaires présents pendant l'animation de sortie → `pointerEvents: 'none'` sur la sortie pour qu'on ne tamponne pas un formulaire qui s'en va.
  - Le ticket doré en animation infinie n'est jamais « stable » pour Playwright → clic forcé dans le test (comportement normal pour un joueur).
- **Vérifications** : 27 tests OK, `tsc -b` OK, build OK, test Playwright (tampons, achats, debug, prioritaire, rechargement) sans erreur console ; la sauvegarde survit au rechargement.
- Commit `3b67bdc`.

### 08:55 → — Phases 4 et 5
- `CLAUDE.md`, `Docs/GDD.md` (tables générées depuis les données), `BACKLOG`, `CHANGELOG`, `DECISIONS`, ce journal.
