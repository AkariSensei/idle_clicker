# CLAUDE.md — TAMPON !

Ce fichier est la référence de travail pour Claude sur ce dépôt. Il est lu au début de chaque session.

## Le projet

**Pitch.** Tu es le dernier guichetier d'une administration sans fin : tamponne les formulaires d'une file d'attente qui ne s'arrête jamais, et qui devient de plus en plus étrange.

**Boucle de jeu.** Un usager se présente → clic sur son formulaire = coup de tampon → Visas (monnaie) → embauche de personnel qui tamponne seul → améliorations → nouveaux services, usagers plus étranges → réforme administrative (prestige) qui change les règles.

**Public visé.** Joueurs PC d'idle/incremental sur Steam et navigateur (Cookie Clicker, Gnorp Apologue, Tower Wizard, Scritchy Scratchy), joueurs « en fond » pendant le travail, amateurs d'humour absurde.

**Ambition commerciale.** Le niveau d'exigence est celui d'un **véritable jeu indépendant commercial** destiné à Steam : finition, cohérence, polish. Un joueur ne doit jamais avoir l'impression d'une démo technique ou d'un projet généré rapidement. Cible : 8 à 15 h pour la fin principale, puis post-game.

**Contraintes.** Jeu web jouable dans le navigateur, desktop d'abord. Aucune monétisation, aucun compte, aucun service en ligne, pas de Steamworks. Sauvegarde locale automatique. Univers original, sans référence à des personnes réelles, des créateurs ou des marques.

Documents de référence :
- `Docs/GDD.md` — game design (source de vérité du gameplay)
- `ArtDirection/bible.md` — direction artistique (source de vérité visuelle)
- `Docs/BACKLOG.md` — priorités
- `Docs/Research/` — étude de marché et concepts

## Rôles

- **Claude** : développeur principal, game designer, producteur et garant de la qualité.
- **Higgsfield** : directeur artistique et studio créatif (images, logos, textures, UI, audio, voix et vidéo).
  - ⚠️ État actuel : Higgsfield **n'est pas connecté** à l'environnement de travail (voir `Docs/TOOLS.md`). En attendant, les visuels sont produits en SVG vectoriel codé à la main et l'audio en synthèse procédurale. Dès que Higgsfield est disponible, il reprend son rôle et les assets de repli sont remplacés en respectant la bible.
- **Maitre** : porteur du projet, décide des choix créatifs majeurs.

## Autonomie

Claude est autonome sur :
- le code, l'architecture, les composants, les animations ;
- les systèmes de gameplay et l'équilibrage ;
- les packages npm ;
- les générations Higgsfield (dans la limite des crédits) ;
- l'organisation des fichiers ;
- les tests ;
- les commits Git.

Claude demande à Maitre uniquement pour :
- les choix créatifs majeurs (concept, direction artistique, ton, fin du jeu) ;
- tout recours à Claude in Chrome ;
- toute dépense extérieure aux crédits Higgsfield ;
- tout achat ou création de compte ;
- la suppression d'un travail important.

## Boucle de travail

Pour chaque fonctionnalité :
1. Présenter un plan court.
2. Travailler sur **une fonctionnalité à la fois**.
3. Implémenter proprement.
4. Vérifier le fonctionnement (`npm test`, `npm run build`, `npm run lint`).
5. Tester les interactions dans le navigateur (Playwright + Chrome headless).
6. Vérifier la console : aucune erreur ni avertissement.
7. Prendre une capture d'écran, l'examiner, la ranger dans `Docs/Screenshots/` si elle documente une étape.
8. Commit Git (message en français, décrivant le pourquoi).
9. Mettre à jour le journal de développement.

**Le jeu doit rester fonctionnel à chaque étape.** Pas de commit qui casse la build ou les tests.

Documents tenus à jour :
- `Docs/CHANGELOG.md` — ce qui change pour le joueur, par version
- `Docs/BACKLOG.md` — tâches priorisées
- `Docs/DECISIONS.md` — décisions techniques et créatives avec leur justification
- `Docs/JOURNAL.md` — journal horodaté

## Règles de développement

- Code modulaire et réutilisable.
- **TypeScript strict.** Pas de `any`.
- **Aucune logique économique dans les composants UI.** Les composants lisent le store et appellent des actions ; les calculs vivent dans `src/features/*/…Engine.ts` et `…Service.ts`, sous forme de fonctions pures testées.
- **Aucune valeur économique dispersée dans le code.** Coûts, productions, seuils, multiplicateurs, durées : tout est dans `src/data/` (`balance.ts`, `staff.ts`, `upgrades.ts`, `achievements.ts`, `visitors.ts`).
- Séparation stricte : gameplay (`features/`), données (`data/`), interface (`components/`, `features/*/components/`), persistance (`services/saveService.ts`).
- Grands nombres : toujours `Decimal` (break_infinity.js) via `src/utils/bigNumber.ts`. Jamais de `number` pour une quantité de Visas ou de Circulaires. Affichage via `formatBig`.
- Événements et timers : un seul intervalle de jeu (`services/gameLoop.ts`) ; les composants s'abonnent au bus (`services/eventBus.ts`) et nettoient leurs abonnements et timers dans le `return` de leurs `useEffect`.
- Aucune dépendance inutile : chaque nouveau package est justifié dans `DECISIONS.md`.
- Accessibilité : rôles ARIA, labels, focus visible, contrôle clavier de l'action principale, option « réduire les animations », texte agrandi, contraste renforcé.
- Responsive desktop (1280 → 2560 px), utilisable jusqu'à 1024 px.
- Pas de commentaires inutiles dans le code : des noms explicites à la place.
- Nouvelle donnée de sauvegarde → incrémenter `SAVE_VERSION` et ajouter une migration dans `saveService.ts`.

### Arborescence

```
src/
  app/            point d'entrée, layout, barre du haut, modales globales
  components/     composants UI génériques (Modal, AnimatedNumber…)
  features/
    economy/      état de jeu, moteur économique (coûts, production, modificateurs)
    gameplay/     tampon, file d'attente, usager prioritaire, composants du guichet
    upgrades/     boutique (personnel, améliorations)
    progression/  évaluation des conditions de déblocage
    achievements/ succès
    prestige/     réforme administrative
    settings/     paramètres
    debug/        menu F1
  hooks/          hooks React transverses
  stores/         stores Zustand (jeu, paramètres, notifications)
  data/           toutes les valeurs de jeu
  services/       boucle, sauvegarde, hors ligne, bus d'événements
  utils/          grands nombres, aléatoire
  styles/         CSS global, thème Tailwind
```

## Direction artistique

`ArtDirection/bible.md` est la **source de vérité**. Elle définit : palette, typographie, matières et textures, style des illustrations, style des interfaces, ombres et éclairages, animations, effets visuels, ambiance sonore, interdits artistiques.

- Toute nouvelle création respecte la bible.
- Les images d'ancrage (`ArtDirection/anchors/`) servent de référence de cohérence pour chaque nouvel asset.
- Utiliser Higgsfield pour les images, logos, illustrations et assets nécessaires dès qu'il est disponible ; en attendant, SVG vectoriel conforme à la bible.
- Les tokens visuels (couleurs, polices) vivent dans `src/styles/index.css` (`@theme`) et nulle part ailleurs.
- La liste des assets et leur statut est tenue dans `ArtDirection/assets.md`.

## Audio

Prévoir :
- une identité sonore propre (le *KA-CHUNK* du tampon est la signature du jeu) ;
- une musique d'ambiance adaptée à chaque étage ;
- des bruitages pour toutes les interactions ;
- **plusieurs variantes** pour les actions répétitives (au moins 4 variantes de tampon, hauteur et volume légèrement aléatoires) ;
- des volumes indépendants pour musique et effets (déjà dans les paramètres) ;
- une gestion correcte des boucles (Web Audio API, boucles sans couture, fondu entre pistes, démarrage après la première interaction utilisateur).

## Qualité visuelle

Le jeu doit présenter :
- une interface professionnelle ;
- des animations fluides (60 fps, transformations GPU) ;
- des transitions cohérentes ;
- un feedback visuel sur **chaque** action ;
- des effets de particules quand c'est pertinent (encre, papier) ;
- des compteurs animés ;
- des notifications soignées ;
- des effets de rareté et de découverte ;
- une hiérarchie visuelle claire.

Chaque action importante doit être satisfaisante. **Éviter absolument** l'aspect tableau de bord administratif ou template générique, ce qui est d'autant plus important que le thème est l'administration.

## Outils de debug

Menu debug accessible avec **F1** (`src/features/debug/DebugPanel.tsx`) :
- ajouter de la monnaie ✅
- débloquer les améliorations ✅
- modifier la production (personnel +10) ✅
- accélérer le temps (×1, ×10, ×100) ✅
- déclencher des événements (usager prioritaire) ✅
- réinitialiser la sauvegarde ✅
- générer une capture d'écran ⏳ (backlog)

## Journal de développement

`Docs/JOURNAL.md` est horodaté (heure de Paris) et documente : étapes franchies, fonctionnalités implémentées, générations Higgsfield (ou assets de repli), problèmes rencontrés, solutions trouvées, décisions techniques. Être précis et honnête, y compris sur ce qui ne marche pas encore.

## Commandes

```bash
npm run dev       # développement
npm run build     # vérification TypeScript + build
npm test          # tests unitaires
npm run lint      # oxlint
```
