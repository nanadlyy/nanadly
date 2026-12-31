import type { ReactNode } from 'react'
import { CreativeOrnament } from './CreativeOrnament'
import { StaggerWords, Reveal } from '../motion/Reveal'

/**
 * Reusable page-opening composition. Each page passes its own surface tone
 * and ornament set, so the two portfolio identities read as different
 * atmospheres while sharing one structural system.
 */
export function EditorialHero({
  eyebrow,
  headline,
  lede,
  meta,
  surface = 'paper',
  children,
  ornaments = true,
}: {
  eyebrow: string
  /** Rendered line by line, word-staggered. */
  headline: string[]
  lede?: string
  meta?: { label: string; value: string }[]
  surface?: 'paper' | 'softpink' | 'cherry' | 'ink'
  children?: ReactNode
  ornaments?: boolean
}) {
  const surfaces = {
    paper: 'bg-paper text-ink',
    softpink: 'bg-softpink text-ink',
    cherry: 'bg-cherry text-paper',
    ink: 'bg-ink text-paper',
  } as const

  const accentTone = surface === 'cherry' || surface === 'ink' ? 'text-bubblegum' : 'text-cherry'

  return (
    <section className={`paper-grain relative overflow-hidden ${surfaces[surface]}`}>
      {ornaments ? (
        <>
          <CreativeOrnament
            name="asterisk"
            className={`absolute top-28 right-[5%] hidden h-12 w-12 sm:block sm:h-20 sm:w-20 ${accentTone} opacity-70`}
            float
            rotate={-12}
          />
          <CreativeOrnament
            name="squiggle"
            className={`absolute bottom-8 left-0 hidden h-8 w-[55%] lg:block ${accentTone} opacity-30`}
          />
        </>
      ) : null}

      <div className="shell relative pt-[clamp(7rem,14vw,11rem)] pb-[clamp(3rem,7vw,5.5rem)]">
        <Reveal y={14}>
          <p className={`eyebrow ${accentTone}`}>{eyebrow}</p>
        </Reveal>

        <h1 className="mt-6 text-h1">
          {headline.map((line, i) => (
            <span key={line} className="block">
              <StaggerWords text={line} delay={0.12 + i * 0.12} />
            </span>
          ))}
        </h1>

        {lede ? (
          <Reveal delay={0.25} className="mt-8 max-w-[52ch]">
            <p className="text-lede leading-relaxed opacity-80">{lede}</p>
          </Reveal>
        ) : null}

        {meta ? (
          <Reveal delay={0.32}>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-current/20 pt-6">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="eyebrow opacity-55">{m.label}</dt>
                  <dd className="mt-1.5 font-display text-base font-bold tracking-tight">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}

        {children}
      </div>
    </section>
  )
}
