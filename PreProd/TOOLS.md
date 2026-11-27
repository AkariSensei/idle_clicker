# Outils disponibles — inventaire Phase 0

Inventaire réalisé le 27/11/2026 dans l'environnement de travail de Claude (session cloud Linux).

## Génération d'assets par IA

| Besoin | Outil prévu par le brief | Disponible ? | Solution de repli |
|---|---|---|---|
| Images, key art, logos, textures | Higgsfield | **Non** — aucun connecteur Higgsfield dans la session ni trouvé dans le registre MCP | Illustration vectorielle SVG écrite à la main, rasterisée en PNG (`rsvg-convert`, Chrome headless) |
| UI, icônes | Higgsfield / Lucide | Lucide (npm) | Lucide + SVG maison |
| Musique | Higgsfield | **Non** | Synthèse procédurale (Web Audio API en jeu, ou rendu hors-ligne via Python/numpy + ffmpeg) ; à défaut, banques libres de droits fournies par Maitre |
| Bruitages | Higgsfield | **Non** | Synthèse procédurale (numpy → WAV → ffmpeg en OGG/MP3), variantes générées par paramètres |
| Voix, vidéo | Higgsfield | **Non** | Capture d'écran / vidéo du jeu via Chrome headless + ffmpeg pour les trailers |

**Conséquence :** tant que Higgsfield n'est pas branché, toute la production visuelle est vectorielle et codée. C'est compatible avec un jeu web (assets légers, nets à toutes les résolutions), mais la direction artistique devra être pensée pour ce rendu (aplats, formes fortes, dégradés, grain simulé) plutôt que pour de la peinture numérique.

## Développement

| Outil | Version | Usage |
|---|---|---|
| Node.js | 22.23 | Runtime, Vite |
| npm / npx / pnpm | 10.9 / 10.28 | Gestion des paquets (registre npm accessible) |
| git | 2.43 | Versionnage, dépôt `AkariSensei/idle_clicker` cloné et poussable |
| gh | 2.89 | Opérations GitHub (PR, releases) |
| Python | 3.13 + Pillow 12, numpy 2.5 | Scripts d'assets (sprites, audio procédural, planches) |

## Image, audio, vidéo

| Outil | Usage |
|---|---|
| ImageMagick 6.9 (`convert`) | Redimensionnement, planches contact, conversions |
| `rsvg-convert` 2.58 | Rendu SVG → PNG |
| ffmpeg 6.1 | Encodage audio (OGG/MP3), vidéo (trailer, GIF de gameplay) |
| Google Chrome for Testing 153 + Playwright 1.63 | Lancer le jeu en headless, captures d'écran, tests d'interaction, lecture de la console |
| ~540 polices système (Anton, Archivo Black, Fira Sans, DM Sans, Bitter…) | Maquettes ; les polices du jeu seront embarquées dans `public/fonts/` |

## Recherche et publication

| Outil | Usage |
|---|---|
| WebSearch / WebFetch | Recherche marché (Phase 1) |
| Artifacts claude.ai | Publication d'une build jouable via un lien privé à chaque itération |
| Claude in Chrome | Disponible mais **soumis à validation de Maitre** (règle du brief) |

## Accès réseau

Le shell passe par une liste blanche (npm, PyPI, GitHub). Les téléchargements depuis d'autres sites (banques de sons, polices hors Google Fonts via npm) ne sont pas possibles depuis le terminal : les polices passeront par les paquets `@fontsource/*`.
