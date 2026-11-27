import type { Decimal } from '../utils/bigNumber'
import { describeBig, formatBig } from '../utils/bigNumber'
import { useAnimatedNumber } from '../hooks/useAnimatedNumber'
import { useSettingsStore } from '../stores/settingsStore'

interface AnimatedNumberProps {
  value: Decimal
  className?: string
}

export function AnimatedNumber({ value, className }: AnimatedNumberProps) {
  const notation = useSettingsStore((state) => state.notation)
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)
  const display = useAnimatedNumber(value, reduceMotion)
  return (
    <span className={className} title={describeBig(value)}>
      {formatBig(display, notation)}
    </span>
  )
}
