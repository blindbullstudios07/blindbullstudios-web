import { useEffect, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

export type Capability = {
  n: string
  title: string
  summary: string
  description: string
  points: readonly string[]
  glyph?: ReactNode
  /** Distinct accent color for this capability's icon (cyan/blue family). */
  accent?: string
}

type Props = {
  capability: Capability | null
  onClose: () => void
}

/**
 * CapabilityModal — accessible "window" that explains a single capability.
 * AAA behaviour: focus is moved in and trapped, ESC / backdrop / ✕ close it,
 * body scroll is locked while open, and focus is restored to the trigger on
 * close. Entrance/exit are reduced-motion aware.
 */
export default function CapabilityModal({ capability, onClose }: Props) {
  const reduced = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)
  const open = capability !== null

  useEffect(() => {
    if (!open) return

    lastFocused.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      lastFocused.current?.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && capability && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Window */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cap-modal-title"
            initial={
              reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }
            }
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#00f5ff]/30 bg-[#06080c] p-6 shadow-[0_0_60px_-12px_rgba(0,245,255,0.4)] md:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-[#00f5ff]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff]"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path
                  d="M2 2l10 10M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="mb-5 flex items-center gap-3">
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-[#00f5ff]/5 text-[#00f5ff]"
                style={
                  capability.accent
                    ? { color: capability.accent, borderColor: `${capability.accent}4d` }
                    : { borderColor: 'rgba(0,245,255,0.3)' }
                }
              >
                <span className="block h-6 w-6">{capability.glyph}</span>
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f5ff]">
                {capability.n}
              </span>
            </div>

            <h2
              id="cap-modal-title"
              className="font-display text-2xl font-bold text-white md:text-3xl"
            >
              {capability.title}
            </h2>
            <p className="mt-1 text-base font-medium text-[#00f5ff]/90">
              {capability.summary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              {capability.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {capability.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-base text-white/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60ff88] shadow-[0_0_8px] shadow-[#60ff88]" />
                  {p}
                </li>
              ))}
            </ul>

            <a
              href={`mailto:raul@blindbullstudios.com?subject=${encodeURIComponent(
                `Project: ${capability.title}`,
              )}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#00f5ff]/70 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#00f5ff] shadow-[0_0_20px_-2px_rgba(0,245,255,0.5)] transition-all duration-200 hover:scale-105 hover:bg-[#00f5ff]/10 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] [-webkit-tap-highlight-color:transparent]"
            >
              Start a Project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
