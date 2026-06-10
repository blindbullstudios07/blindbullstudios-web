import BrandLogo from '@/components/BrandLogo'

/**
 * Privacy — standalone legal page served at /privacy. Self-contained layout
 * (no anchor-based Navbar/Footer) so links never break off the home page.
 * Content reflects the site's ACTUAL data practices: a contact form delivered
 * via Web3Forms, hosting on Cloudflare, and Google Fonts. No tracking cookies.
 */

const UPDATED = 'June 8, 2026'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold text-white md:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-white/70">{children}</div>
    </section>
  )
}

export default function Privacy() {
  return (
    <div className="min-h-dvh bg-black text-white">
      {/* Top bar */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5 md:px-8 lg:px-12">
          <BrandLogo />
          <a
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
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
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              <path d="M13 8H3M7 4 3 8l4 4" />
            </svg>
            Back to site
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-8 bg-[#00f5ff]" />
          <span className="font-mono text-[11px] font-medium tracking-[0.34em] text-[#00f5ff]">
            [ LEGAL ]
          </span>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
          Last updated: {UPDATED}
        </p>

        <p className="mt-8 text-base leading-relaxed text-white/70">
          This Privacy Policy explains how{' '}
          <strong translate="no" className="notranslate text-white">
            Blind Bull Studios LLC
          </strong>{' '}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information when you
          visit <strong className="text-white">blindbullstudios.com</strong> or contact us
          through this website.
        </p>

        <Section title="Information we collect">
          <p>
            We only collect the information you choose to send us through our contact
            form: your <strong className="text-white">name</strong>, your{' '}
            <strong className="text-white">organization</strong> (optional), your{' '}
            <strong className="text-white">email address</strong>, and the{' '}
            <strong className="text-white">project details</strong> you describe. We do not
            require you to create an account, and we do not knowingly collect any other
            personal data.
          </p>
        </Section>

        <Section title="How we use your information">
          <p>
            We use the information solely to respond to your inquiry, discuss your project,
            and provide the services you request. We do{' '}
            <strong className="text-white">not</strong> sell, rent, or share your information
            for advertising or marketing purposes.
          </p>
        </Section>

        <Section title="Service providers">
          <p>To operate this site we rely on a few trusted providers:</p>
          <ul className="ml-1 list-inside list-disc space-y-2">
            <li>
              <strong className="text-white">Web3Forms</strong> — delivers your contact-form
              submission to our email inbox.
            </li>
            <li>
              <strong className="text-white">Cloudflare</strong> — hosts and serves the
              website; it may process technical data (such as your IP address and request
              metadata) to deliver content securely.
            </li>
            <li>
              <strong className="text-white">Cloudflare Web Analytics</strong> — provides
              privacy-first, cookieless traffic statistics; it sets no cookies and collects
              no personal data.
            </li>
            <li>
              <strong className="text-white">Google Fonts</strong> — fonts are loaded from
              Google&rsquo;s servers, which may receive your browser&rsquo;s IP address when
              rendering the page.
            </li>
          </ul>
        </Section>

        <Section title="Cookies & analytics">
          <p>
            This website does not set advertising or tracking cookies, and it does not run
            third-party advertising trackers.
          </p>
          <p>
            We use <strong className="text-white">Cloudflare Web Analytics</strong> to
            understand aggregate traffic and site performance. It is privacy-first and{' '}
            <strong className="text-white">cookieless</strong> — it does not use cookies,
            does not fingerprint visitors, and collects no personal data. This is why the
            site needs no cookie banner.
          </p>
        </Section>

        <Section title="Data retention">
          <p>
            We keep the messages you send us for as long as needed to respond and to
            maintain our normal business records. You can ask us to delete your information
            at any time.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You may request to access, correct, or delete the personal information you have
            shared with us. To do so, email us at the address below and we will respond
            promptly.
          </p>
        </Section>

        <Section title="Contact">
          <p>For any privacy question or request, contact us:</p>
          <ul className="ml-1 space-y-1.5">
            <li>
              Email:{' '}
              <a
                href="mailto:raul@blindbullstudios.com"
                className="text-[#00f5ff] transition-colors hover:text-white"
              >
                raul@blindbullstudios.com
              </a>
            </li>
            <li>
              Phone:{' '}
              <a
                href="tel:+13863949300"
                className="text-[#00f5ff] transition-colors hover:text-white"
              >
                +1 386 394 9300
              </a>
            </li>
          </ul>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted
            on this page with a new &ldquo;last updated&rdquo; date.
          </p>
        </Section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-white/55 md:flex-row md:px-8 lg:px-12">
          <span>
            © 2026{' '}
            <span translate="no" className="notranslate">
              Blind Bull Studios LLC
            </span>
            . All rights reserved.
          </span>
          <a href="/" className="transition-colors hover:text-[#00f5ff]">
            blindbullstudios.com
          </a>
        </div>
      </footer>
    </div>
  )
}
