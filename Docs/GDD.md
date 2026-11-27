# TAMPON ! — Game Design Document

Version 0.1 — 27/11/2026. Les valeurs chiffrées de ce document reflètent `src/data/` ; en cas d'écart, **le code de `src/data/` fait foi** et ce document doit être corrigé.

---

## 1. Pitch

Tu es le dernier guichetier d'une administration sans fin : tamponne les formulaires d'une file d'attente qui ne s'arrête jamais, et qui devient de plus en plus étrange.

**En une image :** un tampon qui s'abat sur un formulaire, *KA-CHUNK*, pendant qu'un dragon attend poliment son tour avec le ticket n° 4 815 162.

**Piliers :**
1. **Le geste** : le coup de tampon doit être le clic le plus satisfaisant du genre.
2. **L'escalade absurde** : du guichet de quartier à l'administration cosmique.
3. **Le mystère** : qui attend au bout de la file ?
4. **La profondeur** : chaque service et chaque réforme change les règles.

## 2. Univers

**La Préfecture.** Une administration française imaginaire, figée quelque part dans les années 70, dont personne ne connaît les limites. Néons qui grésillent, plantes en plastique, tubes pneumatiques, formulaires Cerfa aux numéros impossibles.

**Le joueur.** Le dernier agent du Guichet n° 1… enfin, d'un guichet. On ne connaît pas son nom. On ne l'a jamais vu partir en congé.

**Les usagers.** D'abord des humains ordinaires avec des demandes absurdes, puis de plus en plus étranges à mesure que la réputation du guichet grandit : pieuvres en costume, fantômes, chevaliers, sirènes, momies, planètes, dragons, nuages. Chacun a une demande et une réplique. Certains reviennent et leur histoire avance.

**Le Directeur.** Jamais vu. Communique par notes de service, de plus en plus inquiétantes.

**Le ton.** Absurde, tendre, jamais cynique. L'humour vient de la **politesse administrative face à l'impossible**, et il passe d'abord par l'image (créatures, piles de paperasse) avant le texte, pour rester lisible à l'international.

## 3. Boucle principale

```
Usager au guichet → clic sur le formulaire (KA-CHUNK) → Visas
      ↑                                                  ↓
  usager suivant ← formulaires tous tamponnés      achats : personnel / améliorations
                                                         ↓
                                              production automatique + nouveaux services
                                                         ↓
                                       réforme administrative (prestige) → nouvelles règles
```

**Seconde à seconde.** Viser le cadre réservé du formulaire pour un **tampon parfait** (×2, combo jusqu'à ×10 qui ajoute +10 % par cran). Un tampon raté rapporte quand même, mais casse le combo. Le combo retombe après 2,5 s sans tampon.

**Minute à minute.** Chaque usager présente de 1 à 12 formulaires. Quand il est servi, le suivant s'avance. Acheter du personnel et des améliorations. Guetter l'usager prioritaire.

**Heure à heure.** Débloquer de nouveaux postes, de nouveaux usagers plus rares, des succès, puis préparer la réforme.

## 4. Ressources

| Ressource | Rôle | Obtention | Conservée à la réforme |
|---|---|---|---|
| **Visas** | Monnaie principale | Tampons, personnel, usagers prioritaires, hors ligne | Non |
| **Circulaires** | Monnaie de prestige, +2 % de production chacune | Réforme administrative | Oui |
| Succès | +1 % de production chacun (« moral du service ») | Objectifs | Oui |
| Statistiques | Conditions de déblocage | Jeu | Oui (cumulées) |

Futur : **Encre** (ressource de service pour les tampons spéciaux), **Dossiers** (usagers récurrents), **Tickets d'or**.

## 5. Économie

Toutes les valeurs sont dans `src/data/balance.ts`.

- **Coût du personnel** : `coût = coût_de_base × 1,15^possédés` (série géométrique pour les achats multiples, achat ×1 / ×10 / max).
- **Production** : `Σ (nombre × production_de_base × multiplicateur_du_poste) × multiplicateur_de_bureau × méta`, où `méta = (1 + 0,02 × Circulaires) × (1 + 0,01 × succès)`.
- **Valeur d'un tampon** : `((1 + bonus_fixes) × multiplicateurs_de_tampon + production × %_de_production) × méta`, puis ×2 si parfait, × combo, ×2 si coup double.
- **Grands nombres** : `Decimal` (break_infinity.js), jusqu'à environ 1e9e15. Affichage français : k, M, Md, Bn, Bd, Tn, Td, Qn… puis notation scientifique au-delà de 1e66 (option : scientifique partout).
- **Révélation du personnel** : un poste apparaît quand le précédent est possédé ou quand le total de Visas de la partie atteint 60 % de son coût de base.

### Personnel (bâtiments)

| Personnel | Coût de base | Production de base (Visas/s) | Rentabilité (s) |
|---|---|---|---|
| Stagiaire | 15 | 0,1 | 150 |
| Agent titulaire | 100 | 1 | 100 |
| Tamponneuse mécanique | 1 100 | 8 | 137 |
| Chef de bureau | 12 000 | 47 | 255 |
| Réseau de tubes pneumatiques | 130 000 | 260 | 500 |
| Photocopieuse vivante | 1,4 M | 1400 | 1000 |
| Comité de validation | 20 M | 7800 | 2564 |
| Sous-préfecture annexe | 330 M | 44000 | 7500 |
| Ministère du Tampon | 5,1 Md | 260000 | 19615 |
| Guichet quantique | 75 Md | 1,6 M | 46875 |

## 6. Améliorations

Les améliorations sont des achats uniques, débloqués par une **condition** puis achetables avec des Visas. Elles apparaissent dans la boutique dès que leur condition est remplie, triées par coût.

### Tampon et bureau

| Amélioration | Catégorie | Coût | Effet | Condition |
|---|---|---|---|---|
| Tampon neuf en caoutchouc | Tampon | 100 | +1 Visa par coup | 50 Visas délivrés dans la partie |
| Encreur double | Tampon | 600 | 10 % de coups doubles | 150 coups de tampon |
| Machine à café | Bureau | 5 000 | Production +50 % | 10 membres du personnel |
| Tampon en laiton | Tampon | 12 000 | Tampons ×2 | 600 coups |
| Sonnette de comptoir | Bureau | 20 000 | Usagers prioritaires 50 % plus fréquents | 1 usager prioritaire servi |
| Distributeur de tickets | Bureau | 25 000 | Production +25 % | 100 usagers servis |
| Répondeur automatique | Bureau | 50 000 | Hors ligne +25 % d'efficacité | 20 000 Visas délivrés au total |
| Geste réflexe | Tampon | 60 000 | +1 % de la production par coup | 150 tampons parfaits |
| Plante verte | Bureau | 400 000 | Production +20 % | 50 membres du personnel |
| Tampon hydraulique | Tampon | 1,5 M | Tampons ×2 | 2 500 coups |
| Ventilateur oscillant | Bureau | 6 M | Production +20 % | 100 membres du personnel |
| Encre indélébile | Tampon | 25 M | +2 % de la production par coup | 1 000 tampons parfaits |
| Néon réparé | Bureau | 90 M | Production +25 % | 150 membres du personnel |
| Tampon doré à l'or fin | Tampon | 500 M | Tampons ×3 | 8 000 coups |

### Améliorations de personnel

Trois paliers par poste, à 1, 10 et 25 exemplaires possédés, pour un coût de 10×, 50× et 500× le coût de base du poste. Chacune double la production du poste.

| Amélioration | Cible | Coût | Effet | Condition |
|---|---|---|---|---|
| Badge visiteur | Stagiaire | 150 | production ×2 | 1 × stagiaire |
| Convention de stage signée | Stagiaire | 750 | production ×2 | 10 × stagiaire |
| Promesse d’embauche | Stagiaire | 7 500 | production ×2 | 25 × stagiaire |
| Fauteuil à roulettes | Agent titulaire | 1 000 | production ×2 | 1 × agent titulaire |
| Ancienneté | Agent titulaire | 5 000 | production ×2 | 10 × agent titulaire |
| Prime de fin d’année | Agent titulaire | 50 000 | production ×2 | 25 × agent titulaire |
| Burette d’huile | Tamponneuse mécanique | 11 000 | production ×2 | 1 × tamponneuse mécanique |
| Manivelle chromée | Tamponneuse mécanique | 55 000 | production ×2 | 10 × tamponneuse mécanique |
| Moteur électrique | Tamponneuse mécanique | 550 000 | production ×2 | 25 × tamponneuse mécanique |
| Organigramme plastifié | Chef de bureau | 120 000 | production ×2 | 1 × chef de bureau |
| Réunion de service | Chef de bureau | 600 000 | production ×2 | 10 × chef de bureau |
| Note de service en majuscules | Chef de bureau | 6 M | production ×2 | 25 × chef de bureau |
| Capsules étanches | Réseau de tubes pneumatiques | 1,3 M | production ×2 | 1 × réseau de tubes pneumatiques |
| Aiguillage automatique | Réseau de tubes pneumatiques | 6,5 M | production ×2 | 10 × réseau de tubes pneumatiques |
| Pression doublée | Réseau de tubes pneumatiques | 65 M | production ×2 | 25 × réseau de tubes pneumatiques |
| Toner premium | Photocopieuse vivante | 14 M | production ×2 | 1 × photocopieuse vivante |
| Bac grande capacité | Photocopieuse vivante | 70 M | production ×2 | 10 × photocopieuse vivante |
| Croquettes certifiées | Photocopieuse vivante | 700 M | production ×2 | 25 × photocopieuse vivante |
| Ordre du jour | Comité de validation | 200 M | production ×2 | 1 × comité de validation |
| Vote électronique | Comité de validation | 1 Md | production ×2 | 10 × comité de validation |
| Comité du comité | Comité de validation | 10 Md | production ×2 | 25 × comité de validation |
| Parking réservé | Sous-préfecture annexe | 3,3 Md | production ×2 | 1 × sous-préfecture annexe |
| Horaires élargis | Sous-préfecture annexe | 16,5 Md | production ×2 | 10 × sous-préfecture annexe |
| Jumelage administratif | Sous-préfecture annexe | 165 Md | production ×2 | 25 × sous-préfecture annexe |
| Hymne du tampon | Ministère du Tampon | 51 Md | production ×2 | 1 × ministère du tampon |
| Décret d’application | Ministère du Tampon | 255 Md | production ×2 | 10 × ministère du tampon |
| Journée nationale du tampon | Ministère du Tampon | 2,55 Bn | production ×2 | 25 × ministère du tampon |
| Ticket intriqué | Guichet quantique | 750 Md | production ×2 | 1 × guichet quantique |
| Superposition des files | Guichet quantique | 3,75 Bn | production ×2 | 10 × guichet quantique |
| Effondrement de la file d’attente | Guichet quantique | 37,5 Bn | production ×2 | 25 × guichet quantique |

## 7. Automatisation

- Le **personnel** produit en continu (tick de 100 ms, production à la seconde).
- **Hors ligne** : à la reprise, le jeu crédite `production × durée × efficacité`, plafonné à 8 h. Efficacité de base 50 %, améliorable (Répondeur automatique, futures améliorations jusqu'à 100 %). Un écran « Pendant votre absence » récapitule le gain.
- Onglet en arrière-plan : la boucle rattrape le temps écoulé à 100 % (plafond 8 h).
- Futur : **guichets annexes** (plusieurs files gérées par du personnel), **tri automatique** des formulaires spéciaux.

## 8. Progression

**Acte I — Le Guichet (0 → ~1 M Visas).** Un guichet, des humains, les premiers postes. Apprentissage du tampon parfait.

**Acte II — L'Étage (1 M → 1 Md).** Usagers étranges (pieuvre, fantôme, chevalier…). Postes mécaniques et vivants. Première réforme possible à 1 Md.

**Acte III — La Tour (1 Md → 1 Bd).** Services absurdes, un par étage : Rêves Égarés, Objets Célestes, Revenants, Temps, Cadastre des Nuages. Chacun impose une règle de formulaire.

**Acte IV — L'Orbite (au-delà).** La file d'attente fait le tour de la planète, puis de l'espace. Approche du Guichet n° 1.

**Évolution visuelle.** Chaque acte transforme le décor : guichet sombre → open space → tour en coupe → orbite. Le tampon évolue avec les améliorations (caoutchouc, laiton, hydraulique, or).

## 9. Événements

| Événement | Statut | Description |
|---|---|---|
| **Usager prioritaire** | ✅ v0.1 | Un ticket doré apparaît toutes les 90 à 240 s (÷ fréquence), reste 12 s. Récompense : min(10 % des Visas, 120 s de production) + 10 tampons. |
| Inspection surprise | Prévu | Pendant 30 s, seuls les tampons parfaits comptent, gain ×3. |
| Grève | Prévu | Le personnel s'arrête 20 s ; chaque tampon manuel compte ×5. |
| Fin de mois | Prévu | Production ×2 pendant 60 s, la file accélère. |
| Panne de photocopieuse | Prévu | Un mini-jeu de clic rapide pour la relancer. |
| Note de service | Prévu | Message du Directeur qui fait avancer le mystère. |

## 10. Mystères

1. **Le compteur de tickets** affiche un nombre qui ne devrait pas exister ; il « saute » parfois en arrière.
2. **Le Cerfa n° 0**, entièrement vierge, revient de temps en temps dans la file. Le tamponner a des conséquences.
3. **Le Directeur** : ses notes de service deviennent de plus en plus personnelles.
4. **Les usagers récurrents** (le fantôme, la sirène, le dragon) reviennent avec la suite de leur histoire.
5. **Le Guichet n° 1** : la fin. Le dernier usager est le joueur lui-même, qui vient déposer sa propre demande.

Chaque mystère a une **résolution écrite** avant d'être implémenté (leçon de l'étude de marché : un mystère non résolu génère des avis négatifs).

## 11. Achievements

28 succès en v0.1 (`src/data/achievements.ts`), dont 2 secrets. Chacun donne +1 % de production. Familles : coups de tampon, tampons parfaits, combo, Visas délivrés, production par seconde, personnel, usagers servis, usagers prioritaires, réforme, secrets.

Objectif v1.0 : environ 120 succès, dont 20 % secrets ou humoristiques (tamponner pendant 10 min sans rater, servir un usager rare, laisser passer 10 usagers prioritaires…).

## 12. Prestige — La Réforme administrative

- **Condition** : avoir délivré au moins 1 Md de Visas dans la partie en cours.
- **Gain** : `Circulaires = ⌊(Visas de la partie ÷ 1 Md)^(1/3)⌋`.
- **Effet** : +2 % de production par Circulaire, définitif.
- **Réinitialise** : Visas, personnel, améliorations, file d'attente.
- **Conserve** : Circulaires, succès, statistiques cumulées, total de Visas à vie.
- **v0.2 et après** : chaque réforme impose une **règle** choisie parmi trois (formulaires en triple exemplaire, tampons de couleur, signature obligatoire, file inversée…) et débloque un **arbre de Circulaires** (améliorations permanentes achetables avec les Circulaires).

## 13. Équilibrage

Cibles (à valider en partie de test) :

| Jalon | Temps cible |
|---|---|
| Premier stagiaire | < 30 s |
| Première amélioration | < 1 min |
| Agent titulaire | ~2 min |
| Premier palier de personnel ×2 | ~3 min |
| Usager peu commun | ~5 min |
| 1 M de Visas | ~45 min |
| Première réforme (1 Md) | 2 à 3 h |
| Fin principale | 8 à 15 h |

Règles d'équilibrage :
- Toujours un **objectif atteignable en moins de 1 à 3 minutes** pendant l'acte I.
- Rentabilité d'un nouveau poste à son apparition : 100 à 500 s au début, puis croissante.
- Pas de mur d'attente pure : si le joueur n'a rien à acheter pendant plus de 5 min, ajouter un objectif intermédiaire.
- Le clic reste utile toute la partie via les améliorations « % de la production par coup ».

## 14. Sauvegarde

- `localStorage`, clé `tampon.save`, sauvegarde de secours `tampon.save.backup`.
- Format JSON versionné (`SAVE_VERSION`), somme de contrôle FNV-1a pour détecter la corruption, migrations séquentielles.
- Sauvegarde automatique toutes les 15 s, à la mise en arrière-plan de l'onglet et à la fermeture.
- Chargement au lancement ; si la principale est illisible, chargement du secours avec notification.
- Validation champ par champ : identifiants inconnus ignorés, valeurs négatives ou invalides remplacées.
- Export / import d'un code base64 dans les paramètres.
- Paramètres sauvegardés à part (`tampon.settings`).

## 15. Contenu de la première version (v0.1-base)

- Un guichet complet avec tampon parfait, combo, coups doubles.
- 10 postes de personnel, 44 améliorations, 28 succès, 15 usagers sur 4 raretés.
- Usager prioritaire.
- Réforme administrative (version simple).
- Sauvegarde complète, hors ligne, export / import.
- Paramètres : volumes, réduction des animations, texte agrandi, contraste, notation, plein écran, réinitialisation.
- Direction artistique validée appliquée à toute l'interface, avec logo et key art finaux.
- Sons : tampon (variantes), achats, succès, usager prioritaire, ambiance.
- Tutoriel intégré (premières actions guidées par des notes de service).
- Menu debug F1.

## 16. Fonctionnalités prévues ultérieurement

- Étages et services absurdes avec règles propres (acte III).
- Guichets annexes et files multiples.
- Règles de réforme et arbre de Circulaires.
- Événements : inspection, grève, fin de mois, panne.
- Usagers récurrents avec arcs narratifs, notes du Directeur, mystères et fin.
- Collection d'usagers (« Pokédex administratif »).
- Mode compact « jeu de fond » (petite fenêtre).
- Localisation anglaise.
- Statistiques détaillées et graphiques.
- Défis (runs à contraintes).
