import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type Props = {
  eyebrow: ReactNode
  titleId: string
  title: ReactNode
  support?: string
  /** Optional node rendered after the support line (e.g. a status tag). */
  aside?: ReactNode
}

/**
 * SectionHeader — shared premium section header: mono cyan eyebrow + h2 +
 * optional support line. In-view reveal, reduced-motion aware.
 */
export default function SectionHeader({
  eyebrow,
  titleId,
  title,
  support,
  aside,
}: Props) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-12 max-w-2xl md:mb-16"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-[#00f5ff]" />
        <span className="font-mono text-[11px] font-medium tracking-[0.34em] text-[#00f5ff]">
          {eyebrow}
        </span>
        {aside}
      </div>
      <h2
        id={titleId}
        className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl"
      >
        {title}
      </h2>
      {support && <p className="mt-5 max-w-xl text-base text-white/60">{support}</p>}
    </motion.div>
  )
}
