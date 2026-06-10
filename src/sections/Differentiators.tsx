import SectionHeader from '@/components/SectionHeader'
import Disclosure from '@/components/Disclosure'

/**
 * Differentiators — why Blind Bull, as an editorial accordion. Each principle
 * collapses to a one-line summary and expands to a precise paragraph of detail,
 * giving the section a structured, professional feel. Minimalist, hairline-based.
 */
const principles = [
  {
    t: 'Measurable performance',
    summary: 'Speed and Core Web Vitals as a requirement, not an extra.',
    detail:
      'We set performance budgets before design and measure against them at every build. Largest Contentful Paint, interaction latency and bundle size are tracked, not assumed — so the site stays fast as it grows.',
  },
  {
    t: 'Code control',
    summary: 'Owned, readable, maintainable code. No black boxes.',
    detail:
      'Every project ships as clean, typed and documented code in a repository you control. No proprietary builders and no hidden dependencies — your team, or ours, can read, extend and maintain it at any time.',
  },
  {
    t: 'Asset ownership',
    summary: 'The infrastructure, data and repository are yours.',
    detail:
      'Hosting, domains, analytics and source all live under your accounts. You are never locked into our infrastructure; if we part ways, everything that is yours stays with you.',
  },
  {
    t: 'Scalability',
    summary: 'Architecture ready to grow without rewrites.',
    detail:
      'We design boundaries, data models and integrations for the next stage, not just the launch. Adding pages, features or traffic never means starting over from scratch.',
  },
  {
    t: 'Engineering, not templates',
    summary: 'Every system is designed, not assembled from a theme.',
    detail:
      'We never start from a marketplace theme. Structure, components and interactions are designed around your goals — which is precisely why the result performs and reads differently from template-built sites.',
  },
] as const

export default function Differentiators() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative scroll-mt-20 border-t border-white/5 bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow={
            <>
              [ WHY{' '}
              <span translate="no" className="notranslate">
                BLIND BULL
              </span>{' '}
              ]
            </>
          }
          titleId="why-title"
          title={
            <>
              We don&apos;t ship generic websites.{' '}
              <span className="bg-gradient-to-r from-[#00f5ff] to-[#0052ff] bg-clip-text text-transparent">
                We build digital infrastructure.
              </span>
            </>
          }
          support="With performance, control and ownership over every asset."
        />

        <div className="mt-4">
          {principles.map((p, i) => (
            <Disclosure
              key={p.t}
              index={String(i + 1).padStart(2, '0')}
              title={p.t}
              summary={p.summary}
              defaultOpen={i === 0}
            >
              <p className="max-w-2xl text-base leading-relaxed text-white/65">
                {p.detail}
              </p>
            </Disclosure>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="#standard"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
            See the standard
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
