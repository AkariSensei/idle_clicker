import type { VisitorDefinition, VisitorRarity } from '../../../data/types'

const RARITY_STYLE: Record<VisitorRarity, { ring: string; label: string }> = {
  commun: { ring: 'ring-ink/30', label: 'Commun' },
  peu_commun: { ring: 'ring-[#3d7d55]', label: 'Peu commun' },
  rare: { ring: 'ring-[#2f6fd6]', label: 'Rare' },
  legendaire: { ring: 'ring-golden', label: 'Légendaire' },
}

export function VisitorPortrait({ visitor }: { visitor: VisitorDefinition }) {
  const style = RARITY_STYLE[visitor.rarity]
  return (
    <figure className="flex flex-col items-center">
      <div className={`flex h-40 w-32 items-end justify-center overflow-hidden rounded-t-full bg-ink ring-4 ${style.ring}`} aria-hidden="true">
        <span className="mb-6 font-display text-6xl text-paper">{visitor.name.charAt(0)}</span>
      </div>
      <figcaption className="mt-1 rounded bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-paper">{style.label}</figcaption>
    </figure>
  )
}
