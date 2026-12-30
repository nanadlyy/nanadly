import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { Seo } from '../components/shared/Seo'
import { CreativeOrnament, CreativeStamp } from '../components/shared/CreativeOrnament'
import { ActionLink, Marquee, SectionHeading } from '../components/shared/Primitives'
import { MaskReveal, Reveal, StaggerWords } from '../components/motion/Reveal'
import { VideoMarquee } from '../components/portfolio/VideoMarquee'
import { WhyDifferent } from '../components/portfolio/WhyDifferent'
import { ContactCTA } from '../components/shared/ContactCTA'
import { asset } from '../lib/asset'

/**
 * The homepage is the personal-branding page, not a second portfolio.
 * Detailed work lives on the portfolio pages; what stays here is who she
 * is, the argument for her, and the doors into each body of work.
 */
export default function Home() {
  return (
    <>
      <Seo
        title="Nanadly — Nadiya Darma Rinanda | Creative Strategist & Storyteller"
        description="Creative Strategist & Storyteller. Content creation, creative direction, social media strategy and visual storytelling from Madiun, Indonesia."
        path="/"
      />

      <Hero />
      <VideoMarquee />
      <Marquee
        items={[
          'The Art of Creating',
          'Creative Direction',
          'Social Media Strategy',
          'Content Production',
          'Visual Storytelling',
        ]}
      />
      <WhyDifferent />
      <PortfolioEntrances />
      <AdditionalExperience />
      <ContactCTA
        line="Have a story to tell?"
        cta="Start a conversation"
        tone="cherry"
        track="creator"
      />
    </>
  )
}

/* ---------------------------------------------------------------- *
 *  Hero — oversized type against the supplied portrait
 * ---------------------------------------------------------------- */

function Hero() {
  const portrait = profile.portraits.hero

  return (
    <section className="paper-grain relative overflow-hidden bg-paper">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 hidden h-full w-[38%] bg-softpink lg:block"
      />
      <CreativeOrnament
        name="asterisk"
        className="absolute top-[18%] left-[3%] hidden h-10 w-10 text-cherry/35 sm:block"
        float
      />

      <div className="shell relative grid items-center gap-12 pt-[clamp(6.5rem,13vw,9rem)] pb-[clamp(3.5rem,8vw,6rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
        {/* --- Type --- */}
        <div className="relative">
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] font-bold tracking-[0.2em] text-ink/55 uppercase">
              <span className="text-cherry">{profile.fullName}</span>
              <CreativeOrnament name="asterisk" className="h-2.5 w-2.5 text-bubblegum" />
              <span>{profile.creatorName}</span>
            </p>
          </Reveal>

          <h1 className="mt-6 text-[clamp(2.5rem,6.4vw,5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">
            <StaggerWords text="From strategy" />
            <span className="mt-1 block font-editorial font-medium text-cherry italic">
              <StaggerWords text="to screen." delay={0.18} />
            </span>
          </h1>

          <Reveal delay={0.2}>
            <p className="mt-6 font-display text-base font-bold tracking-[0.02em] text-ink sm:text-lg">
              {profile.positioning}
            </p>
            <p className="mt-3 max-w-[46ch] text-lede leading-relaxed text-ink/70">
              {profile.heroDescription}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink to="/content-creator" variant="solid">
                Content Creator
              </ActionLink>
              <ActionLink to="/creative-director" variant="outline">
                Creative Director
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <p className="mt-8 text-[0.6875rem] font-bold tracking-[0.2em] text-ink/40 uppercase">
              {profile.shortLocation}
            </p>
          </Reveal>
        </div>

        {/* --- Portrait --- */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -top-4 -left-4 hidden h-full w-full border-2 border-cherry/35 sm:block"
          />
          <MaskReveal className="relative" delay={0.1}>
            {portrait ? (
              <img
                src={asset(portrait)}
                alt={profile.portraitAlt}
                width={1200}
                height={1022}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full bg-softpink object-cover object-[62%_28%]"
              />
            ) : (
              <div className="grid aspect-[4/5] w-full place-items-center bg-softpink">
                <span className="font-display text-5xl font-extrabold text-cherry/40">NDR</span>
              </div>
            )}
          </MaskReveal>

          <CreativeStamp className="absolute -top-8 -left-8 z-10 hidden h-20 w-20 text-cherry sm:block" />
          <CreativeOrnament
            name="flower"
            className="absolute -right-4 -bottom-6 hidden h-16 w-16 text-bubblegum sm:block"
            float
            rotate={18}
          />

          <p className="mt-4 max-w-[30ch] font-editorial text-sm text-ink/55 italic">
            {profile.differentiator}
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  The two main portfolio entrances
 * ---------------------------------------------------------------- */

function PortfolioEntrances() {
  return (
    <section aria-labelledby="identities" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="Two ways in"
          title="One brand,"
          accent="two disciplines."
          as="h2"
        />
        <h2 id="identities" className="sr-only">
          Portfolios
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden bg-ink/12 lg:grid-cols-2">
          <Reveal className="bg-softpink">
            <Link
              to="/content-creator"
              className="group relative flex h-full flex-col justify-between overflow-hidden p-8 transition-colors duration-500 hover:bg-bubblegum/55 sm:p-11"
            >
              <CreativeOrnament
                name="sparkle"
                className="absolute top-8 right-8 h-10 w-10 text-cherry opacity-60 transition-transform duration-700 group-hover:rotate-45"
              />
              <div>
                <p className="eyebrow text-cherry">01 — Creator</p>
                <p className="mt-6 font-display text-[clamp(2rem,5vw,3.25rem)] leading-[0.95] font-extrabold tracking-[-0.055em]">
                  NANADLY
                </p>
                <p className="mt-2 font-editorial text-xl text-cherry italic">Content Creator</p>
                <p className="mt-6 max-w-[34ch] text-ink/70">
                  Lifestyle, local discoveries, and brand storytelling.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.6875rem] font-bold tracking-[0.16em] text-ink/55 uppercase">
                <span>Places To Go</span>
                <span aria-hidden="true">·</span>
                <span>Cafe</span>
                <span aria-hidden="true">·</span>
                <span>F&amp;B</span>
                <span aria-hidden="true">·</span>
                <span>Events</span>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.16em] text-cherry uppercase">
                Enter portfolio
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="bg-paper">
            <Link
              to="/creative-director"
              className="group relative flex h-full flex-col justify-between overflow-hidden p-8 transition-colors duration-500 hover:bg-cherry hover:text-paper sm:p-11"
            >
              <CreativeOrnament
                name="arrow"
                className="absolute top-10 right-8 h-10 w-16 text-cherry transition-colors duration-500 group-hover:text-paper"
                rotate={-6}
              />
              <div>
                <p className="eyebrow text-cherry transition-colors duration-500 group-hover:text-paper">
                  02 — Director
                </p>
                <p className="mt-6 font-display text-[clamp(1.5rem,3.6vw,2.4rem)] leading-[0.98] font-extrabold tracking-[-0.05em]">
                  NADIYA DARMA
                  <br />
                  RINANDA
                </p>
                <p className="mt-2 font-editorial text-xl text-cherry italic transition-colors duration-500 group-hover:text-paper">
                  Creative Director
                </p>
                <p className="mt-6 max-w-[34ch] text-ink/70 transition-colors duration-500 group-hover:text-paper/80">
                  Creative concepts, campaigns, strategy, and execution.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.6875rem] font-bold tracking-[0.16em] text-ink/55 uppercase transition-colors duration-500 group-hover:text-paper/70">
                <span>Strategy</span>
                <span aria-hidden="true">·</span>
                <span>Campaigns</span>
                <span aria-hidden="true">·</span>
                <span>Direction</span>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.16em] text-cherry uppercase transition-colors duration-500 group-hover:text-paper">
                Enter portfolio
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Additional experience — deliberately smaller than the two above
 * ---------------------------------------------------------------- */

function AdditionalExperience() {
  return (
    <section aria-labelledby="additional" className="pb-section">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t-2 border-ink pt-6">
          <h2
            id="additional"
            className="font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-extrabold tracking-[-0.035em]"
          >
            Additional experience
          </h2>
          <Link
            to="/additional-experience"
            className="text-[0.75rem] font-bold tracking-[0.16em] text-cherry uppercase hover:text-ink"
          >
            See both →
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {profile.additionalExperience.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08} as="li">
              <Link
                to={item.to}
                className="group relative flex h-full flex-col justify-between border border-ink/18 bg-paper p-6 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-ink hover:shadow-[0_22px_44px_-28px_rgba(35,31,32,.5)]"
              >
                <div>
                  <p className="text-[0.625rem] font-bold tracking-[0.2em] text-bubblegum uppercase">
                    0{i + 3}
                  </p>
                  <p className="mt-3 font-display text-lg leading-tight font-bold tracking-[-0.02em]">
                    {item.title}
                  </p>
                  <p className="mt-2.5 max-w-[38ch] text-sm leading-relaxed text-ink/65">
                    {item.blurb}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.16em] text-cherry uppercase">
                  View work
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
