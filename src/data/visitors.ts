import type { VisitorDefinition } from './types'

export const VISITORS: readonly VisitorDefinition[] = [
  { id: 'monsieur_chapeau', name: 'Monsieur Pochard', kind: 'Contribuable', quote: 'J’ai rempli le formulaire en trois exemplaires, comme demandé.', rarity: 'commun', weight: 30, minLifetimeVisas: 0, formsRequired: [2, 3] },
  { id: 'madame_cabas', name: 'Madame Vergeot', kind: 'Retraitée', quote: 'Je viens pour le formulaire qui permet de retirer le formulaire.', rarity: 'commun', weight: 30, minLifetimeVisas: 0, formsRequired: [2, 4] },
  { id: 'etudiant', name: 'Étudiant en droit', kind: 'Étudiant', quote: 'C’est pour une attestation d’attestation.', rarity: 'commun', weight: 25, minLifetimeVisas: 0, formsRequired: [1, 3] },
  { id: 'livreur', name: 'Livreur de colis', kind: 'Pressé', quote: 'Je dois juste faire signer… ah, il faut un ticket ?', rarity: 'commun', weight: 20, minLifetimeVisas: 50, formsRequired: [1, 2] },
  { id: 'pieuvre', name: 'Octave', kind: 'Pieuvre en costume', quote: 'Je peux tamponner moi-même si vous voulez, j’ai huit bras.', rarity: 'peu_commun', weight: 12, minLifetimeVisas: 500, formsRequired: [3, 5] },
  { id: 'fantome', name: 'Feu Monsieur Brisard', kind: 'Fantôme', quote: 'Je voudrais mon certificat de décès. On ne me croit pas.', rarity: 'peu_commun', weight: 12, minLifetimeVisas: 2_000, formsRequired: [2, 4] },
  { id: 'chevalier', name: 'Sire Gontran', kind: 'Chevalier', quote: 'Je viens déclarer un dragon. Ou le contester.', rarity: 'peu_commun', weight: 10, minLifetimeVisas: 10_000, formsRequired: [3, 4] },
  { id: 'escargot', name: 'Gaston', kind: 'Escargot pressé', quote: 'Je fais la queue depuis 1998.', rarity: 'peu_commun', weight: 10, minLifetimeVisas: 25_000, formsRequired: [1, 2] },
  { id: 'robot', name: 'Unité B-12', kind: 'Robot de service', quote: 'FORMULAIRE. VALIDATION. REQUISE. MERCI.', rarity: 'peu_commun', weight: 9, minLifetimeVisas: 100_000, formsRequired: [4, 6] },
  { id: 'sirene', name: 'Ondine', kind: 'Sirène', quote: 'C’est pour un permis de conduire. Je n’ai pas de jambes, et alors ?', rarity: 'rare', weight: 5, minLifetimeVisas: 500_000, formsRequired: [3, 5] },
  { id: 'yeti', name: 'Bertrand', kind: 'Yéti frileux', quote: 'Je demande une allocation chauffage.', rarity: 'rare', weight: 5, minLifetimeVisas: 2_000_000, formsRequired: [3, 6] },
  { id: 'momie', name: 'Ramsès-Paul', kind: 'Momie', quote: 'Mon dossier de retraite est en cours depuis 3 000 ans.', rarity: 'rare', weight: 4, minLifetimeVisas: 10_000_000, formsRequired: [5, 8] },
  { id: 'planete', name: 'Petite planète', kind: 'Corps céleste', quote: 'Je souhaiterais changer d’orbite. C’est ici ?', rarity: 'rare', weight: 4, minLifetimeVisas: 100_000_000, formsRequired: [6, 9] },
  { id: 'dragon', name: 'Ignatius', kind: 'Dragon contribuable', quote: 'Je conteste mon avis d’imposition. Poliment. Pour l’instant.', rarity: 'legendaire', weight: 1.5, minLifetimeVisas: 1_000_000_000, formsRequired: [8, 12] },
  { id: 'nuage', name: 'Cumulus', kind: 'Nuage contestataire', quote: 'Je demande un permis de pleuvoir sur la préfecture.', rarity: 'legendaire', weight: 1.5, minLifetimeVisas: 10_000_000_000, formsRequired: [6, 10] },
]

export const VISITORS_BY_ID: ReadonlyMap<string, VisitorDefinition> = new Map(VISITORS.map((visitor) => [visitor.id, visitor]))

export const DEFAULT_VISITOR_ID = 'monsieur_chapeau'
