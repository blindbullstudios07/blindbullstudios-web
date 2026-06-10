type Props = { className?: string }

/**
 * BrandLogo — premium brand system: a structural monogram (two mirrored "B"
 * letterforms sharing a central spine, inscribed in an upward triangle) paired
 * with the stacked "BLIND BULL / STUDIOS" wordmark. The triangle signals
 * structure and authority; white letterforms read solid at small sizes; cyan
 * frame + a green apex node carry the brand's electric / active accents.
 * Inline SVG only (no raster/canvas). Links to the hero. Reduced-motion safe.
 */
export default function BrandLogo({ className = '' }: Props) {
  return (
    <a
      href="#home"
      aria-label="Blind Bull Studios — go to top"
      className={`group relative inline-flex items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${className}`}
    >
      {/* Ambient glow behind icon + wordmark (static) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-5 -inset-y-3 -z-10 rounded-full bg-[#00f5ff]/15 blur-2xl"
      />

      {/* Monogram — triangular "BB" symbol */}
      <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.07] transition-all duration-300 group-hover:border-[#00f5ff]/55 group-hover:bg-white/[0.1] group-hover:shadow-[0_0_30px_-3px_rgba(0,82,255,0.9)]">
        <svg
          width="30"
          height="30"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
        >
          {/* Structural triangle frame — electric cyan */}
          <path
            d="M22 5 L39 37 H5 Z"
            stroke="#00f5ff"
            strokeWidth="2"
            strokeLinejoin="round"
            className="opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          />
          {/* Mirrored BB monogram sharing a central spine — solid white.
              Kept clear of the triangle edges with even padding on all sides. */}
          <path
            d="M22 19 V32
               M22 19 H24 a3 3 0 0 1 0 6 H22
               M22 25 H24.5 a3.5 3.5 0 0 1 0 7 H22
               M22 19 H20 a3 3 0 0 0 0 6 H22
               M22 25 H19.5 a3.5 3.5 0 0 0 0 7 H22"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Green active node at the apex */}
          <circle cx="22" cy="6" r="1.8" fill="#60ff88" />
        </svg>
      </span>

      {/* Wordmark — cohesive two-line lockup: uniform weight, tight tracking.
          translate="no" + notranslate keep browser translators from mangling the
          brand name (e.g. "BLIND BULL STUDIOS LLC"). */}
      <span translate="no" className="notranslate flex flex-col leading-[1.12]">
        <span className="font-mono text-sm font-bold tracking-[0.1em] text-white sm:text-[15px]">
          BLIND BULL
        </span>
        <span className="font-mono text-sm font-bold tracking-[0.1em] text-white sm:text-[15px]">
          STUDIOS <span className="text-[#00f5ff]/85">LLC</span>
        </span>
      </span>
    </a>
  )
}
