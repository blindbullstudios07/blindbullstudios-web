import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import SectionHeader from '@/components/SectionHeader'
import { containerVariants, fadeUp } from '@/lib/motion'

/**
 * InteractiveLab — reframed to "Interactive Experiences": the motion and
 * interactivity we add to websites so they stand out and keep visitors engaged.
 * Premium card grid, color-coded icons, reduced-motion aware. (Section id stays
 * "lab" so existing anchors keep working.)
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

type Feature = {
  title: string
  desc: string
  accent: string
  glyph: ReactNode
}

const features: Feature[] = [
  {
    title: 'Motion & Animation',
    desc: 'Smooth, purposeful animation that guides attention and adds polish to every scroll.',
    accent: '#00f5ff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M2 12c3-8 6 8 9 0s6-8 9 0" />
      </svg>
    ),
  },
  {
    title: 'Interactive Interfaces',
    desc: 'Elements that respond to your visitors in real time — hover, tap and reveal.',
    accent: '#2dd4bf',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M5 3l6 17 2.2-6.8L20 11z" />
      </svg>
    ),
  },
  {
    title: 'Real-Time Visuals',
    desc: 'Live, lightweight graphics and effects that make your brand unmistakable.',
    accent: '#3b82f6',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M3 12h3l2-7 4 14 2-7h7" />
      </svg>
    ),
  },
  {
    title: 'Micro-Interactions',
    desc: 'The small details — feedback, transitions, accents — that make a site feel premium.',
    accent: '#8b8cff',
    glyph: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M12 3 13.8 8.2 19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      </svg>
    ),
  },
]

export default function InteractiveLab() {
  const reduced = useReducedMotion()

  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="[ INTERACTIVE EXPERIENCES ]"
          titleId="lab-title"
          title="Websites that feel alive."
          support="We go beyond static pages — motion, interactivity and real-time visuals that capture attention and keep visitors engaged."
        />

        <motion.ul
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {features.map((f) => (
            <motion.li
              key={f.title}
              variants={fadeUp}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00f5ff]/40 hover:bg-white/[0.04] md:p-7"
            >
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-white/[0.02] transition-transform duration-300 group-hover:scale-110"
                style={{ color: f.accent, borderColor: `${f.accent}40` }}
              >
                <span className="block h-6 w-6">{f.glyph}</span>
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/60">{f.desc}</p>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-12">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
            Bring your site to life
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
