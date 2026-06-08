import { motion, useReducedMotion } from 'motion/react'
import SectionHeader from '@/components/SectionHeader'
import { containerVariants, fadeUp } from '@/lib/motion'

const layers = [
  {
    t: 'Modern front-end',
    d: 'React, Vite and TypeScript — typed, fast and maintainable code.',
  },
  {
    t: 'Responsive by design',
    d: 'Flawless on phones, tablets and desktops, every time.',
  },
  {
    t: 'SEO-ready structure',
    d: 'Semantic markup, clean URLs and metadata search engines love.',
  },
  {
    t: 'Integrations & forms',
    d: 'Analytics, payments, booking, CRMs and the tools you rely on.',
  },
  {
    t: 'Secure, scalable hosting',
    d: 'Reliable deployment on infrastructure that grows with you — and stays yours.',
  },
] as const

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
          eyebrow="[ TECHNOLOGY ]"
          titleId="systems-title"
          title={
            <>
              The technology{' '}
              <span className="bg-gradient-to-r from-[#00f5ff] to-[#0052ff] bg-clip-text text-transparent">
                behind your website.
              </span>
            </>
          }
          support="Every site is engineered on a modern, proven stack — fast, secure and built to last."
        />

        {/* Vertical pipeline / stack diagram (CSS spine + nodes) */}
        <motion.ol
          variants={containerVariants}
          initial={reduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative ml-1 border-l border-white/10"
        >
          {layers.map((l, i) => (
            <motion.li
              key={l.t}
              variants={fadeUp}
              className="group relative pb-10 pl-8 last:pb-0"
            >
              <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border border-[#00f5ff]/60 bg-black transition-all duration-300 group-hover:bg-[#00f5ff] group-hover:shadow-[0_0_10px] group-hover:shadow-[#00f5ff]" />
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#00f5ff]/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-semibold text-white">{l.t}</h3>
              </div>
              <p className="mt-1.5 max-w-xl text-base leading-relaxed text-white/60">
                {l.d}
              </p>
            </motion.li>
          ))}
        </motion.ol>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#00f5ff]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#00f5ff] transition-all hover:bg-[#00f5ff]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Start Your Website
          </a>
        </div>
      </div>
    </section>
  )
}
