import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type Props = {
  /** Optional mono index label, e.g. "01". */
  index?: string
  title: ReactNode
  /** Short line shown under the title while collapsed. */
  summary?: ReactNode
  /** Optional node pinned to the right of the header (e.g. a status tag). */
  aside?: ReactNode
  defaultOpen?: boolean
  /** When open, illuminate the title with the same glow/glint as the navbar. */
  glow?: boolean
  children: ReactNode
}

/**
 * Disclosure — a single collapsible panel for the editorial section layout.
 * Hairline-divided, minimal, reduced-motion aware. Each instance owns its open
 * state (multiple panels can be open). Accessible: button + aria-expanded +
 * aria-controls, animated height/opacity reveal.
 */
export default function Disclosure({
  index,
  title,
  summary,
  aside,
  defaultOpen = false,
  glow = false,
  children,
}: Props) {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <div className="border-t border-white/10 last:border-b last:border-white/10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-center gap-4 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      >
        {index && (
          <span className="font-mono text-[11px] tracking-[0.3em] text-[#00f5ff]/70 transition-colors group-hover:text-[#00f5ff]">
            {index}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span
            className={`font-display text-lg font-semibold transition-colors md:text-xl ${
              glow && open
                ? 'relative inline-block text-[#00f5ff] [text-shadow:0_0_12px_rgba(0,245,255,0.5)]'
                : 'block text-white'
            }`}
          >
            {title}
            {glow && open && (
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute -bottom-1.5 left-0 right-0 h-[2px] origin-left rounded-full bg-[#00f5ff] shadow-[0_0_10px_2px_rgba(0,245,255,0.7)]"
              >
                {!reduced && (
                  <motion.span
                    className="absolute inset-y-0 w-1/3 rounded-full bg-white/90 blur-[2px]"
                    initial={{ left: '-33%', opacity: 0 }}
                    animate={{ left: '100%', opacity: [0, 1, 0] }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                )}
              </motion.span>
            )}
          </span>
          {summary && (
            <span className="mt-1 block text-sm leading-relaxed text-white/55">{summary}</span>
          )}
        </span>
        {aside}
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 group-hover:border-[#00f5ff]/50 group-hover:text-[#00f5ff] ${
            open ? 'rotate-180' : ''
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="pb-7 md:pl-10">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
