import { motion, useReducedMotion } from 'motion/react'
import { containerVariants, fadeUp } from '@/lib/motion'

/**
 * Pricing — three intentional tiers framed as a growth journey
 * (Foundation → Momentum → Enterprise). No fixed prices: each engagement is a
 * custom quote after a free scope analysis. Cumulative "everything in X, plus"
 * structure anchors value; the middle tier is recommended. Reduced-motion aware.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

type Plan = {
  name: string
  tagline: string
  forWho: string
  intro: string
  includes: string[]
  featured?: boolean
  accent: string
}

const plans: Plan[] = [
  {
    name: 'Foundation',
    tagline: 'Establish a strong first presence.',
    forWho: 'Brands launching or refreshing their presence online.',
    accent: '#2dd4bf',
    intro: 'Includes',
    includes: [
      'Custom-designed website, core pages',
      'Conversion-focused structure',
      'Mobile-first and SEO-ready',
      'Contact & lead-capture forms',
      'Launch on fast, secure hosting',
    ],
  },
  {
    name: 'Momentum',
    tagline: 'A complete platform built to grow.',
    forWho: 'Companies ready to attract and convert at scale.',
    accent: '#00f5ff',
    featured: true,
    intro: 'Everything in Foundation, plus',
    includes: [
      'Full multi-page custom platform',
      'Advanced SEO & performance tuning',
      'Integrations: booking, CRM, analytics',
      'Content & messaging guidance',
      'Post-launch support & optimization',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'Advanced systems, built to scale.',
    forWho: 'E-commerce, web apps and complex builds.',
    accent: '#8b8cff',
    intro: 'Everything in Momentum, plus',
    includes: [
      'E-commerce or custom web application',
      'Bespoke functionality & automations',
      'Third-party & API integrations',
      'Scalable, observable architecture',
      'Ongoing partnership & roadmap',
    ],
  },
]

function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 flex-shrink-0"
      style={{ color }}
      {...stroke}
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  )
}

export default function Pricing() {
  const reduced = useReducedMotion()

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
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
              [ PACKAGES ]
            </span>
          </div>
          <h2
            id="pricing-title"
            className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl"
          >
            Built for your
            <br />
            <span className="bb-shine">stage of growth.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
            No fixed price tags. Every project is quoted after a free analysis of
            your goals and scope — you pay for exactly what your site needs, nothing
            more. Choose the starting point that fits where your business is today.
          </p>
        </motion.div>

        {/* Plans */}
        <motion.div
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 lg:grid-cols-3 lg:gap-6"
        >
          {plans.map((p) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              className={`relative flex flex-col rounded-2xl border bg-white/[0.02] p-6 transition duration-300 md:p-8 ${
                p.featured
                  ? 'border-[#00f5ff]/40 shadow-[0_0_50px_-18px_rgba(0,245,255,0.6)] lg:-translate-y-3'
                  : 'border-white/10 hover:border-[#00f5ff]/40'
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-full border border-[#00f5ff]/40 bg-[#00f5ff]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00f5ff]">
                  Recommended
                </span>
              )}

              <span
                className="font-display text-xl font-bold"
                style={{ color: p.accent }}
              >
                {p.name}
              </span>
              <p className="mt-2 text-base font-medium text-white">{p.tagline}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{p.forWho}</p>

              {/* Price slot — custom quote */}
              <div className="mt-6 border-y border-white/10 py-4">
                <span className="font-display text-2xl font-semibold text-white">Custom quote</span>
                <p className="mt-1 text-sm text-white/60">Tailored to your project</p>
              </div>

              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                {p.intro}
              </p>
              <ul className="mt-4 flex flex-1 flex-col gap-3">
                {p.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base text-white/75">
                    <CheckIcon color={p.accent} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                  p.featured
                    ? 'bg-gradient-to-r from-[#00f5ff] to-[#2f6fff] text-[#050505] hover:scale-[1.02] hover:shadow-[0_0_30px_-8px_rgba(0,245,255,0.65)]'
                    : 'border border-[#00f5ff]/40 text-[#00f5ff] hover:bg-[#00f5ff]/10'
                }`}
              >
                Request a Quote
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Reassurance */}
        <p className="mt-10 text-center text-sm text-white/60">
          Not sure which fits? We&apos;ll analyze your goals and recommend the right
          scope — at no cost.
        </p>
      </div>
    </section>
  )
}
