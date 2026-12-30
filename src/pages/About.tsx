import { profile } from '../data/profile'
import { Seo } from '../components/shared/Seo'
import { EditorialHero } from '../components/shared/EditorialHero'
import { Link } from 'react-router-dom'
import { ActionLink, Marquee, SectionHeading } from '../components/shared/Primitives'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { MaskReveal, Reveal } from '../components/motion/Reveal'
import { ContactCTA } from '../components/shared/ContactCTA'
import { asset } from '../lib/asset'

export default function About() {
  return (
    <>
      <Seo
        title="About — Nadiya Darma Rinanda (Nanadly)"
        description="Nadiya Darma Rinanda, also known as Nanadly: a Creative Strategist and Storyteller working across content creation, creative direction, social media strategy and visual storytelling, based in Madiun, East Java."
        path="/about"
      />

      <EditorialHero
        eyebrow="About"
        headline={['Creative', 'Strategist &', 'Storyteller.']}
        lede={profile.intro[0]}
        surface="softpink"
        meta={[
          { label: 'Full name', value: profile.fullName },
          { label: 'Creator name', value: profile.creatorName },
          { label: 'Location', value: profile.location },
        ]}
      />

      <Biography />
      <Marquee
        items={profile.disciplines}
        tone="pink"
        separator="✳"
      />
      <Disciplines />
      <ContactCTA line="Let’s create it together." cta="Contact" tone="ink" track="creator" />
    </>
  )
}

function Biography() {
  return (
    <section className="py-section">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* A different crop of the same photograph: squarer, framed to
            the left, so the page never repeats the homepage composition. */}
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <MaskReveal>
            {profile.portraits.about ? (
              <img
                src={asset(profile.portraits.about)}
                alt={profile.portraitAlt}
                width={1200}
                height={1022}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full bg-softpink object-cover object-[38%_32%]"
              />
            ) : (
              <div className="grid aspect-square w-full place-items-center bg-softpink">
                <span className="font-display text-5xl font-extrabold text-cherry/40">NDR</span>
              </div>
            )}
          </MaskReveal>

          <div className="relative mt-5 flex items-start gap-4">
            <CreativeOrnament
              name="arrow"
              className="h-10 w-16 shrink-0 text-cherry"
              rotate={18}
            />
            <p className="max-w-[28ch] font-editorial text-sm leading-relaxed text-ink/60 italic">
              {profile.differentiator}
            </p>
          </div>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow text-cherry">In her words</p>
          </Reveal>

          {profile.intro.map((para, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p
                className={
                  i === 0
                    ? 'mt-6 font-editorial text-[clamp(1.375rem,2.8vw,2rem)] leading-[1.3] text-ink'
                    : 'mt-6 text-lede leading-relaxed text-ink/70'
                }
              >
                {para}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <div className="mt-12 border-t border-ink/15 pt-8">
              <p className="eyebrow text-cherry">Find her</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ActionLink href={profile.links.tiktok.href} external variant="outline">
                  TikTok {profile.links.tiktok.handle}
                </ActionLink>
                <ActionLink href={profile.links.instagram.href} external variant="outline">
                  Instagram {profile.links.instagram.handle}
                </ActionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Disciplines() {
  /* Four distinct roles, kept distinct. No dates or durations appear
     anywhere, because none were supplied. */
  const blocks = [
    {
      title: 'Content Creator',
      kicker: 'As Nanadly',
      body: 'Short-form video for TikTok and Instagram — places to go, cafes, food, events, fashion and beauty, concepted and presented end to end.',
      to: '/content-creator',
      linkLabel: 'View the video portfolio',
      feature: true,
    },
    {
      title: 'Creative Director',
      kicker: 'As Nadiya Darma Rinanda',
      body: 'Turning brand objectives into social media strategy, creative concepts and campaigns, and leading the team that executes them.',
      to: '/creative-director',
      linkLabel: 'View the case studies',
      feature: true,
    },
    {
      title: 'Graphic Designer',
      kicker: 'At ATAMA',
      body: 'Social media design, visual communication and campaign assets built inside each client’s own brand language.',
      to: '/additional-experience/graphic-design',
      linkLabel: 'View the artwork',
    },
    {
      title: 'Content Producer & Talent',
      kicker: 'At All In Media',
      body: 'Producing and presenting promotional and review content for local businesses, as part of the All In team in Malang.',
      to: '/additional-experience/content-producer',
      linkLabel: 'View the production work',
    },
  ]

  return (
    <section aria-labelledby="disciplines" className="pb-section">
      <div className="shell">
        <SectionHeading
          eyebrow="Professional journey"
          title="Four roles,"
          accent="one way of thinking."
          as="h2"
        />
        <h2 id="disciplines" className="sr-only">
          Professional journey
        </h2>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[56ch] text-lede leading-relaxed text-ink/65">
            {profile.intro[1]}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px bg-ink/12 sm:grid-cols-2">
          {blocks.map((block, i) => (
            <Reveal key={block.title} delay={i * 0.07} className="h-full">
              <Link
                to={block.to}
                className={`group relative flex h-full flex-col justify-between p-7 transition-colors duration-500 sm:p-9 ${
                  block.feature
                    ? 'bg-softpink hover:bg-bubblegum/55'
                    : 'bg-paper hover:bg-softpink/70'
                }`}
              >
                <div>
                  <span className="font-display text-xs font-bold text-cherry tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-4 text-[0.625rem] font-bold tracking-[0.18em] text-ink/45 uppercase">
                    {block.kicker}
                  </p>
                  <h3 className="mt-1.5 text-[clamp(1.375rem,2.4vw,1.875rem)] leading-tight">
                    {block.title}
                  </h3>
                  <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink/65">
                    {block.body}
                  </p>
                </div>
                <span className="mt-7 inline-flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.16em] text-cherry uppercase">
                  {block.linkLabel}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </span>
                {block.feature ? (
                  <CreativeOrnament
                    name="flower"
                    className="absolute right-6 bottom-6 hidden h-10 w-10 text-cherry/25 sm:block"
                    float
                    rotate={-14}
                  />
                ) : null}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
