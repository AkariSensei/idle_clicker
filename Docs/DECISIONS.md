# Décisions — TAMPON !

Chaque décision : date, contexte, choix, raison, alternatives écartées.

## 2026-11-27 — Concept retenu : TAMPON !
- **Choix** : TAMPON !, parmi trois concepts (BOULE DE NEIGE, FRÉQUENCES).
- **Raison** : geste tactile fort, identité visuelle unique dans un marché saturé, profondeur via services et réformes, faisabilité. Validé par Maitre.
- Détails : `Docs/Research/concepts.md`.

## 2026-11-27 — Higgsfield indisponible
- **Contexte** : aucun connecteur Higgsfield dans l'environnement ni dans le registre MCP.
- **Choix** : production visuelle en SVG vectoriel codé, rendu PNG via Chrome headless ; audio prévu en synthèse procédurale (Web Audio / numpy).
- **Conséquence** : la DA est pensée pour le vectoriel (aplats, formes fortes, textures simulées). Les assets seront régénérés si Higgsfield devient disponible.

## 2026-11-27 — Réorganisation de PreProd
- **Choix** : le contenu de `PreProd/` est déplacé dans l'arborescence finale (`Docs/Research/`, `Docs/TOOLS.md`, `ArtDirection/keyart/`) avec `git mv` pour garder l'historique.
- **Raison** : l'arborescence cible du brief ne contient pas `PreProd/` ; éviter les doublons.

## 2026-11-27 — Stack technique
- **React 19 + TypeScript 7 (strict) + Vite 8** : demandé par le brief, build très rapide.
- **Tailwind CSS 4** (plugin Vite) : tokens de thème dans `@theme`, un seul endroit pour la DA.
- **Zustand 5** : store unique simple, sélecteurs fins pour limiter les rendus à 10 Hz.
- **Motion** (`motion/react`, nouveau nom de Framer Motion) : animations déclaratives, `MotionConfig` pour la réduction des animations.
- **Lucide** : icônes.
- **break_infinity.js** : grands nombres rapides (mantisse + exposant jusqu'à ~1e9e15), API proche de Decimal.js, très utilisé dans les incrémentaux. Écarté : `break_eternity.js` (plus lent, inutile à cette échelle), BigInt (pas de décimales, lent).
- **Vitest** : tests du moteur sans navigateur.
- **oxlint** : lint rapide fourni par le template Vite.

## 2026-11-27 — Architecture du moteur
- **Choix** : état de jeu immuable (`GameState`) + fonctions pures (`economyEngine`, `gameplayEngine`, services) ; le store Zustand ne fait qu'orchestrer et dériver (`modifiers`, `production`).
- **Raison** : testabilité, aucune logique économique dans l'UI, rechargement de sauvegarde trivial.
- **Bus d'événements** pour les retours visuels et sonores (tampon, achat, succès, prioritaire) afin de découpler moteur et présentation.

## 2026-11-27 — Boucle de jeu
- **Choix** : un `setInterval` de 100 ms avec delta réel (`performance.now`), découpé en pas de 1 s max ; succès vérifiés une fois par seconde ; compteur affiché lissé par `requestAnimationFrame`.
- **Raison** : économie déterministe et peu coûteuse, affichage fluide indépendant ; rattrapage automatique quand l'onglet a été en arrière-plan (plafonné à 8 h).

## 2026-11-27 — Sauvegarde
- **Choix** : JSON versionné + checksum FNV-1a + sauvegarde de secours + validation champ par champ + migrations séquentielles. Export / import en base64.
- **Raison** : un idle vit des semaines ; une sauvegarde perdue fait abandonner le joueur.

## 2026-11-27 — Équilibrage initial
- Croissance du coût du personnel ×1,15 (standard du genre, lisible).
- Prestige au cube : `⌊(Visas ÷ 1 Md)^(1/3)⌋`, seuil 1 Md, +2 % par Circulaire. À réviser après la première partie de test.
- Tampon parfait ×2 et combo +10 % par cran (max ×10) : récompense l'attention sans rendre le clic obligatoire.
