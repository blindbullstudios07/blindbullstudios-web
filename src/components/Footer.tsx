const nav = [
  { label: 'Services', href: '#capabilities' },
  { label: 'Process', href: '#standard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8 lg:px-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00f5ff] shadow-[0_0_10px] shadow-[#00f5ff]" />
            <span
              translate="no"
              className="notranslate font-mono text-[11px] font-medium tracking-[0.34em] text-white/90"
            >
              BLIND BULL STUDIOS
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/55">
            Elite digital engineering: web platforms, intelligent systems and
            infrastructure for organizations that demand scale.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">
            Navigation
          </h2>
          <ul className="flex flex-col gap-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-sm text-white/65 transition-colors hover:text-[#00f5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">
            Contact
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="mailto:raul@blindbullstudios.com"
                className="text-sm text-white/65 transition-colors hover:text-[#00f5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                raul@blindbullstudios.com
              </a>
            </li>
            <li>
              <a
                href="tel:+13863949300"
                className="text-sm text-white/65 transition-colors hover:text-[#00f5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                +1 386 394 9300
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/13863949300"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 text-[#25D366]"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
                </svg>
                WhatsApp
              </a>
            </li>
          </ul>
          <a
            href="#contact"
            className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Start a Project →
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/55 md:flex-row md:px-8 lg:px-12">
          <span>
            © 2026{' '}
            <span translate="no" className="notranslate">
              Blind Bull Studios LLC
            </span>
            . All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <a
              href="/privacy"
              className="transition-colors hover:text-[#00f5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Privacy
            </a>
            <span className="font-mono tracking-[0.2em]">ELITE DIGITAL ENGINEERING</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
