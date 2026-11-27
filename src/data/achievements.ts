import type { AchievementDefinition } from './types'

export const ACHIEVEMENTS: readonly AchievementDefinition[] = [
  { id: 'premier_coup', name: 'Premier coup', description: 'Donner son premier coup de tampon.', requirement: { type: 'clicks', count: 1 } },
  { id: 'cent_coups', name: 'Échauffement du poignet', description: 'Donner 100 coups de tampon.', requirement: { type: 'clicks', count: 100 } },
  { id: 'mille_coups', name: 'Tendinite administrative', description: 'Donner 1 000 coups de tampon.', requirement: { type: 'clicks', count: 1_000 } },
  { id: 'dix_mille_coups', name: 'Le poignet d’acier', description: 'Donner 10 000 coups de tampon.', requirement: { type: 'clicks', count: 10_000 } },

  { id: 'parfait_10', name: 'Dans la case', description: 'Réussir 10 tampons parfaits.', requirement: { type: 'perfectStamps', count: 10 } },
  { id: 'parfait_100', name: 'Précision réglementaire', description: 'Réussir 100 tampons parfaits.', requirement: { type: 'perfectStamps', count: 100 } },
  { id: 'parfait_1000', name: 'Œil de lynx, main de fer', description: 'Réussir 1 000 tampons parfaits.', requirement: { type: 'perfectStamps', count: 1_000 } },
  { id: 'combo_max', name: 'Cadence infernale', description: 'Atteindre un combo de 10.', requirement: { type: 'bestCombo', count: 10 } },

  { id: 'visas_1k', name: 'Paperasse naissante', description: 'Délivrer 1 000 Visas au total.', requirement: { type: 'lifetimeVisas', amount: 1e3 } },
  { id: 'visas_1m', name: 'Montagne de papier', description: 'Délivrer 1 million de Visas au total.', requirement: { type: 'lifetimeVisas', amount: 1e6 } },
  { id: 'visas_1md', name: 'Bureaucratie industrielle', description: 'Délivrer 1 milliard de Visas au total.', requirement: { type: 'lifetimeVisas', amount: 1e9 } },
  { id: 'visas_1bn', name: 'État dans l’État', description: 'Délivrer 1 billion de Visas au total.', requirement: { type: 'lifetimeVisas', amount: 1e12 } },
  { id: 'visas_1bd', name: 'Administration céleste', description: 'Délivrer 1 billiard de Visas au total.', requirement: { type: 'lifetimeVisas', amount: 1e15 } },

  { id: 'prod_10', name: 'Ça tourne tout seul', description: 'Produire 10 Visas par seconde.', requirement: { type: 'productionPerSecond', amount: 10 } },
  { id: 'prod_1k', name: 'Service efficace', description: 'Produire 1 000 Visas par seconde.', requirement: { type: 'productionPerSecond', amount: 1e3 } },
  { id: 'prod_1m', name: 'Machine administrative', description: 'Produire 1 million de Visas par seconde.', requirement: { type: 'productionPerSecond', amount: 1e6 } },

  { id: 'premier_stagiaire', name: 'Recrutement', description: 'Embaucher un premier stagiaire.', requirement: { type: 'staffCount', staffId: 'stagiaire', count: 1 } },
  { id: 'stagiaires_50', name: 'Promotion entière', description: 'Avoir 50 stagiaires.', requirement: { type: 'staffCount', staffId: 'stagiaire', count: 50 } },
  { id: 'personnel_100', name: 'Effectif complet', description: 'Avoir 100 membres du personnel.', requirement: { type: 'totalStaff', count: 100 } },
  { id: 'photocopieuse', name: 'Elle a ronronné', description: 'Acquérir une photocopieuse vivante.', requirement: { type: 'staffCount', staffId: 'photocopieuse', count: 1 } },

  { id: 'usagers_10', name: 'Au suivant !', description: 'Servir 10 usagers.', requirement: { type: 'visitorsServed', count: 10 } },
  { id: 'usagers_500', name: 'File fluide', description: 'Servir 500 usagers.', requirement: { type: 'visitorsServed', count: 500 } },
  { id: 'usagers_5000', name: 'Guichet légendaire', description: 'Servir 5 000 usagers.', requirement: { type: 'visitorsServed', count: 5_000 } },

  { id: 'prioritaire_1', name: 'Coupe-file', description: 'Servir un usager prioritaire.', requirement: { type: 'goldenClaimed', count: 1 } },
  { id: 'prioritaire_25', name: 'Passe-droit', description: 'Servir 25 usagers prioritaires.', requirement: { type: 'goldenClaimed', count: 25 } },

  { id: 'premiere_reforme', name: 'Tout changer pour que rien ne change', description: 'Effectuer une première réforme administrative.', requirement: { type: 'reforms', count: 1 } },

  {
    id: 'cafe_et_plante',
    name: 'Confort moderne',
    description: 'Posséder la machine à café et la plante verte.',
    hidden: true,
    requirement: { type: 'all', of: [{ type: 'upgradeOwned', upgradeId: 'machine_a_cafe' }, { type: 'upgradeOwned', upgradeId: 'plante_verte' }] },
  },
  { id: 'collection_20', name: 'Fonctionnaire décoré', description: 'Débloquer 20 succès.', hidden: true, requirement: { type: 'achievementCount', count: 20 } },
]

export const ACHIEVEMENTS_BY_ID: ReadonlyMap<string, AchievementDefinition> = new Map(ACHIEVEMENTS.map((achievement) => [achievement.id, achievement]))
