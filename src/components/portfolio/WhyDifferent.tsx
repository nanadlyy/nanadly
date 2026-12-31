import { professionalHighlights } from '../../data/services'
import { Reveal, StaggerWords } from '../motion/Reveal'
import { CreativeOrnament } from '../shared/CreativeOrnament'
import { ActionLink } from '../shared/Primitives'

/* ------------------------------------------------------------------ *
 *  WHY I'M DIFFERENT
 *
 *  The argument the whole site rests on, so it is drawn rather than
 *  listed: Creative Direction sits at the centre and the other five
 *  capabilities connect back to it, because that is the claim.
 *
 *  Two renderings of the same content. Above `lg` it is a radial
 *  diagram with real SVG connectors. Below `lg` the ring would be
 *  unreadable, so the same nodes become a vertical spine — the
 *  relationship survives, the geometry does not fight the screen.
 * ------------------------------------------------------------------ */

interface Capability {
  title: string
  note: string
  /** Angle on the ring, degrees, 0 = right, measured clockwise. */
  angle: number
}

const capabilities: Capability[] = [
  { title: 'Creative Strategy', note: 'The objective behind the idea.', angle: -90 },
  { title: 'Social Media Direction', note: 'How a brand behaves on feed.', angle: -30 },
  { title: 'Content Creation', note: 'Making the thing people watch.', angle: 30 },
  { title: 'Visual Design', note: 'The look, built to carry the message.', angle: 90 },
  { title: 'Content Production', note: 'Planning, shooting, delivering.', angle: 150 },
  { title: 'Audience Engagement', note: 'Reading what the audience does next.', angle: 210 },
]

const RADIUS = 37

function point(angle: number) {
  const rad = (angle * Math.PI) / 180
  return { x: 50 + RADIUS * Math.cos(rad), y: 50 + RADIUS * Math.sin(rad) }
}

export function WhyDifferent() {
  return (
    <section
      aria-labelledby="why-different"
      className="paper-grain relative overflow-hidden bg-softpink py-section"
    >
      {/* Ornaments live in the section's padding band and sit behind the
          content, so they can never land on a line of text. */}
      <CreativeOrnament
        name="asterisk"
        className="absolute top-8 left-[3%] -z-0 hidden h-12 w-12 text-cherry/30 sm:block"
        float
      />
      <CreativeOrnament
        name="arrow"
        className="absolute top-10 right-[4%] -z-0 hidden h-14 w-20 text-bubblegum/80 xl:block"
        rotate={-18}
      />

      <div className="shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16">
          {/* --- The argument --- */}
          <div>
            <Reveal>
              <p className="eyebrow text-cherry">Why I’m different</p>
            </Reveal>

            <h2
              id="why-different"
              className="mt-5 text-[clamp(1.875rem,4.2vw,3.25rem)] leading-[1.02] font-extrabold tracking-[-0.045em]"
            >
              <StaggerWords text="I don’t just create content." />
              <span className="mt-1 block font-editorial font-medium text-cherry italic">
                <StaggerWords text="I direct the strategy behind it." delay={0.2} />
              </span>
            </h2>

            <Reveal delay={0.15}>
              <p className="mt-7 max-w-[48ch] text-lede leading-relaxed text-ink/70">
                My experience as a Creative Director gives me a deeper understanding of how content
                works beyond the camera. I connect brand objectives, creative concepts, social media
                strategies, visual storytelling, and audience engagement to create content with a
                clear purpose.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="mt-9 flex flex-wrap gap-2">
                {professionalHighlights.slice(0, 2).map((item) => (
                  <li
                    key={item}
                    className="border-2 border-ink bg-paper px-3.5 py-2 text-xs font-bold tracking-[0.06em] text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-9">
                <ActionLink to="/creative-director" variant="solid">
                  See the creative direction work
                </ActionLink>
              </div>
            </Reveal>
          </div>

          {/* --- The diagram --- */}
          <Reveal delay={0.12}>
            <Diagram />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Diagram() {
  return (
    <>
      {/* Ring — large screens only */}
      <div className="relative hidden aspect-square w-full lg:block">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="var(--color-cherry)"
            strokeOpacity="0.22"
            strokeWidth="0.3"
            strokeDasharray="1.4 1.6"
          />
          {capabilities.map((c) => {
            const p = point(c.angle)
            return (
              <line
                key={c.title}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                stroke="var(--color-cherry)"
                strokeOpacity="0.3"
                strokeWidth="0.35"
              />
            )
          })}
        </svg>

        {/* Centre */}
        <div className="absolute top-1/2 left-1/2 z-10 w-[11.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-cherry px-4 py-7 text-center text-white shadow-[0_18px_36px_-18px_rgba(217,31,54,.75)]">
          <p className="text-[0.625rem] font-bold tracking-[0.18em] text-white/75 uppercase">
            At the centre
          </p>
          <p className="mt-1.5 font-display text-lg leading-tight font-extrabold tracking-[-0.03em]">
            Creative
            <br />
            Direction
          </p>
        </div>

        {capabilities.map((c) => {
          const p = point(c.angle)
          return (
            <div
              key={c.title}
              className="absolute w-[9.5rem] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <div className="border-2 border-ink bg-paper px-3 py-2.5 text-center">
                <p className="font-display text-[0.8125rem] leading-tight font-bold tracking-[-0.01em] text-ink">
                  {c.title}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Spine — everything below lg */}
      <ol className="relative lg:hidden">
        <li className="relative border-2 border-ink bg-cherry px-5 py-4 text-white">
          <p className="text-[0.625rem] font-bold tracking-[0.18em] text-white/75 uppercase">
            At the centre
          </p>
          <p className="mt-1 font-display text-xl font-extrabold tracking-[-0.03em]">
            Creative Direction
          </p>
          <p className="mt-1 text-sm text-white/80">
            Everything below connects back through this.
          </p>
        </li>
        {capabilities.map((c) => (
          <li key={c.title} className="relative ml-4 border-l-2 border-dashed border-cherry/40 pl-5">
            <span
              aria-hidden="true"
              className="absolute top-[1.45rem] -left-[0.3125rem] h-2 w-2 rounded-full bg-cherry"
            />
            <div className="py-4">
              <p className="font-display text-base font-bold tracking-[-0.01em] text-ink">
                {c.title}
              </p>
              <p className="mt-0.5 text-sm text-ink/70">{c.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 max-w-[42ch] text-sm leading-relaxed text-ink/70 lg:mt-5">
        My experience in creative direction connects strategy, storytelling, design, and content
        production.
      </p>
    </>
  )
}
