import { useState } from 'react'
import { Briefcase, ScrollText, Stamp } from 'lucide-react'
import { useGameStore } from '../../../stores/gameStore'
import { canReform } from '../../prestige/prestigeService'
import { BALANCE } from '../../../data/balance'
import { StaffList } from './StaffList'
import { UpgradeList } from './UpgradeList'
import { ReformPanel } from '../../prestige/components/ReformPanel'

type ShopTab = 'staff' | 'upgrades' | 'reform'

export function Shop() {
  const [tab, setTab] = useState<ShopTab>('staff')
  const reformVisible = useGameStore(
    (state) => canReform(state.game) || state.game.stats.reforms > 0 || state.game.totalVisasRun.gte(BALANCE.prestige.minRunVisas / 10),
  )

  const tabs: { id: ShopTab; label: string; icon: typeof Briefcase; visible: boolean }[] = [
    { id: 'staff', label: 'Personnel', icon: Briefcase, visible: true },
    { id: 'upgrades', label: 'Améliorations', icon: Stamp, visible: true },
    { id: 'reform', label: 'Réforme', icon: ScrollText, visible: reformVisible },
  ]

  return (
    <aside className="flex w-[25rem] shrink-0 flex-col border-l-4 border-ink/40 bg-[#efe6d0]" aria-label="Boutique">
      <div className="flex border-b-4 border-ink/20" role="tablist">
        {tabs
          .filter((item) => item.visible)
          .map((item) => {
            const Icon = item.icon
            const selected = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(item.id)}
                className={`flex flex-1 items-center justify-center gap-2 px-3 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${
                  selected ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-ink/10'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            )
          })}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin p-3" role="tabpanel">
        {tab === 'staff' && <StaffList />}
        {tab === 'upgrades' && <UpgradeList />}
        {tab === 'reform' && <ReformPanel />}
      </div>
    </aside>
  )
}
