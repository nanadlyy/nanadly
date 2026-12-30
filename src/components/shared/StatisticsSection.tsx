import { socialStats, audienceCta } from '../../data/socialStats'
import { profile } from '../../data/profile'
import { CreativeOrnament } from './CreativeOrnament'
import { Reveal } from '../motion/Reveal'
import { ActionLink } from './Primitives'
import { CountUp } from '../motion/CountUp'

/**
 * Quick Highlights.
 *
 * Dark panel, pink figures, and each number counts up as it comes into
 * view — and again every time it is scrolled back to. The target is
 * always the figure in socialStats, so the animation changes how a
 * number arrives, never what it says.
 */
export function StatisticsSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-labelledby="audience-heading"
      className={`paper-grain relative overflow-hidden bg-ink text-paper ${
        compact ? 'py-[clamp(3rem,6vw,5rem)]' : 'py-section'
      }`}
    >
      <CreativeOrnament
        name="flower"
        className="absolute top-10 right-[6%] hidden h-16 w-16 text-bubblegum/35 sm:block"
        float
        rotate={16}
      />
      <CreativeOrnament
        name="squiggle"
        className="absolute bottom-10 left-[4%] hidden h-10 w-24 text-cherry/50 lg:block"
      />

      <div className="shell relative">
        <Reveal>
          <p className="eyebrow text-bubblegum">Quick highlights</p>
          <h2 id="audience-heading" className="mt-4 max-w-[16ch] text-h2 text-paper">
            Numbers that
            <span className="font-editorial font-medium text-bubblegum italic"> actually </span>
            travel.
          </h2>
        </Reveal>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {socialStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="border-t-2 border-bubblegum pt-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <CountUp
                    to={stat.to}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="block font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-none font-extrabold tracking-[-0.05em] text-bubblegum tabular-nums"
                  />
                  <span className="mt-3 block text-sm leading-snug font-semibold text-paper">
                    {stat.label}
                  </span>
                  {stat.note ? (
                    <span className="mt-1 block text-xs text-paper/45">{stat.note}</span>
                  ) : null}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-start gap-7 border-t border-paper/15 pt-10 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[26ch] font-editorial text-[clamp(1.5rem,3.2vw,2.25rem)] leading-tight text-paper italic">
              {audienceCta}
            </p>
            <div className="flex flex-wrap gap-3">
              <ActionLink href={profile.links.tiktok.href} external variant="solid">
                TikTok {profile.links.tiktok.handle}
              </ActionLink>
              <ActionLink href={profile.links.instagram.href} external variant="outlineLight">
                Instagram {profile.links.instagram.handle}
              </ActionLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
