import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import SectionHeader from '@/components/SectionHeader'
import { containerVariants, fadeUp } from '@/lib/motion'

/**
 * WhatWeBuild — the range of custom websites we deliver. Premium card grid,
 * each type icon color-coded within the cyan/blue family for differentiation.
 * Minimalist, reduced-motion aware. Reinforces: every site is custom-built.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

type BuildType = {
  title: string
  desc: string
  accent: string
  glyph: ReactNode
}

const types: BuildType[] = [
  {
    title: 'Corporate Websites',
    desc: 'Polished, credible sites that represent your company and build trust with every visitor.',
    accent: '#00f5ff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M3 21h18" />
        <path d="M5 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16" />
        <path d="M15 10h3a1 1 0 0 1 1 1v10" />
        <path d="M8 8h2M8 12h2M8 16h2" />
      </svg>
    ),
  },
  {
    title: 'Landing Pages',
    desc: 'Focused, high-converting pages built around a single campaign, product or offer.',
    accent: '#2dd4bf',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'E-Commerce',
    desc: 'Online stores engineered to sell — fast checkout, clean catalog and ready to scale.',
    accent: '#3b82f6',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="17" cy="20" r="1.4" />
        <path d="M3 4h2l2.2 11.2a1 1 0 0 0 1 .8h8.4a1 1 0 0 0 1-.8L20 8H6" />
      </svg>
    ),
  },
  {
    title: 'Web Applications',
    desc: 'Custom tools and platforms with real functionality — not just pages, but products.',
    accent: '#8b8cff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <path d="M7 14h5M7 17h8" />
      </svg>
    ),
  },
  {
    title: 'Portfolios',
    desc: 'Visual, elegant showcases for creatives, studios and independent professionals.',
    accent: '#38bdf8',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.6" />
        <path d="m21 16-5-5L5 21" />
      </svg>
    ),
  },
  {
    title: 'Booking & Services',
    desc: 'Sites that let clients book, request and reach you directly — no friction.',
    accent: '#5eead4',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 3v4M16 3v4" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    ),
  },
]

export default function WhatWeBuild() {
  const reduced = useReducedMotion()

  return (
    <section
      id="what-we-build"
      aria-labelledby="what-we-build-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="[ WHAT WE BUILD ]"
          titleId="what-we-build-title"
          title="Every kind of website your business needs."
          support="From a single landing page to a full online store — all custom-built around your goals, never from a template."
        />

        <motion.div
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {types.map((t) => (
            <motion.div
              key={t.title}
              variants={fadeUp}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00f5ff]/40 hover:bg-white/[0.04]"
            >
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-white/[0.02] transition-transform duration-300 group-hover:scale-110"
                style={{ color: t.accent, borderColor: `${t.accent}40` }}
              >
                <span className="block h-6 w-6">{t.glyph}</span>
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{t.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/60">{t.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
            Not sure what you need? Let&apos;s talk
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
