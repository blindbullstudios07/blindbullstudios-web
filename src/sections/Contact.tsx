import { useState, type CSSProperties, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import SectionHeader from '@/components/SectionHeader'

const fieldClass =
  'w-full rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-base text-white placeholder:text-white/45 transition-colors focus:border-[#00f5ff]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff]/50'
const labelClass =
  'mb-1.5 block font-mono text-xs uppercase tracking-[0.25em] text-white/50'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

const PHONE_DISPLAY = '+1 386 394 9300'
const PHONE_E164 = '+13863949300'
const WHATSAPP_URL = 'https://wa.me/13863949300'
const EMAIL = 'raul@blindbullstudios.com'

const lineIcon = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

/** Recognizable WhatsApp glyph (speech bubble + handset). */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
    </svg>
  )
}

/** Per-card timing for the orbiting light border (negative delays desync the beams). */
function orbitStyle(duration: string, delay: string, opacity?: number): CSSProperties {
  return {
    '--bb-orbit-duration': duration,
    '--bb-orbit-delay': delay,
    ...(opacity !== undefined ? { '--bb-orbit-opacity': opacity } : {}),
  } as CSSProperties
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const reduced = useReducedMotion()

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Honeypot: real users leave this empty; bots fill it. Silently succeed.
    if (data.get('botcheck')) {
      setStatus('success')
      return
    }

    setStatus('submitting')
    setErrorMsg('')

    const payload = {
      access_key: ACCESS_KEY,
      subject: 'New project request — Blind Bull Studios',
      from_name: 'Blind Bull Studios Website',
      name: data.get('name'),
      organization: data.get('organization'),
      email: data.get('email'),
      goal: data.get('goal'),
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const result = (await res.json()) as { success: boolean; message?: string }

      if (result.success) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('error')
        setErrorMsg(result.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please check your connection and try again.')
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 bg-black py-24 md:py-32"
    >
      {/* Ambient corporate glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,245,255,0.07),rgba(0,82,255,0.04)_55%,transparent)] blur-2xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div>
          <SectionHeader
            eyebrow="[ CONTACT ]"
            titleId="contact-title"
            title="Tell us what you need to build."
            support="Reach us directly, or send your project details — we respond with architecture, not templates."
          />

          {/* Direct contact — corporate details */}
          <div className="mt-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">
              Direct contact
            </p>

            <div className="mt-5 space-y-4">
              {/* Principal contact — founder card */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                style={orbitStyle('9s', '0s')}
                className="bb-orbit-border relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 shadow-[0_24px_60px_-32px_rgba(0,245,255,0.25)]"
              >
                <div className="flex items-center gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-[#00f5ff]/30 bg-gradient-to-br from-[#00f5ff]/15 to-[#0052ff]/10 font-display text-lg font-semibold tracking-[0.08em] text-[#00f5ff]"
                  >
                    RC
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#00f5ff]/85">
                      Principal contact
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                      Raul Cuicas
                    </p>
                    <p className="mt-0.5 text-sm text-white/55">
                      Founder &amp; Lead Engineer — Blind Bull Studios
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="flex items-center gap-2 text-xs text-white/65">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60ff88]/60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#60ff88]" />
                    </span>
                    Available for new engagements
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                    Direct · No intermediaries
                  </span>
                </div>
              </motion.div>

              {/* Channels — email & phone cards */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease: 'easeOut', delay: 0.12 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                <a
                  href={`mailto:${EMAIL}`}
                  style={orbitStyle('11s', '-4s')}
                  className="bb-orbit-border group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-[#00f5ff]/25 bg-[#00f5ff]/5 text-[#00f5ff]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...lineIcon}>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                      Email
                    </span>
                    <span className="block truncate text-[15px] text-white transition-colors group-hover:text-[#00f5ff]">
                      {EMAIL}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${PHONE_E164}`}
                  style={orbitStyle('11s', '-9s')}
                  className="bb-orbit-border group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-[#00f5ff]/25 bg-[#00f5ff]/5 text-[#00f5ff]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...lineIcon}>
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                      Phone
                    </span>
                    <span className="block truncate text-[15px] text-white transition-colors group-hover:text-[#00f5ff]">
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
              </motion.div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_28px_-6px_rgba(37,211,102,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div
          style={orbitStyle('14s', '-6s', 0.5)}
          className="bb-orbit-border rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
        >
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">
              Project brief
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              Reviewed personally
            </span>
          </div>
          {status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="flex h-full min-h-[280px] flex-col items-center justify-center text-center"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#60ff88]/40 text-[#60ff88]">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <h3 className="text-lg font-semibold text-white">Request received.</h3>
              <p className="mt-2 max-w-sm text-base text-white/60">
                Thank you. We&apos;ll review your goal and get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-[#00f5ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Honeypot — hidden from users, off the accessibility tree. */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div>
                <label htmlFor="c-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={fieldClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="c-org" className={labelClass}>
                  Organization
                </label>
                <input
                  id="c-org"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  className={fieldClass}
                  placeholder="Company or organization"
                />
              </div>
              <div>
                <label htmlFor="c-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={fieldClass}
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="c-goal" className={labelClass}>
                  Project goal
                </label>
                <textarea
                  id="c-goal"
                  name="goal"
                  required
                  rows={4}
                  className={`${fieldClass} resize-none`}
                  placeholder="What do you need to build or scale?"
                />
              </div>
              {status === 'error' && (
                <p
                  role="alert"
                  className="-mt-1 text-sm text-[#ff6b6b]"
                >
                  {errorMsg}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00f5ff] to-[#2f6fff] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#050505] transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-[#00f5ff]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
              >
                {status === 'submitting' ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                      <path
                        className="opacity-90"
                        fill="currentColor"
                        d="M12 2a10 10 0 0 1 10 10h-3a7 7 0 0 0-7-7V2z"
                      />
                    </svg>
                    Sending…
                  </>
                ) : (
                  'Start a Corporate Project'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
