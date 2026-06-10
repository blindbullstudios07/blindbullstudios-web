import { motion, useReducedMotion, type Variants } from 'motion/react'

/**
 * Hero — Blind Bull Studios. Centered lockup over deep black with subtle CSS
 * depth glows: eyebrow badge → headline → subheadline → two CTAs. Framer Motion
 * staggered entrance, reduced-motion aware.
 */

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

export default function Hero() {
  const reduced = useReducedMotion()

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
          {/* Eyebrow badge */}
          <motion.div
            variants={itemVariants}
            className="relative mb-6 inline-flex overflow-hidden rounded-full bg-[#00f5ff]/25 p-[1.5px] shadow-[0_0_22px_-4px_rgba(0,245,255,0.65)]"
          >
            <span className="relative rounded-full bg-black px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.28em]">
              <span className="bb-shine">Corporate Web Development</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="block">Professional websites</span>
            <span className="bb-shine block">for growing brands.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.div variants={itemVariants} className="mx-auto max-w-2xl">
            <p className="text-lg leading-relaxed text-white/70 md:text-xl">
              <span className="font-medium text-white">Custom, fast and optimized</span>{' '}
              websites that turn your vision into a{' '}
              <span className="font-medium text-white">digital business asset</span>.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            {/* One-time light pulse as the CTAs enter the viewport */}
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
    </section>
  )
}
