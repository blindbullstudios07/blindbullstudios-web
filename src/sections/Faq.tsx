import { motion, useReducedMotion } from 'motion/react'
import SectionHeader from '@/components/SectionHeader'
import Disclosure from '@/components/Disclosure'

/**
 * Faq — common questions about buying a custom website, as a premium accordion
 * (reuses <Disclosure>). Placed before Contact to remove friction. Answers are
 * honest and process-oriented — no invented prices or timelines.
 */
const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'Every project is quoted individually after a free analysis of your goals. Pick a starting package above and we tailor the quote to your real scope — you pay for exactly what your site needs, nothing more.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on the scope and how quickly we receive your content and feedback. You will get a clear timeline before we start, and you will see progress at every stage of the process.',
  },
  {
    q: 'Do I own the website and the code?',
    a: 'Yes. The design, the code, the domain and the hosting accounts are all yours — no lock-in and no proprietary page builders. If we ever part ways, everything stays with you.',
  },
  {
    q: 'Do you handle hosting and the domain?',
    a: 'We can set up and configure hosting and your domain, all under accounts you own. You are never dependent on us to keep your site online.',
  },
  {
    q: 'Will my site work on mobile and rank on Google?',
    a: 'Every site is fully responsive and built SEO-ready from the start — semantic structure, fast load and proper metadata so the right clients can find you.',
  },
  {
    q: 'Can you redesign or improve my existing website?',
    a: 'Yes. We can refresh, rebuild or fully redesign an existing site. We review what you have and recommend the best path before any work begins.',
  },
  {
    q: 'What happens after launch?',
    a: 'We stay available for updates, fixes and improvements. Support options are included in every quote, so your site keeps performing long after it goes live.',
  },
] as const

export default function Faq() {
  const reduced = useReducedMotion()

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="[ FAQ ]"
          titleId="faq-title"
          title="Questions, answered."
          support="Everything you need to know before starting your website. Still unsure? Just ask."
        />

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {faqs.map((f) => (
            <Disclosure key={f.q} title={f.q}>
              <p className="max-w-2xl text-base leading-relaxed text-white/65">{f.a}</p>
            </Disclosure>
          ))}
        </motion.div>

        <div className="mt-10">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
            Still have questions? Get in touch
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
        </div>
      </div>
    </section>
  )
}
