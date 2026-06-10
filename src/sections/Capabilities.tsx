import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import Disclosure from '@/components/Disclosure'

/**
 * Capabilities — Blind Bull Studios services as a premium accordion. Only the
 * service titles show at rest; clicking (or keyboard-activating) a title expands
 * its detail. Web Development leads as the core service with the richest panel.
 * Minimalist, hairline-based, black dominant, cyan accent. Reduced-motion aware.
 * Accessibility lives in the shared <Disclosure> (button + aria-expanded).
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const included = [
  'Custom design',
  'Responsive build',
  'SEO & performance',
  'Lead capture',
  'Analytics & launch',
]

type Service = {
  n: string
  title: string
  accent: string
  glyph: ReactNode
  body: ReactNode
}

const services: Service[] = [
  {
    n: '01',
    title: 'Web Development',
    accent: '#00f5ff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 13h7M7 16h10" />
      </svg>
    ),
    body: (
      <>
        <p className="max-w-2xl text-base leading-relaxed text-white/70">
          Custom websites engineered from scratch — fast, accessible, and shaped
          around your goals. No templates, no page builders: built to load
          instantly, rank on search and earn your visitors&apos; trust.
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5">
          {included.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/55"
            >
              <span className="h-1 w-1 rounded-full bg-[#00f5ff]" />
              {item}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="group/cta mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        >
          Start a Project
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/cta:translate-x-1"
            {...stroke}
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </>
    ),
  },
  {
    n: '02',
    title: 'Intelligent Systems',
    accent: '#2dd4bf',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="6" cy="7" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="9" cy="17" r="2" />
        <circle cx="17" cy="16" r="2" />
        <path d="M8 7.6 16 6.4M7.6 8.8 8.6 15.2M11 16.6l4-.4M18 8v6" />
      </svg>
    ),
    body: (
      <p className="max-w-2xl text-base leading-relaxed text-white/70">
        Software that reasons, automates and integrates your operations at scale —
        connecting your data, tools and teams into systems that grow without
        friction or operational debt.
      </p>
    ),
  },
  {
    n: '03',
    title: 'AI Automation',
    accent: '#3b82f6',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      </svg>
    ),
    body: (
      <p className="max-w-2xl text-base leading-relaxed text-white/70">
        AI agents and workflows that remove manual work and accelerate your teams
        — from document processing to multi-step decisioning, with human-in-the-loop
        controls where it matters.
      </p>
    ),
  },
  {
    n: '04',
    title: 'Interactive Production',
    accent: '#8b8cff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M10 9.5 14.5 12 10 14.5Z" fill="currentColor" stroke="none" />
      </svg>
    ),
    body: (
      <p className="max-w-2xl text-base leading-relaxed text-white/70">
        Motion and real-time visuals that feel engineered, not decorated —
        interactive experiences that hold 60fps on real devices and respect
        reduced-motion preferences by default.
      </p>
    ),
  },
]

export default function Capabilities() {
  const reduced = useReducedMotion()

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl px-6 md:px-8 lg:px-12">
        {/* Header */}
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
              [ SERVICES ]
            </span>
          </div>
          <h2
            id="capabilities-title"
            className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl"
          >
            Websites designed
            <br />
            <span className="bb-shine">for production.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
            Custom website design and development — built to attract and retain
            clients in any industry.
          </p>
        </motion.div>

        {/* Accordion — titles only at rest, detail on demand */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {services.map((s) => (
            <Disclosure
              key={s.n}
              index={s.n}
              glow
              title={
                <span className="flex items-center gap-3">
                  <span style={{ color: s.accent }}>
                    <span className="block h-5 w-5">{s.glyph}</span>
                  </span>
                  {s.title}
                </span>
              }
            >
              {s.body}
            </Disclosure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
