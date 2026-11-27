# Trois concepts — Phase 2

Les trois concepts s'appuient sur les conclusions de `tendance.md` : un concept d'une phrase lisible sur une miniature, un geste central tactile, une production visible à l'écran, une échelle qui explose, un mystère avec une vraie résolution, et un prestige qui change les règles.

Les key arts sont dans `concepts-keyart/` et `ArtDirection/keyart/` (illustrations vectorielles faites main, voir la note Higgsfield dans `Docs/TOOLS.md`).

---

## Concept A — TAMPON !

![Key art TAMPON !](../../ArtDirection/keyart/tampon_keyart_v0.png)

**Pitch.** Tu es le dernier guichetier d'une administration sans fin : tamponne les formulaires d'une file d'attente qui ne s'arrête jamais, et qui devient de plus en plus étrange.

**Boucle principale.**
Un usager arrive au guichet et pose son formulaire. Un clic, c'est un coup de tampon : *KA-CHUNK*, l'encre gicle, le formulaire part dans la corbeille « Traités » et rapporte des **Visas**, la monnaie du jeu. Un coup porté pile dans la case du formulaire est un « Tampon parfait » qui double le gain et fait monter un combo. Certains formulaires portent des mentions spéciales (urgent, confidentiel, en triple exemplaire) qui rapportent plus si on les traite à temps. Les Visas servent à embaucher du personnel et à moderniser le service.

**Progression initiale.**

| # | Amélioration | Effet |
|---|---|---|
| 1 | Tampon neuf en caoutchouc | +1 Visa par coup |
| 2 | Stagiaire | Tamponne un formulaire toutes les 2 s |
| 3 | Encreur double | 10 % de chances de « Double Visa » par coup |
| 4 | Ticket numéroté | Les usagers arrivent 25 % plus vite |
| 5 | Machine à café | +50 % de production pour tout le personnel |
| 6 | Guichet n° 2 | Ouvre une deuxième file d'attente |

**Automatisation.** Chaque guichet est une ligne de production avec sa propre file et son personnel : stagiaire, titulaire, chef de bureau, tamponneuse mécanique, tubes pneumatiques, comité de validation. Les guichets tournent seuls ; l'action manuelle reste utile pour les formulaires spéciaux et les combos.

**Progression à long terme.**
- **Les étages de la Préfecture** : chaque étage ouvre un service absurde avec ses usagers et une règle de formulaire propre. Service des Rêves Égarés, Bureau des Objets Célestes, Guichet des Revenants, Administration du Temps (formulaires datés de demain), Cadastre des Nuages…
- **Synergies entre services** : les formulaires du Bureau des Rêves alimentent le Service des Cauchemars, une réclamation mal traitée revient deux étages plus haut, etc.
- **Prestige « Réforme administrative »** : on dissout l'administration en échange de **Circulaires** (arbre d'améliorations permanentes). Chaque réforme impose une nouvelle règle (formulaires en triple exemplaire, tampons de couleur, usagers qui exigent une signature) qui renouvelle la façon de jouer.
- **Fin** : atteindre le Guichet n° 1, le tout premier, celui par lequel tout a commencé.

**Évolution visuelle.** Un petit guichet vert préfecture sous un néon qui grésille → un open space plein de tampons qui claquent → une tour administrative vue en coupe, étage par étage → la file d'attente qui fait le tour de la planète → des guichets en orbite. Le tampon évolue lui aussi : caoutchouc, laiton, hydraulique, puis un tampon de la taille d'un continent.

**Mystères.**
- Qui attend au bout de la file ? Le compteur de tickets affiche un nombre qui ne devrait pas exister.
- Le Directeur, dont on reçoit des notes de service mais qu'on ne voit jamais.
- Le formulaire Cerfa n° 0, entièrement vierge, qui revient sans cesse.
- Des usagers récurrents dont l'histoire avance : un fantôme qui réclame son certificat de décès, une sirène qui veut un permis de conduire, un dragon qui conteste un avis d'imposition.

**Moments partageables.**
1. Un dragon furieux qui fait poliment la queue, ticket n° 4 815 162 en main.
2. La première réforme en triple exemplaire : l'écran se remplit de paperasse qui s'empile jusqu'au plafond.
3. L'usager suivant est… toi, avec ton propre formulaire de démission.

**Profondeur ludique.** Au-delà de la blague, chaque service a ses règles, ce qui crée un vrai jeu de priorités : quel guichet automatiser, quel personnel affecter où, quand traiter les urgences à la main. Les réformes changent les règles à chaque run, et des événements dynamiques (grève, inspection surprise, fin de mois, panne de photocopieuse) cassent la routine. La collection d'usagers rares fait une sorte de « Pokédex administratif ».

**Risques techniques.** Faibles. Les files d'usagers sont des sprites 2D simples. Le gros du travail est l'écriture (usagers, formulaires, notes de service), et un humour administratif très français qui devra rester compréhensible à l'international.

**Direction artistique.** Rétro-administratif des années 70 : vert préfecture, beige papier, rouge encre, laiton et néons, illustrations en aplats texturés et typographies de formulaires. Côté son, un *KA-CHUNK* de tampon chaleureux, des machines à écrire, un jazz d'ascenseur feutré et des annonces au haut-parleur.

---

## Concept B — BOULE DE NEIGE

![Key art BOULE DE NEIGE](concepts-keyart/boule_de_neige_keyart.png)

**Pitch.** Pousse une petite boule de neige du haut d'une montagne sans fin et regarde-la tout avaler, des sapins jusqu'aux planètes.

**Boucle principale.**
La boule dévale la pente toute seule (production passive). Un clic lui donne de l'élan : elle accélère, écrase la neige avec un *crunch* et ramasse plus de **Flocons**, la monnaie. Tout ce qu'elle touche reste collé dessus et la fait grossir. Plus elle est grosse, plus elle peut avaler gros : brindilles, puis sapins, chalets, téléphériques, villages, montagnes.

**Progression initiale.**

| # | Amélioration | Effet |
|---|---|---|
| 1 | Moufles | +1 Flocon par poussée |
| 2 | Pente raide | La boule roule seule (+Flocons/s) |
| 3 | Neige collante | +50 % de Flocons sur tout ce qui est absorbé |
| 4 | Bonhomme de neige pousseur | Donne une poussée automatique toutes les 3 s |
| 5 | Chute de neige | Des flocons dorés tombent du ciel, à cliquer pour un bonus |
| 6 | Tempête | Pouvoir actif : production ×5 pendant 15 s, recharge de 2 min |

**Automatisation.** La gravité fait le travail de base ; on ajoute des aides (bonshommes de neige, yétis, avalanches apprivoisées, glaciers). Gag récurrent : ce que la boule a avalé travaille pour elle (les skieurs avalés pédalent de l'intérieur, les chasse-neige poussent à l'envers).

**Progression à long terme.**
- **Paliers d'échelle** : jardin → forêt → village → station de ski → vallée → ville → montagne → continent → planète → système solaire. Chaque palier dézoome la caméra et change le décor et ce qu'on peut avaler.
- **Bifurcations** : la pente se divise (forêt ou village, glacier ou station), et ce qu'on avale donne des propriétés à la boule (bois : solidité, métal : vitesse, chalets : chaleur qui la fait fondre). On construit sa boule comme un build.
- **Prestige « Le Dégel »** : le printemps fait fondre la boule. L'eau de fonte devient des **Gouttes** (améliorations permanentes) et l'hiver suivant revient avec une nouvelle neige qui change les règles : neige mouillée (colle plus mais ralentit), neige noire, neige d'étoiles.
- **Fin** : atteindre enfin le bas de la montagne.

**Évolution visuelle.** Dézoom progressif en parallaxe ; les objets avalés restent visibles en relief sur la boule (sapins plantés, skis qui dépassent, un chalet de travers). Le ciel passe de l'aube au crépuscule, aux aurores, puis à l'espace.

**Mystères.**
- Un éclat bleu gelé au cœur de la boule, qui pulse à certains paliers.
- La montagne ne semble pas avoir de bas. Qu'y a-t-il en dessous ?
- Un enfant en écharpe rouge, resté au sommet, qui regarde : c'est lui qui a lancé la boule ?
- Des objets impossibles congelés dans la neige : un téléphone qui sonne, une lettre adressée au joueur.

**Moments partageables.**
1. La boule avale un téléphérique, et ses passagers font coucou depuis l'intérieur.
2. Le dézoom où toute la station de ski devient un grain sur la boule.
3. La boule avale la lune.

**Profondeur ludique.** La composition de la boule et les bifurcations font de chaque descente un choix de build. Un album à compléter (plus de 150 objets avalables, dont des rares) entretient la collectionnite. Des événements (avalanche, yéti, redoux) cassent la routine.

**Risques techniques.**
- Comparaison inévitable avec la mécanique d'absorption de *Katamari Damacy*. On reste sur de l'idle 2D vu de côté, sans action 3D, mais il faudra une identité très forte.
- Le dézoom continu sur des échelles exponentielles demande un système de niveaux de détail (objets collés simplifiés, changement de calques).
- Le clic est moins tactile qu'un tampon ou un grattage. À compenser par le son (crunch) et la déformation de la boule (squash).
- Beaucoup d'objets à illustrer.

**Direction artistique.** Illustration vectorielle douce : bleus glacés et rose-orangé de lever de soleil, contours épais, ombres en aplat et grain papier. Côté son, crissement de neige, clochettes feutrées et une boîte à musique qui s'enrichit d'un instrument à chaque palier.

---

## Concept C — FRÉQUENCES

![Key art FRÉQUENCES](concepts-keyart/frequences_keyart.png)

**Pitch.** Une vieille radio dans une cabane isolée : tourne le bouton et capte des voix de plus en plus lointaines, jusqu'à recevoir un message qui ne devrait pas exister.

**Boucle principale.**
Le spectre radio défile à l'écran avec des pics de signal. Cliquer sur un pic accorde la radio et rapporte des **Ondes**, la monnaie ; un clic pile au sommet donne un « signal net » qui rapporte double. Les stations captées diffusent en continu (production passive) et certaines lâchent des **fragments de messages** à assembler.

**Progression initiale.**

| # | Amélioration | Effet |
|---|---|---|
| 1 | Fil de cuivre | +1 Onde par accord |
| 2 | Antenne de toit | Production passive |
| 3 | Lampe triode | +50 % sur toutes les stations |
| 4 | Enregistreur à bande | Continue de capter pendant l'absence (hors ligne amélioré) |
| 5 | Mât télescopique | Débloque la bande Ondes Courtes |
| 6 | Casque d'écoute | Révèle les signaux faibles et les fragments |

**Automatisation.** Antennes, amplificateurs et enregistreurs captent seuls ; on alloue ses antennes entre les bandes de fréquences.

**Progression à long terme.**
- **Bandes de fréquences comme zones** : Grandes Ondes (voisins, météo marine), Ondes Courtes (bateaux, pays lointains), VHF (avions), satellites, fond cosmique, puis la « Bande Morte ».
- **Décodage** : assembler des fragments débloque de nouvelles fréquences et fait avancer l'histoire (un journal se remplit).
- **Prestige « Silence radio »** : tout couper. La cabane redémarre, on garde des **Échos** permanents, et chaque boucle révèle d'autres messages : c'est une boucle temporelle.
- **Fin** : le dernier signal vient de toi, dans le futur.

**Évolution visuelle.** La cabane la nuit → des antennes qui percent le toit → une forêt d'antennes → des paraboles géantes → un observatoire. Le ciel change aussi : aurores, satellites, puis une forme immense dans les nuages.

**Mystères.** Une station qui égrène des chiffres, une voix qui connaît ton nom, la Bande Morte, la forme dans le ciel.

**Moments partageables.**
1. Capter l'émission de cuisine d'une civilisation extraterrestre.
2. La radio annonce ce qui vient de se passer dans ta partie.
3. La forme gigantesque passe devant la lune au moment où tu captes la Bande Morte.

**Profondeur ludique.** Un vrai puzzle de décodage, la répartition des antennes entre bandes, des événements (orage magnétique, aurores boréales qui boostent la réception) et une narration qui tire le joueur jusqu'à la fin.

**Risques techniques.**
- Concept moins lisible en trois secondes de vidéo : il est plus atmosphérique.
- Il repose beaucoup sur le son, alors qu'on n'a pas d'outil audio IA ici. Le grésillement se fait bien en synthèse procédurale, mais pas les voix : les messages devront s'afficher en texte façon télex.
- Beaucoup de contenu narratif à écrire, et un mystère qui doit être tenu jusqu'au bout.

**Direction artistique.** Nuit bleu pétrole, ambre des lampes et vert phosphore des cadrans, dans un style gravure / linogravure avec halos lumineux. Côté son, grésillement procédural, notes de thérémine et jingles de stations fictives.

---

## Comparaison

Notes sur 5.

| Critère | A — TAMPON ! | B — BOULE DE NEIGE | C — FRÉQUENCES |
|---|---|---|---|
| Potentiel ludique | 5 — geste tactile fort, priorités entre guichets | 4 — builds de boule, mais clic moins tactile | 3 — boucle de base plus abstraite |
| Originalité | 5 — personne ne fait l'administration absurde | 3 — l'absorption évoque Katamari | 4 — thème rare, mais idle narratif déjà vu |
| Profondeur de progression | 5 — services, synergies, réformes qui changent les règles | 4 — paliers d'échelle, neiges du prestige | 4 — bandes, décodage, boucle temporelle |
| Potentiel viral | 4 — absurde et clippable, humour à adapter | 5 — lisible en 1 seconde, dézooms spectaculaires | 3 — demande du contexte |
| Faisabilité technique | 5 — sprites 2D et UI | 3 — dézoom multi-échelle, beaucoup d'objets | 4 — simple, mais l'audio manque |
| Potentiel artistique | 5 — identité rétro très marquée | 4 — joli mais risque de « cosy générique » | 5 — ambiance nocturne très forte |
| **Total** | **29** | **23** | **23** |

## Recommandation : TAMPON !

1. **Il coche tout ce qui marche en ce moment.** Le geste tactile et satisfaisant de Scritchy Scratchy (le coup de tampon), l'escalade absurde de Cookie Clicker (la file qui devient cosmique) et l'échelle qui explose de Universal Paperclips (du guichet à l'orbite).
2. **Il se démarque dans un marché saturé.** Sur plus de 4 600 idle, aucun ne ressemble à une préfecture des années 70. Une identité visuelle aussi marquée est un avantage énorme sur une page Steam ou une miniature YouTube.
3. **La profondeur tient après la blague.** Les services ont des règles différentes, et les réformes changent la façon de jouer à chaque run. C'est le point faible de beaucoup de hits récents, jugés « répétitifs ».
4. **C'est le plus réaliste à produire.** Sprites 2D, UI, animations CSS, et un rendu vectoriel compatible avec nos outils actuels, même sans Higgsfield.
5. **Le mystère a une vraie fin** (le Guichet n° 1), ce qui évite l'écueil Berry Bury Berry.

Le principal risque est l'humour très franco-français. Je propose de le traiter par des gags d'abord visuels (créatures absurdes dans la file, piles de paperasse) plutôt que par des jeux de mots, avec une version anglaise prévue dès l'architecture.

**BOULE DE NEIGE** est le meilleur choix si la priorité absolue est la viralité en vidéo courte. **FRÉQUENCES** si tu veux un jeu plus narratif et atmosphérique, mais il demande des outils audio qu'on n'a pas encore.
