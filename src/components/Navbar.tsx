import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import BrandLogo from '@/components/BrandLogo'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#capabilities' },
  { label: 'Process', href: '#standard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * Navbar — fixed top bar: brand lockup (logo + name) on the left, horizontal
 * section navigation on the right. The active section is tracked via scroll-spy
 * (IntersectionObserver) and highlighted by colour on its name (no separator
 * lines). Collapses to an accessible menu on small screens.
 */
export default function Navbar() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  // Backdrop appears once scrolled so page content never shows through the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy (scroll-based so it survives lazy-mounted sections, which an
  // IntersectionObserver created at mount would miss). The active link is the
  // last section whose top has crossed 40% of the viewport. The DOM is queried
  // live on each frame, so sections that load later are picked up automatically.
  useEffect(() => {
    let raf = 0
    const compute = () => {
      raf = 0
      const offset = window.innerHeight * 0.4
      let current = links[0].href.slice(1)
      for (const l of links) {
        const el = document.getElementById(l.href.slice(1))
        if (el && el.getBoundingClientRect().top <= offset) {
          current = l.href.slice(1)
        }
      }
      setActive(current)
    }
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header
      initial={reduced ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-black/80 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((l) => {
              const isActive = active === l.href.slice(1)
              return (
                <li key={l.href} className="relative">
                  <a
                    href={l.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded text-[13px] font-medium uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black ${
                      isActive
                        ? 'font-semibold text-[#00f5ff] [text-shadow:0_0_12px_rgba(0,245,255,0.55)]'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-light"
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] rounded-full bg-[#00f5ff] shadow-[0_0_10px_2px_rgba(0,245,255,0.75)]"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                    >
                      {/* Light glint that travels along the bar on selection */}
                      {!reduced && (
                        <motion.span
                          className="absolute inset-y-0 w-1/3 rounded-full bg-white/90 blur-[2px]"
                          initial={{ left: '-33%', opacity: 0 }}
                          animate={{ left: '100%', opacity: [0, 1, 0] }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                        />
                      )}
                    </motion.span>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-white/80 transition-colors hover:border-[#00f5ff]/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] md:hidden [-webkit-tap-highlight-color:transparent]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M3 3l12 12M15 3L3 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2 5h14M2 9h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile primary"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden"
          >
            <ul className="mx-4 mb-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/90 p-2 backdrop-blur-md">
              {links.map((l) => {
                const isActive = active === l.href.slice(1)
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-[0.15em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] ${
                        isActive
                          ? 'bg-[#00f5ff]/10 text-[#00f5ff] [text-shadow:0_0_12px_rgba(0,245,255,0.5)]'
                          : 'text-white/75 hover:bg-white/5 hover:text-[#00f5ff]'
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
