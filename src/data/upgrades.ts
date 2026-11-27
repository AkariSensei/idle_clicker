import type { UpgradeDefinition } from './types'
import { STAFF } from './staff'

const STAFF_TIER_COUNTS = [1, 10, 25] as const
const STAFF_TIER_COST_FACTORS = [10, 50, 500] as const
const STAFF_TIER_FACTOR = 2

const STAFF_TIER_NAMES: Record<string, readonly [string, string, string]> = {
  stagiaire: ['Badge visiteur', 'Convention de stage signée', 'Promesse d’embauche'],
  titulaire: ['Fauteuil à roulettes', 'Ancienneté', 'Prime de fin d’année'],
  tamponneuse: ['Burette d’huile', 'Manivelle chromée', 'Moteur électrique'],
  chef_de_bureau: ['Organigramme plastifié', 'Réunion de service', 'Note de service en majuscules'],
  tubes: ['Capsules étanches', 'Aiguillage automatique', 'Pression doublée'],
  photocopieuse: ['Toner premium', 'Bac grande capacité', 'Croquettes certifiées'],
  comite: ['Ordre du jour', 'Vote électronique', 'Comité du comité'],
  sous_prefecture: ['Parking réservé', 'Horaires élargis', 'Jumelage administratif'],
  ministere: ['Hymne du tampon', 'Décret d’application', 'Journée nationale du tampon'],
  guichet_quantique: ['Ticket intriqué', 'Superposition des files', 'Effondrement de la file d’attente'],
}

const staffTierUpgrades: UpgradeDefinition[] = STAFF.flatMap((staff) =>
  STAFF_TIER_COUNTS.map((count, tier) => ({
    id: `${staff.id}_t${tier + 1}`,
    name: STAFF_TIER_NAMES[staff.id]?.[tier] ?? `${staff.name} niveau ${tier + 1}`,
    description: `${staff.name} : production ×${STAFF_TIER_FACTOR}.`,
    flavor: staff.flavor,
    category: 'staff' as const,
    cost: staff.baseCost * STAFF_TIER_COST_FACTORS[tier],
    effects: [{ type: 'staffMultiplier' as const, staffId: staff.id, factor: STAFF_TIER_FACTOR }],
    requirement: { type: 'staffCount' as const, staffId: staff.id, count },
  })),
)

const stampUpgrades: UpgradeDefinition[] = [
  {
    id: 'tampon_neuf',
    name: 'Tampon neuf en caoutchouc',
    description: '+1 Visa par coup de tampon.',
    flavor: 'Il sent encore l’usine.',
    category: 'stamp',
    cost: 100,
    effects: [{ type: 'clickAdd', amount: 1 }],
    requirement: { type: 'totalVisas', amount: 50 },
  },
  {
    id: 'encreur_double',
    name: 'Encreur double',
    description: '10 % de chances qu’un coup rapporte un Double Visa.',
    flavor: 'Deux fois plus d’encre, deux fois plus de taches.',
    category: 'stamp',
    cost: 600,
    effects: [{ type: 'critChance', chance: 0.1 }],
    requirement: { type: 'clicks', count: 150 },
  },
  {
    id: 'tampon_laiton',
    name: 'Tampon en laiton',
    description: 'Coups de tampon ×2.',
    flavor: 'Lourd, brillant, réglementaire.',
    category: 'stamp',
    cost: 12_000,
    effects: [{ type: 'clickMultiplier', factor: 2 }],
    requirement: { type: 'clicks', count: 600 },
  },
  {
    id: 'geste_reflexe',
    name: 'Geste réflexe',
    description: 'Chaque coup rapporte aussi 1 % de la production par seconde.',
    flavor: 'Le poignet tamponne avant que le cerveau n’ait lu.',
    category: 'stamp',
    cost: 60_000,
    effects: [{ type: 'clickPercentOfProduction', percent: 0.01 }],
    requirement: { type: 'perfectStamps', count: 150 },
  },
  {
    id: 'tampon_hydraulique',
    name: 'Tampon hydraulique',
    description: 'Coups de tampon ×2.',
    flavor: 'Fait trembler le comptoir et les usagers.',
    category: 'stamp',
    cost: 1_500_000,
    effects: [{ type: 'clickMultiplier', factor: 2 }],
    requirement: { type: 'clicks', count: 2_500 },
  },
  {
    id: 'encre_indelebile',
    name: 'Encre indélébile',
    description: 'Chaque coup rapporte aussi 2 % de la production par seconde.',
    flavor: 'Résiste à l’eau, au feu et aux recours gracieux.',
    category: 'stamp',
    cost: 25_000_000,
    effects: [{ type: 'clickPercentOfProduction', percent: 0.02 }],
    requirement: { type: 'perfectStamps', count: 1_000 },
  },
  {
    id: 'tampon_dore',
    name: 'Tampon doré à l’or fin',
    description: 'Coups de tampon ×3.',
    flavor: 'Offert pour trente ans de service. Par vous-même.',
    category: 'stamp',
    cost: 500_000_000,
    effects: [{ type: 'clickMultiplier', factor: 3 }],
    requirement: { type: 'clicks', count: 8_000 },
  },
]

const officeUpgrades: UpgradeDefinition[] = [
  {
    id: 'machine_a_cafe',
    name: 'Machine à café',
    description: 'Production de tout le personnel +50 %.',
    flavor: 'Le vrai moteur de l’administration.',
    category: 'office',
    cost: 5_000,
    effects: [{ type: 'globalMultiplier', factor: 1.5 }],
    requirement: { type: 'totalStaff', count: 10 },
  },
  {
    id: 'ticket_numerote',
    name: 'Distributeur de tickets',
    description: 'Les usagers s’organisent. Production +25 %.',
    flavor: 'Le numéro 1 n’est jamais sorti.',
    category: 'office',
    cost: 25_000,
    effects: [{ type: 'globalMultiplier', factor: 1.25 }],
    requirement: { type: 'visitorsServed', count: 100 },
  },
  {
    id: 'sonnette',
    name: 'Sonnette de comptoir',
    description: 'Les usagers prioritaires passent 50 % plus souvent.',
    flavor: 'Ding.',
    category: 'office',
    cost: 20_000,
    effects: [{ type: 'goldenFrequency', factor: 1.5 }],
    requirement: { type: 'goldenClaimed', count: 1 },
  },
  {
    id: 'repondeur',
    name: 'Répondeur automatique',
    description: 'Production hors ligne +25 %.',
    flavor: '« Votre appel est important pour nous. »',
    category: 'office',
    cost: 50_000,
    effects: [{ type: 'offlineEfficiency', add: 0.25 }],
    requirement: { type: 'lifetimeVisas', amount: 20_000 },
  },
  {
    id: 'plante_verte',
    name: 'Plante verte',
    description: 'Le moral remonte. Production +20 %.',
    flavor: 'En plastique, mais arrosée tous les jours.',
    category: 'office',
    cost: 400_000,
    effects: [{ type: 'globalMultiplier', factor: 1.2 }],
    requirement: { type: 'totalStaff', count: 50 },
  },
  {
    id: 'ventilateur',
    name: 'Ventilateur oscillant',
    description: 'Production +20 %.',
    flavor: 'Il disperse les formulaires, mais avec élégance.',
    category: 'office',
    cost: 6_000_000,
    effects: [{ type: 'globalMultiplier', factor: 1.2 }],
    requirement: { type: 'totalStaff', count: 100 },
  },
  {
    id: 'neon_repare',
    name: 'Néon réparé',
    description: 'Il ne grésille plus. Production +25 %.',
    flavor: 'Certains agents regrettent le grésillement.',
    category: 'office',
    cost: 90_000_000,
    effects: [{ type: 'globalMultiplier', factor: 1.25 }],
    requirement: { type: 'totalStaff', count: 150 },
  },
]

export const UPGRADES: readonly UpgradeDefinition[] = [...stampUpgrades, ...officeUpgrades, ...staffTierUpgrades]

export const UPGRADES_BY_ID: ReadonlyMap<string, UpgradeDefinition> = new Map(UPGRADES.map((upgrade) => [upgrade.id, upgrade]))
