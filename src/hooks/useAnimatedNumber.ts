import { useEffect, useRef, useState } from 'react'
import { Decimal } from '../utils/bigNumber'

const SMOOTHING_PER_SECOND = 10

export function useAnimatedNumber(target: Decimal, disabled = false): Decimal {
  const [display, setDisplay] = useState(target)
  const displayRef = useRef(target)
  const targetRef = useRef(target)
  targetRef.current = target

  useEffect(() => {
    if (disabled) {
      displayRef.current = targetRef.current
      setDisplay(targetRef.current)
      return
    }
    let frame = 0
    let last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const current = displayRef.current
      const goal = targetRef.current
      if (!current.eq(goal)) {
        const diff = goal.sub(current)
        const ratio = 1 - Math.exp(-SMOOTHING_PER_SECOND * dt)
        let next = current.add(diff.mul(ratio))
        if (diff.abs().lt(goal.abs().mul(1e-6).add(0.5))) next = goal
        displayRef.current = next
        setDisplay(next)
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [disabled])

  return disabled ? target : display
}
