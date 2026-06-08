import { motion, useReducedMotion } from 'motion/react'
import SectionHeader from '@/components/SectionHeader'
import { containerVariants, fadeUp } from '@/lib/motion'

const steps = [
  {
    t: 'Discovery',
    d: 'We learn your business, goals and audience to define exactly what your site must achieve.',
  },
  {
    t: 'Design',
    d: 'We craft a custom design around your brand and refine it with you — before a line of code.',
  },
  {
    t: 'Build',
    d: 'We develop your site with clean, fast, typed code — responsive on every device.',
  },
  {
    t: 'Review & QA',
    d: 'We test performance, accessibility and every detail with you until it is right.',
  },
  {
    t: 'Launch',
    d: 'We deploy your site, connect your domain and make sure it runs perfectly live.',
  },
  {
    t: 'Support',
    d: 'After launch we stay on hand for updates, improvements and peace of mind.',
  },
] as const

export default function Standard() {
  const reduced = useReducedMotion()
  return (
    <section
      id="standard"
      aria-labelledby="standard-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="[ HOW WE WORK ]"
          titleId="standard-title"
          title="From idea to launch, with you at every step."
          support="A clear, proven process for building your website — no surprises, no black boxes."
        />

        <motion.ol
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {steps.map((s, i) => (
            <motion.li
              key={s.t}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-[#00f5ff]/40 hover:bg-white/[0.04]"
            >
              <span className="absolute right-5 top-4 font-mono text-3xl font-bold text-white/[0.06] transition-colors duration-300 group-hover:text-[#00f5ff]/20">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="block h-px w-8 bg-[#00f5ff]/60" />
              <h3 className="mt-4 text-lg font-semibold text-white">{s.t}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/60">{s.d}</p>
            </motion.li>
          ))}
        </motion.ol>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00f5ff] to-[#2f6fff] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#050505] transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Start Your Website
          </a>
        </div>
      </div>
    </section>
  )
}
