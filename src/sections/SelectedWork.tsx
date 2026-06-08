import { motion, useReducedMotion } from 'motion/react'
import SectionHeader from '@/components/SectionHeader'
import { containerVariants, fadeUp } from '@/lib/motion'

/**
 * SelectedWork — honest proof for a young studio: the flagship example is this
 * very website (real, live, in production). No invented clients or figures. An
 * invitation card turns the early-stage portfolio into a founding-client pitch.
 */
const work = [
  {
    tag: 'LIVE SITE',
    title: 'Blind Bull Studios',
    desc: 'This very website — designed and built in-house with our full React, Vite and TypeScript stack: fast, accessible and fully custom.',
    status: 'IN PRODUCTION',
  },
] as const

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
          title="Proof you can see right now."
          support="We're a young studio, and the clearest example of our work is the site you're reading. Your project could be the next one featured here."
        />

        <motion.ul
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {work.map((w, i) => (
            <motion.li
              key={w.title}
              variants={fadeUp}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-[#00f5ff]/40"
            >
              {/* Abstract visual panel (no screenshots / no fake imagery) */}
              <div
                className="relative h-40 border-b border-white/10"
                style={{
                  background:
                    'radial-gradient(120% 120% at 80% 0%, rgba(0,82,255,0.18), transparent 60%), linear-gradient(180deg, rgba(0,245,255,0.05), transparent 70%)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-[0.5]"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                    maskImage:
                      'radial-gradient(ellipse at center, #000 30%, transparent 75%)',
                  }}
                />
                <span className="absolute bottom-3 right-4 font-mono text-5xl font-bold text-white/[0.08]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em]">
                  <span className="text-[#00f5ff]">{w.tag}</span>
                  <span className="flex items-center gap-1.5 text-white/55">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#60ff88] shadow-[0_0_8px] shadow-[#60ff88]" />
                    {w.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-white/60">{w.desc}</p>
              </div>
            </motion.li>
          ))}

          {/* Invitation — founding-client pitch (honest, no invented work) */}
          <motion.li
            variants={fadeUp}
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.01] p-8 text-center transition-colors duration-300 hover:border-[#00f5ff]/40"
          >
            <span className="mb-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#60ff88]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60ff88] shadow-[0_0_8px] shadow-[#60ff88]" />
              Available
            </span>
            <h3 className="font-display text-xl font-semibold text-white">Your website here</h3>
            <p className="mt-2 max-w-xs text-base leading-relaxed text-white/60">
              We&apos;re selecting our first featured projects. Build yours with us and
              showcase it in this space.
            </p>
            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            >
              Start Your Website
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  )
}
