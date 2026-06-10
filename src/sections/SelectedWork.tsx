import { motion, useReducedMotion } from 'motion/react'
import SectionHeader from '@/components/SectionHeader'
import { containerVariants, fadeUp } from '@/lib/motion'

/**
 * SelectedWork — honest proof for a young studio: this very website is the
 * flagship case study (real, live, inspectable). Proof points + REAL Lighthouse
 * scores (measured 2026-06-08, mobile), plus a founding-client invitation. No
 * invented clients or figures.
 */

const proof = [
  'Custom React + Vite + TypeScript — no templates',
  'Core Web Vitals–optimized, fast on every device',
  'SEO-ready: meta, Open Graph, JSON-LD, sitemap',
  'Accessible: semantic, keyboard, reduced-motion',
  'Global delivery + automatic HTTPS on Cloudflare',
] as const

/** Real, measured scores (Google Lighthouse, mobile). */
const scores = [
  { label: 'Performance', value: 98 },
  { label: 'Accessibility', value: 96 },
  { label: 'Best Practices', value: 100 },
  { label: 'SEO', value: 100 },
] as const

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#00f5ff]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  )
}

export default function SelectedWork() {
  const reduced = useReducedMotion()
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="[ OUR WORK ]"
          titleId="work-title"
          title="The proof is the site you're on."
          support="We're a new studio — so instead of stock screenshots, here's a build you can inspect right now, top to bottom."
        />

        {/* Flagship case study */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#0052ff]/[0.09] via-transparent to-transparent"
          />

          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            {/* Left — the case */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.25em]">
                <span className="flex items-center gap-1.5 text-[#60ff88]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#60ff88] shadow-[0_0_8px] shadow-[#60ff88]" />
                  Live · In production
                </span>
                <a
                  href="https://blindbullstudios.com"
                  className="text-white/55 transition-colors hover:text-[#00f5ff]"
                >
                  blindbullstudios.com
                </a>
              </div>

              <h3
                translate="no"
                className="notranslate mt-4 font-display text-2xl font-semibold text-white md:text-3xl"
              >
                Blind Bull Studios
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-white/65">
                The site you&apos;re reading is our flagship build — designed and engineered
                end to end with the same stack and standards we bring to every client
                project.
              </p>

              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-1">
                {proof.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-base text-white/75">
                    <CheckIcon />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — real measured scores */}
            <div className="flex flex-col justify-center">
              <motion.div
                variants={containerVariants}
                initial={reduced ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="grid grid-cols-2 gap-3"
              >
                {scores.map((s) => (
                  <motion.div
                    key={s.label}
                    variants={fadeUp}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center transition-colors duration-300 hover:border-[#00f5ff]/40"
                  >
                    <div className="font-display text-4xl font-bold text-white">
                      {s.value}
                      <span className="align-top text-base font-medium text-white/40">/100</span>
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                Measured with Google Lighthouse · mobile
              </p>
            </div>
          </div>
        </motion.div>

        {/* Founding-client invitation */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-dashed border-white/15 bg-white/[0.01] px-6 py-7 text-center sm:flex-row sm:text-left md:px-8"
        >
          <div>
            <h3 className="font-display text-xl font-semibold text-white">
              Your project could be next.
            </h3>
            <p className="mt-1 text-base leading-relaxed text-white/60">
              We&apos;re selecting our first featured clients — build yours with us and
              showcase it here.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#00f5ff] to-[#2f6fff] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#050505] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_-8px_rgba(0,245,255,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Start Your Website
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
