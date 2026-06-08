import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { containerVariants, fadeUp } from '@/lib/motion'

/**
 * Tailored — the core promise: every website is personalized to the client.
 * Two-column editorial: left states the promise with selectable "style
 * direction" chips; right lists what we adapt to you, each with a color marker.
 * Minimalist, reduced-motion aware. No large mockups.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const directions = [
  { label: 'Minimal', accent: '#00f5ff' },
  { label: 'Bold', accent: '#2dd4bf' },
  { label: 'Editorial', accent: '#3b82f6' },
  { label: 'Corporate', accent: '#8b8cff' },
  { label: 'Playful', accent: '#38bdf8' },
]

type Aspect = {
  title: string
  desc: string
  accent: string
  glyph: ReactNode
}

const aspects: Aspect[] = [
  {
    title: 'Visual Style',
    desc: 'Minimal, bold, editorial or corporate — the look is matched to your brand.',
    accent: '#00f5ff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="13.5" cy="6.5" r="2.5" />
        <circle cx="7" cy="11" r="2.5" />
        <path d="M4 20a8 8 0 0 1 14-5" />
      </svg>
    ),
  },
  {
    title: 'Brand Identity',
    desc: 'Your colors, typography and voice, applied consistently across the site.',
    accent: '#2dd4bf',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M12 3v18" />
        <path d="M5 8c3-3 11-3 14 0M5 16c3 3 11 3 14 0" />
      </svg>
    ),
  },
  {
    title: 'Structure & Flow',
    desc: 'Pages arranged around how your clients actually decide and take action.',
    accent: '#3b82f6',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="4" width="18" height="5" rx="1" />
        <rect x="3" y="13" width="8" height="7" rx="1" />
        <rect x="14" y="13" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: 'Features',
    desc: 'Only what you need — booking, store, forms or custom integrations.',
    accent: '#8b8cff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="M12 7v5l3 2" />
        <path d="M16 4h5M18.5 1.5v5" />
      </svg>
    ),
  },
  {
    title: 'Content & Tone',
    desc: 'Copy written to sound like your business — never a generic template.',
    accent: '#38bdf8',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
]

export default function Tailored() {
  const reduced = useReducedMotion()

  return (
    <section
      id="tailored"
      aria-labelledby="tailored-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        {/* Left — the promise */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#00f5ff]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.34em] text-[#00f5ff]">
              [ TAILORED TO YOU ]
            </span>
          </div>
          <h2
            id="tailored-title"
            className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl"
          >
            Designed around you,
            <br />
            <span className="bb-shine">not a template.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
            We adapt every detail to your brand, your audience and your taste — so
            the result feels unmistakably yours, not something assembled from a theme.
          </p>

          {/* Style direction chips */}
          <div className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/55">
              Pick a direction — or bring your own
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {directions.map((d) => (
                <span
                  key={d.label}
                  className="rounded-full border bg-white/[0.02] px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors"
                  style={{ color: d.accent, borderColor: `${d.accent}59` }}
                >
                  {d.label}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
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
        </motion.div>

        {/* Right — what we adapt */}
        <motion.ul
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col"
        >
          {aspects.map((a) => (
            <motion.li
              key={a.title}
              variants={fadeUp}
              className="flex gap-4 border-t border-white/10 py-5 first:border-t-0 lg:first:border-t"
            >
              <span
                className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border bg-white/[0.02]"
                style={{ color: a.accent, borderColor: `${a.accent}40` }}
              >
                <span className="block h-5 w-5">{a.glyph}</span>
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{a.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-white/60">{a.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
