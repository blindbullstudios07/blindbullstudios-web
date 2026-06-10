import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import SectionHeader from '@/components/SectionHeader'

/**
 * Capability — what every Blind Bull Studios site delivers, framed as outcomes
 * (not the underlying tech). A clean hairline-divided 4-cell matrix: minimal,
 * corporate, reduced-motion aware. (Section id stays "systems".)
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

type Capability = {
  title: string
  desc: string
  accent: string
  glyph: ReactNode
}

const capabilities: Capability[] = [
  {
    title: 'Performance',
    desc: 'Fast, fluid experiences that keep visitors engaged and ready to act.',
    accent: '#00f5ff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M5 18a8 8 0 1 1 14 0" />
        <path d="M12 18l3.5-4.5" />
        <circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Visibility',
    desc: 'Built to be found by the right clients the moment they search.',
    accent: '#2dd4bf',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    title: 'Integration',
    desc: 'Connected to the tools and systems your business already runs on.',
    accent: '#3b82f6',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="6" cy="7" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="9" cy="17" r="2" />
        <circle cx="17" cy="16" r="2" />
        <path d="M8 7.6 16 6.4M7.6 8.8 8.6 15.2M11 16.6l4-.4M18 8v6" />
      </svg>
    ),
  },
  {
    title: 'Scalability',
    desc: 'A foundation that grows with you — no rebuilds, no ceilings.',
    accent: '#8b8cff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    ),
  },
]

export default function Systems() {
  const reduced = useReducedMotion()

  return (
    <section
      id="systems"
      aria-labelledby="systems-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="[ CAPABILITY ]"
          titleId="systems-title"
          title={
            <>
              Built around{' '}
              <span className="bg-gradient-to-r from-[#00f5ff] to-[#0052ff] bg-clip-text text-transparent">
                what your business needs.
              </span>
            </>
          }
          support="Every site we deliver is made to attract the right clients, perform under pressure and grow without limits."
        />

        {/* Capability matrix — hairline-divided cells */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="group bg-black p-7 transition-colors duration-300 hover:bg-white/[0.02]"
            >
              <span
                className="block h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                style={{ color: c.accent }}
              >
                {c.glyph}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/60">{c.desc}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-12">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
            Start Your Website
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
              {...stroke}
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
