import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useGameStore } from '../../../stores/gameStore'
import { useSettingsStore } from '../../../stores/settingsStore'
import { onGameEvent } from '../../../services/eventBus'
import { formatBig } from '../../../utils/bigNumber'
import { VISITORS_BY_ID } from '../../../data/visitors'
import { BALANCE } from '../../../data/balance'
import { comboMultiplier } from '../gameplayEngine'
import { VisitorPortrait } from './VisitorPortrait'
import { GoldenVisitor } from './GoldenVisitor'

interface Imprint {
  id: number
  x: number
  y: number
  rotation: number
  perfect: boolean
}

interface FloatingGain {
  id: number
  x: number
  y: number
  text: string
  perfect: boolean
  critical: boolean
}

let feedbackId = 0

export function Guichet() {
  const queue = useGameStore((state) => state.game.queue)
  const combo = useGameStore((state) => state.game.combo.count)
  const stampAction = useGameStore((state) => state.stamp)
  const notation = useSettingsStore((state) => state.notation)
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)

  const formRef = useRef<HTMLButtonElement>(null)
  const targetRef = useRef<HTMLDivElement>(null)
  const lastPoint = useRef({ x: 0.5, y: 0.55 })
  const [imprints, setImprints] = useState<Imprint[]>([])
  const [gains, setGains] = useState<FloatingGain[]>([])
  const [pressing, setPressing] = useState(false)

  const visitor = VISITORS_BY_ID.get(queue.visitorId)

  useEffect(() => {
    setImprints([])
  }, [queue.ticketNumber])

  useEffect(
    () =>
      onGameEvent('stamp', ({ gain, perfect, critical }) => {
        const id = ++feedbackId
        const { x, y } = lastPoint.current
        setGains((current) => [...current.slice(-10), { id, x, y, perfect, critical, text: `+${formatBig(gain, notation)}` }])
        window.setTimeout(() => setGains((current) => current.filter((item) => item.id !== id)), 900)
      }),
    [notation],
  )

  const registerStamp = (x: number, y: number, perfect: boolean) => {
    lastPoint.current = { x, y }
    setImprints((current) => [...current.slice(-7), { id: ++feedbackId, x, y, rotation: (Math.random() - 0.5) * 24, perfect }])
    setPressing(true)
    window.setTimeout(() => setPressing(false), 90)
    stampAction(perfect)
  }

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    const form = formRef.current
    const target = targetRef.current
    if (!form || !target) return
    const formRect = form.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const perfect =
      event.clientX >= targetRect.left &&
      event.clientX <= targetRect.right &&
      event.clientY >= targetRect.top &&
      event.clientY <= targetRect.bottom
    registerStamp((event.clientX - formRect.left) / formRect.width, (event.clientY - formRect.top) / formRect.height, perfect)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== ' ' && event.key !== 'Enter') return
    event.preventDefault()
    if (event.repeat) return
    registerStamp(0.5 + (Math.random() - 0.5) * 0.3, 0.6 + (Math.random() - 0.5) * 0.2, false)
  }

  return (
    <section className="wall-texture relative flex min-h-0 flex-1 flex-col items-center overflow-hidden" aria-label="Guichet">
      <div className="mt-4 rounded border-4 border-brass bg-[#141414] px-6 py-1 shadow-lg">
        <span className="led-text text-2xl font-bold tracking-[0.2em]">N° {queue.ticketNumber.toLocaleString('fr-FR')}</span>
      </div>

      <div className="relative mt-4 flex w-full max-w-3xl flex-1 items-end justify-center px-6">
        <div className="relative flex h-full max-h-[340px] w-full items-end justify-center overflow-hidden rounded-t-2xl border-[10px] border-b-0 border-brass bg-gradient-to-b from-[#fff6d8] via-[#cfe3c8] to-[#9fc7a6]">
          <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center gap-3 opacity-30" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((index) => (
              <div key={index} className="h-16 w-8 rounded-t-full bg-ink" style={{ transform: `scale(${1 - index * 0.12})` }} />
            ))}
          </div>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={queue.ticketNumber}
              className="relative z-10 flex items-end gap-5 pb-4"
              initial={reduceMotion ? false : { x: 220, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { x: -260, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              {visitor && <VisitorPortrait visitor={visitor} />}
              {visitor && (
                <div className="mb-10 max-w-xs rounded-xl bg-white/90 px-4 py-3 text-sm shadow-md">
                  <p className="font-display text-base text-ink">{visitor.name}</p>
                  <p className="text-xs uppercase tracking-wider text-ink-soft">{visitor.kind}</p>
                  <p className="mt-2 italic text-ink">« {visitor.quote} »</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="desk-texture relative z-10 flex w-full justify-center border-t-8 border-[#f1e2bb] px-6 pb-6 pt-5 shadow-[0_-10px_30px_rgb(0_0_0/0.25)]">
        <div className="absolute left-6 top-4 flex flex-col gap-2 text-ink">
          <span className="text-xs font-bold uppercase tracking-widest text-ink-soft">Formulaires</span>
          <div className="flex gap-1.5" aria-label={`${queue.formsTotal - queue.formsLeft} formulaires traités sur ${queue.formsTotal}`}>
            {Array.from({ length: queue.formsTotal }, (_, index) => (
              <span key={index} className={`h-3 w-3 rounded-sm border-2 border-ink/50 ${index < queue.formsTotal - queue.formsLeft ? 'bg-stamp' : 'bg-paper'}`} />
            ))}
          </div>
        </div>

        <AnimatePresence>
          {combo > 1 && (
            <motion.div
              key="combo"
              className="absolute right-8 top-4 text-right"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
            >
              <p className="font-display text-3xl text-stamp">COMBO ×{combo}</p>
              <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">gain ×{(BALANCE.perfectStampMultiplier * comboMultiplier(combo)).toFixed(1)}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          <motion.button
            key={queue.ticketNumber}
            ref={formRef}
            type="button"
            className="paper-texture relative h-56 w-[26rem] max-w-full touch-none select-none rounded-sm text-left shadow-[0_8px_0_rgb(0_0_0/0.15),0_14px_30px_rgb(0_0_0/0.25)]"
            onPointerDown={onPointerDown}
            onKeyDown={onKeyDown}
            aria-label="Formulaire : cliquer pour tamponner, viser la case pour un tampon parfait"
            initial={reduceMotion ? false : { y: 120, rotate: 6, opacity: 0 }}
            animate={{ y: pressing && !reduceMotion ? 4 : 0, rotate: -1.5, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0, pointerEvents: 'none' } : { x: 400, rotate: 12, opacity: 0, pointerEvents: 'none' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <span className="absolute left-5 top-3 font-mono text-sm font-bold text-ink-soft">CERFA N° {(queue.ticketNumber % 9000) + 1000}</span>
            <div
              ref={targetRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-[3px] border-dashed border-stamp/60"
              style={{ width: `${BALANCE.perfectZoneRatio * 100}%`, height: '42%' }}
            >
              <span className="absolute -top-5 left-0 text-[10px] font-bold uppercase tracking-widest text-stamp/70">Cadre réservé</span>
            </div>
            {imprints.map((imprint) => (
              <span
                key={imprint.id}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border-4 px-2 font-display text-xl tracking-widest"
                style={{
                  left: `${imprint.x * 100}%`,
                  top: `${imprint.y * 100}%`,
                  transform: `translate(-50%, -50%) rotate(${imprint.rotation}deg)`,
                  color: imprint.perfect ? 'var(--color-stamp)' : 'rgb(166 32 27 / 0.55)',
                  borderColor: imprint.perfect ? 'var(--color-stamp)' : 'rgb(166 32 27 / 0.45)',
                }}
              >
                {imprint.perfect ? 'VALIDÉ' : 'VU'}
              </span>
            ))}
            {gains.map((gain) => (
              <motion.span
                key={gain.id}
                className={`pointer-events-none absolute font-display ${gain.critical ? 'text-3xl text-golden' : gain.perfect ? 'text-2xl text-stamp' : 'text-xl text-ink'}`}
                style={{ left: `${gain.x * 100}%`, top: `${gain.y * 100}%`, textShadow: '0 2px 0 rgb(255 255 255 / 0.8)' }}
                initial={{ y: 0, opacity: 1 }}
                animate={reduceMotion ? { opacity: 0 } : { y: -70, opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              >
                {gain.text}
              </motion.span>
            ))}
          </motion.button>
        </AnimatePresence>
      </div>

      <GoldenVisitor />
    </section>
  )
}
