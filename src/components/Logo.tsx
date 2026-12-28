import Link from 'next/link'

/**
 * Roulettingo brand logo: a roulette-wheel emblem (conic segments of crimson +
 * navy around a gold-pip hub) next to the "Roulettingo" wordmark and the
 * "SPIN SMARTER" tagline. Inlined markup so it renders instantly, scales
 * crisply, and needs no extra request. The visible wordmark is the link's
 * accessible name; the artwork is aria-hidden to avoid a duplicate announcement.
 */
/*
 * The line under the wordmark, overridable from the admin.
 *
 * A DEFAULT rather than a required prop: Logo is rendered twice in the layout
 * (header and footer) and the two must never drift, and a site whose admin has
 * set nothing — or whose copy endpoint was unreachable — has to go on showing
 * this exact string. `tagline={undefined}` therefore lands here, which is what
 * the layout passes when the field is unset.
 */
const DEFAULT_TAGLINE = 'SPIN SMARTER'

export default function Logo({ className = '', tagline = DEFAULT_TAGLINE }: { className?: string; tagline?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 shrink-0 items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`.trim()}
    >
      {/* Roulette-wheel emblem */}
      <span
        aria-hidden="true"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full shadow-md shadow-ink/25"
        style={{
          background:
            'conic-gradient(#b3382f 0 45deg, #1c2430 45deg 90deg, #b3382f 90deg 135deg, #1c2430 135deg 180deg, #b3382f 180deg 225deg, #1c2430 225deg 270deg, #b3382f 270deg 315deg, #1c2430 315deg 360deg)',
        }}
      >
        <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-cream">
          <span className="h-[7px] w-[7px] rounded-full bg-gold" />
        </span>
      </span>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-semibold leading-[1.05] text-ink">
          Roulett<span className="text-brand">ingo</span>
        </span>
        <span aria-hidden className="mt-[3px] text-[11px] font-bold tracking-[0.22em] text-mute">{tagline}</span>
      </span>
    </Link>
  )
}
