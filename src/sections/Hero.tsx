import { useCallback, useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import CapabilityModal, { type Capability } from '@/components/CapabilityModal'

/**
 * Hero — Blind Bull Studios. Centered lockup: badge eyebrow → 3-line headline →
 * subheadline → 2 CTAs → capability cards, over deep black with subtle CSS
 * depth glows. Framer Motion entrance, reduced-motion aware. Content and palette
 * are Blind Bull Studios.
 */

const metrics = ['Design', 'Development', 'SEO', 'Performance'] as const

/** Detailed capability content shown in the modal window. */
const capabilityDetails: Record<string, Capability> = {
  Design: {
    n: '01',
    title: 'Design',
    accent: '#00f5ff',
    summary: 'Designed to convert.',
    description:
      'Every site begins with a custom design built around your brand and goals — clean, modern interfaces that make your company look the part and guide visitors toward action.',
    points: [
      'Custom UI designed around your brand, never a template',
      'Clear visual hierarchy that leads visitors to act',
      'Responsive layouts that look right on every screen',
      'Accessible color, contrast and typography (WCAG)',
      'A design system for a consistent, professional feel',
    ],
    glyph: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.8" />
        <path d="m21 15-4.5-4.5L5 22" />
      </svg>
    ),
  },
  Development: {
    n: '02',
    title: 'Development',
    accent: '#2dd4bf',
    summary: 'Engineered, not assembled.',
    description:
      'We build your site from scratch with clean, typed code you fully own — fast, maintainable and ready to grow, with no page builders and no hidden lock-in.',
    points: [
      'Hand-built with React, Vite & TypeScript',
      'Clean, documented code you fully own',
      'No templates, no page builders, no lock-in',
      'Reliable across every browser and device',
      'Architecture ready to scale without rewrites',
    ],
    glyph: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 6 3 12l5 6" />
        <path d="m16 6 5 6-5 6" />
      </svg>
    ),
  },
  SEO: {
    n: '03',
    title: 'SEO',
    accent: '#3b82f6',
    summary: 'Built to be found.',
    description:
      'Search visibility is engineered in from day one — semantic structure, fast load and proper metadata so the right clients find your company on Google.',
    points: [
      'Semantic, search-friendly HTML structure',
      'Optimized titles, meta and Open Graph tags',
      'Fast load — a direct ranking factor',
      'Clean URLs, sitemap and structured data',
      'Mobile-first, the way search engines index',
    ],
    glyph: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  Performance: {
    n: '04',
    title: 'Performance',
    accent: '#8b8cff',
    summary: 'Fast by default.',
    description:
      'Speed keeps visitors and earns trust. We treat Core Web Vitals as a requirement, so your site loads instantly and stays smooth on every device and network.',
    points: [
      'Core Web Vitals as a requirement, not an extra',
      'Optimized images, assets and bundles',
      'Instant loads, even on mobile networks',
      'Smooth, 60fps interactions',
      'Measured and tuned before launch',
    ],
    glyph: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 18a8 8 0 1 1 14 0" />
        <path d="M12 18l3.5-4.5" />
        <circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
}

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, staggerChildren: 0.12 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const statsVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.08 },
  },
}

export default function Hero() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState<Capability | null>(null)
  const close = useCallback(() => setActive(null), [])

  return (
    <section
      id="home"
      className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-black"
      role="region"
      aria-label="Blind Bull Studios hero"
    >
      {/* Depth glows (subtle CSS atmosphere, below content) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#00f5ff]/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-[#0052ff]/[0.07] blur-[120px]" />
        <div className="absolute left-1/4 top-1/2 h-[400px] w-[400px] rounded-full bg-[#0052ff]/[0.05] blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-24 text-center md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial={reduced ? false : 'hidden'}
          animate="visible"
          className="w-full"
        >
          {/* Eyebrow — animated neon border */}
          <motion.div
            variants={itemVariants}
            className="relative mb-6 inline-flex overflow-hidden rounded-full bg-[#00f5ff]/25 p-[1.5px] shadow-[0_0_22px_-4px_rgba(0,245,255,0.65)]"
          >
            {/* Traveling neon beam around the perimeter */}
            <span
              aria-hidden="true"
              className="bb-border-beam pointer-events-none absolute left-1/2 top-1/2 h-[340%] w-[170%]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0% 70%, #00f5ff 84%, #eaffff 91%, #00f5ff 96%, transparent 100%)',
              }}
            />
            {/* Label */}
            <span className="relative rounded-full bg-black px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.28em]">
              <span className="bb-shine">Corporate Web Development</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="mb-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            <span className="block">Custom Websites.</span>
            <span className="bb-shine block">Built for Business.</span>
            <span className="block">Engineered to Perform.</span>
          </motion.h1>

          {/* Subheadline — cursor-follow illumination on hover */}
          <motion.div
            variants={itemVariants}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
              e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
            }}
            className="group relative mx-auto mb-10 max-w-3xl rounded-2xl px-4 py-3"
          >
            {/* Illumination layer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), rgba(0,245,255,0.16), transparent 65%)',
              }}
            />
            <p className="relative text-lg text-white/70 transition-colors duration-300 group-hover:text-white/90 md:text-2xl">
              We design and build{' '}
              <span className="font-medium text-white">high-performance websites</span>{' '}
              for{' '}
              <span className="font-medium text-white">companies</span>{' '}
              that need to attract clients and scale — engineered, not templated.
            </p>
          </motion.div>

          {/* Metrics */}
          <motion.div
            variants={statsVariants}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {metrics.map((metric, i) => {
              const nn = String(i + 1).padStart(2, '0')
              const detail = capabilityDetails[metric]

              if (detail) {
                return (
                  <motion.button
                    key={metric}
                    type="button"
                    variants={itemVariants}
                    onClick={() => setActive(detail)}
                    aria-haspopup="dialog"
                    className="group/m relative flex touch-manipulation flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00f5ff]/45 hover:bg-white/[0.05] hover:shadow-[0_0_34px_-10px_rgba(0,245,255,0.6)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black [-webkit-tap-highlight-color:transparent]"
                  >
                    {/* Hover sheen */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0052ff]/12 to-transparent opacity-0 transition-opacity duration-300 group-hover/m:opacity-100"
                    />

                    <div className="relative flex items-center justify-between">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#00f5ff]/25 bg-[#00f5ff]/5 text-[#00f5ff] transition-colors duration-300"
                        style={
                          detail.accent
                            ? {
                                color: detail.accent,
                                borderColor: `${detail.accent}40`,
                                backgroundColor: `${detail.accent}14`,
                              }
                            : undefined
                        }
                      >
                        <span className="block h-5 w-5">{detail.glyph}</span>
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f5ff]/70">
                        {nn}
                      </span>
                    </div>

                    <div className="relative">
                      <div className="text-base font-semibold text-white md:text-lg">
                        {metric}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 group-hover/m:text-[#00f5ff]">
                        View capability
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover/m:translate-x-0.5"
                        >
                          <path
                            d="M3 8h10M9 4l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </motion.button>
                )
              }

              return (
                <motion.div key={metric} variants={itemVariants} className="space-y-1 p-2">
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f5ff]">
                    {nn}
                  </div>
                  <div className="text-lg font-semibold text-white md:text-xl">
                    {metric}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="relative mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            {/* One-time light pulse as the CTAs enter the viewport (touch/scroll) */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-24 w-[min(90%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00f5ff]/25 blur-3xl"
              initial={{ opacity: 0 }}
              whileInView={reduced ? { opacity: 0 } : { opacity: [0, 0.55, 0] }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <a
              href="mailto:raul@blindbullstudios.com?subject=Corporate%20Project"
              className="inline-flex max-w-full touch-manipulation items-center justify-center rounded-full border border-[#00f5ff]/70 bg-transparent px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-[#00f5ff] shadow-[0_0_20px_-2px_rgba(0,245,255,0.55)] transition-all duration-200 hover:scale-105 hover:border-[#00f5ff] hover:bg-[#00f5ff]/10 hover:shadow-[0_0_28px_0_rgba(0,245,255,0.7)] active:scale-[0.96] active:shadow-[0_0_16px_-2px_rgba(0,245,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-8 sm:text-base sm:tracking-[0.15em] [-webkit-tap-highlight-color:transparent]"
            >
              Start a Project
            </a>
            <a
              href="#capabilities"
              className="inline-flex max-w-full touch-manipulation items-center justify-center rounded-full border border-[#00f5ff]/70 bg-transparent px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-[#00f5ff] shadow-[0_0_20px_-2px_rgba(0,245,255,0.55)] transition-all duration-200 hover:scale-105 hover:border-[#00f5ff] hover:bg-[#00f5ff]/10 hover:shadow-[0_0_28px_0_rgba(0,245,255,0.7)] active:scale-[0.96] active:shadow-[0_0_16px_-2px_rgba(0,245,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-8 sm:text-base sm:tracking-[0.15em] [-webkit-tap-highlight-color:transparent]"
            >
              Explore Capabilities
            </a>
          </motion.div>
        </motion.div>
      </div>

      <CapabilityModal capability={active} onClose={close} />
    </section>
  )
}
