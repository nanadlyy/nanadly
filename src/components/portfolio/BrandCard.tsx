import type { ClientProfile } from '../../data/clientProfiles'
import { performanceFor } from '../../data/clientPerformance'
import { CreativeOrnament } from '../shared/CreativeOrnament'
import { asset } from '../../lib/asset'

/**
 * An editorial take on a social profile — the information a profile
 * carries, set in this site's own type, rather than a copy of
 * Instagram's interface.
 *
 * Only what was actually supplied is shown. Where no authorised profile
 * image exists the card falls back to a typographic monogram instead of
 * inventing a logo, and no card ever prints a follower or post count:
 * none were supplied.
 */
export function BrandCard({ profile, onPreview }: { profile: ClientProfile; onPreview?: (p: ClientProfile) => void }) {
  const performance = performanceFor(profile.id)
  /* One figure per card, as a teaser for the full chart further down the
     page: a growth percentage if there is one, otherwise the growth a
     before/after pair carries, otherwise a standalone total. */
  const first = performance?.metrics[0]
  const headline = first
    ? first.kind === 'growth' || first.kind === 'total'
      ? { display: first.display, label: first.label }
      : { display: first.growth, label: first.label }
    : null

  return (
    <article className="group relative flex h-full flex-col border border-ink/15 bg-paper transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-ink hover:shadow-[0_24px_46px_-28px_rgba(35,31,32,.5)]">
      <div className="flex items-start gap-3.5 p-5">
        {profile.avatar ? (
          <img
            src={asset(profile.avatar)}
            alt={`${profile.name} profile picture`}
            loading="lazy"
            decoding="async"
            className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-cherry/25"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/15 bg-softpink font-display text-sm font-extrabold tracking-[-0.04em] text-cherry"
          >
            {initials(profile.name)}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base leading-tight font-bold tracking-[-0.02em] text-ink">
            {profile.name}
          </h3>
          <p className="mt-0.5 truncate text-xs text-ink/50">{profile.handle}</p>
          {profile.industry ? (
            <p className="mt-1.5 text-[0.6875rem] tracking-[0.1em] text-cherry uppercase">
              {profile.industry}
            </p>
          ) : null}
        </div>
      </div>

      {profile.note ? (
        <p className="px-5 pb-4 text-sm leading-relaxed text-ink/65">{profile.note}</p>
      ) : null}

      {profile.feedImage ? (
        <button
          type="button"
          onClick={() => onPreview?.(profile)}
          className="relative block overflow-hidden border-y border-ink/10 bg-softpink/40"
        >
          <img
            src={asset(profile.feedImage.src)}
            alt={profile.feedImage.alt}
            loading="lazy"
            decoding="async"
            className="h-44 w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
          />
          <span className="absolute right-2 bottom-2 bg-ink/80 px-2 py-1 text-[0.625rem] font-bold tracking-[0.14em] text-white uppercase">
            View feed
          </span>
        </button>
      ) : profile.posts && profile.posts.length > 0 ? (
        <ul className="grid grid-cols-3 gap-px border-y border-ink/10 bg-ink/10">
          {profile.posts.slice(0, 6).map((post) => (
            <li key={post.src} className="aspect-square bg-paper">
              <img
                src={post.src}
                alt={post.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative flex-1 border-y border-dashed border-ink/15 px-5 py-7">
          <CreativeOrnament
            name="asterisk"
            className="absolute top-4 right-4 h-4 w-4 text-bubblegum/70"
          />
          <p className="max-w-[26ch] text-xs leading-relaxed text-ink/45">
            No authorised profile preview has been supplied for this brand yet.
          </p>
        </div>
      )}

      {headline ? (
        <p className="px-5 pt-4 font-display text-lg font-extrabold tracking-[-0.03em] text-cherry tabular-nums">
          {headline.display}
          <span className="ml-2 font-body text-[0.6875rem] font-semibold tracking-[0.08em] text-ink/50 uppercase">
            {headline.label}
          </span>
        </p>
      ) : null}

      <div className="mt-auto p-5 pt-4">
        <a
          href={profile.url}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 border-b-2 border-cherry pb-1 text-[0.75rem] font-bold tracking-[0.14em] text-cherry uppercase transition-colors hover:border-ink hover:text-ink"
        >
          View Instagram profile <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

function initials(name: string): string {
  return name
    .replace(/[^\p{L}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}
