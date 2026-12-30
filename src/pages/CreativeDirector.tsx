import {
  caseStudies,
  directorIntro,
  directorPositioning,
  resultsDisclaimer,
} from '../data/creativeDirectorProjects'
import {
  expertiseGroups,
  creativeProcess,
  directorServices,
  directorServicesCta,
  directorServicesNote,
  professionalHighlights,
} from '../data/services'
import { Link } from 'react-router-dom'
import { Seo } from '../components/shared/Seo'
import { ActionLink, Marquee, SectionHeading } from '../components/shared/Primitives'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { Reveal, StaggerWords } from '../components/motion/Reveal'
import { CaseStudyCard } from '../components/portfolio/CaseStudyCard'
import { BrandCard } from '../components/portfolio/BrandCard'
import { PerformanceChart } from '../components/data/PerformanceChart'
import { Lightbox, type LightboxImage } from '../components/shared/Lightbox'
import {
  andManyMore,
  directorClients,
  directorClientsNote,
} from '../data/clientProfiles'
import {
  clientPerformance,
  performanceDisclaimer,
  performanceIntro,
  performanceTitle,
} from '../data/clientPerformance'
import { useState } from 'react'
import { ContactCTA } from '../components/shared/ContactCTA'

export default function CreativeDirector() {
  return (
    <>
      <Seo
        title="Creative Director — Nadiya Darma Rinanda"
        description="Creative direction, social media strategy, brand storytelling and campaign development. Selected client results including 15.8x ROAS, 9M+ views in three months and +1,810.3% Instagram view growth."
        path="/creative-director"
      />

      <Hero />
      <Marquee items={directorPositioning} tone="cherry" separator="/" />
      <Expertise />
      <Highlights />
      <Process />
      <SelectedClients />
      <Performance />
      <Work />
      <Services />
      <ContactCTA
        line="Let’s build something meaningful."
        cta="Discuss a project"
        tone="ink"
        track="director"
      />
      <CrossLinks />
    </>
  )
}

function Hero() {
  return (
    <section className="paper-grain relative overflow-hidden bg-paper">
      <CreativeOrnament
        name="cutout"
        className="absolute -top-16 right-[-6%] h-72 w-72 text-softpink"
        rotate={-8}
      />
      <div className="shell relative pt-[clamp(7.5rem,15vw,11rem)] pb-[clamp(3rem,7vw,5rem)]">
        <Reveal y={12}>
          <p className="eyebrow text-cherry">Creative Director</p>
        </Reveal>

        <h1 className="mt-7 max-w-[16ch] text-[length:var(--text-h1)] text-cherry">
          <StaggerWords text="Beyond content." delay={0.1} />{' '}
          <span className="font-editorial font-medium text-ink italic">
            <StaggerWords text="Behind the strategy." delay={0.26} />
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            {directorIntro.map((para, i) => (
              <Reveal key={i} delay={0.2 + i * 0.1}>
                <p className="mt-5 max-w-[54ch] text-lede leading-relaxed text-ink/70">{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <ul className="border-t-2 border-cherry">
              {directorPositioning.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between border-b border-ink/12 py-3.5"
                >
                  <span className="font-display text-base font-bold tracking-tight">{item}</span>
                  <span aria-hidden="true" className="text-cherry">
                    ✳
                  </span>
                </li>
              ))}
            </ul>
            <ActionLink to="/contact" variant="solid" className="mt-8">
              Discuss a Creative Direction Project
            </ActionLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Expertise() {
  return (
    <section aria-labelledby="expertise" className="py-section">
      <div className="shell">
        <SectionHeading eyebrow="Core expertise" title="The thinking," accent="then the work." />
        <h2 id="expertise" className="sr-only">
          Core expertise
        </h2>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {expertiseGroups.map((group, g) => (
            <Reveal key={group.id} delay={g * 0.08}>
              <div className="relative">
                <div className="border-t-2 border-cherry pt-4">
                  <span className="font-body text-[0.625rem] font-bold tracking-[0.2em] text-cherry/70 tabular-nums">
                    0{g + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-extrabold tracking-[-0.03em]">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-3 font-editorial text-base italic text-ink/55">{group.caption}</p>

                <ul className="mt-6">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-ink/12 py-3.5 font-body text-[1.0625rem] leading-snug font-medium text-ink/90 transition-colors duration-300 first:border-t-0 first:pt-0 hover:text-cherry md:text-[1.1875rem]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                {g === 1 ? (
                  <CreativeOrnament
                    name="sparkle"
                    className="absolute -top-7 right-0 hidden h-6 w-6 text-bubblegum md:block"
                    rotate={14}
                  />
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <section aria-labelledby="pro-highlights" className="paper-grain relative bg-cherry text-paper">
      <CreativeOrnament
        name="sparkle"
        className="absolute top-12 left-[6%] hidden h-12 w-12 text-bubblegum sm:block"
        float
      />
      <div className="shell relative py-[clamp(3.5rem,8vw,6rem)]">
        <Reveal>
          <p className="eyebrow text-paper/70">Professional highlights</p>
        </Reveal>
        <ul className="mt-9 grid gap-px bg-paper/25 sm:grid-cols-2 lg:grid-cols-3">
          {professionalHighlights.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 0.06} className="bg-cherry p-7">
              <span className="font-display text-xs font-bold text-bubblegum tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mt-4 font-display text-[clamp(1.125rem,2vw,1.5rem)] leading-tight font-bold tracking-tight">
                {item}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section aria-labelledby="process" className="py-section">
      <div className="shell">
        <SectionHeading eyebrow="Creative process" title="Six moves," accent="in order." />
        <h2 id="process" className="sr-only">
          Creative process
        </h2>

        <ol className="mt-12 grid gap-px bg-ink/12 sm:grid-cols-2 lg:grid-cols-3">
          {creativeProcess.map((step, i) => (
            <Reveal as="li" key={step.step} delay={i * 0.06} className="relative bg-paper p-7 sm:p-9">
              <span className="font-display text-xs font-bold text-cherry tabular-nums">
                Step {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-[clamp(1.5rem,2.8vw,2.125rem)] leading-tight">
                {step.step}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{step.caption}</p>
              {i < creativeProcess.length - 1 ? (
                <CreativeOrnament
                  name="arrow"
                  className="absolute right-5 bottom-5 h-7 w-12 text-bubblegum"
                  rotate={-4}
                />
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Selected Clients & Brands
 *
 *  An editorial profile directory. Only supplied facts appear: name,
 *  username, industry and, where the owner supplied a screenshot, a
 *  preview of that brand's own feed. No follower or post counts are
 *  shown anywhere, because none were supplied.
 * ---------------------------------------------------------------- */

function SelectedClients() {
  const previews: LightboxImage[] = directorClients
    .filter((c) => c.feedImage)
    .map((c) => ({
      src: c.feedImage!.src,
      alt: c.feedImage!.alt,
      title: c.name,
      caption: `${c.handle} — feed shown as context, not as a claim of sole account management.`,
    }))
  const [index, setIndex] = useState<number | null>(null)

  return (
    <section aria-labelledby="director-clients" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected clients & brands"
          title="Social media,"
          accent="directed with purpose."
        />
        <h2 id="director-clients" className="sr-only">
          Selected clients and brands
        </h2>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[56ch] text-lede leading-relaxed text-ink/65">
            {directorClientsNote}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {directorClients.map((client, i) => (
            <Reveal key={client.id} delay={(i % 4) * 0.06} as="li" className="h-full">
              <BrandCard
                profile={client}
                onPreview={(p) => setIndex(previews.findIndex((x) => x.title === p.name))}
              />
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-10 font-editorial text-[clamp(1.5rem,3vw,2.25rem)] text-cherry italic">
            {andManyMore}
          </p>
        </Reveal>
      </div>

      <Lightbox images={previews} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Key Clients & Performance
 * ---------------------------------------------------------------- */

function Performance() {
  return (
    <section aria-labelledby="director-performance" className="paper-grain bg-softpink py-section">
      <div className="shell">
        <SectionHeading eyebrow={performanceTitle} title="What the work" accent="actually did." />
        <h2 id="director-performance" className="sr-only">
          {performanceTitle}
        </h2>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[52ch] text-lede leading-relaxed text-ink/65">
            {performanceIntro}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {clientPerformance.map((client, i) => (
            <Reveal key={client.id} delay={(i % 3) * 0.07} as="li" className="h-full">
              <PerformanceChart client={client} />
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-[68ch] text-xs leading-relaxed text-ink/50">
            {performanceDisclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Where the other bodies of work sit, without blurring the roles
 * ---------------------------------------------------------------- */

function CrossLinks() {
  const links = [
    {
      to: '/content-creator',
      role: 'As Content Creator',
      title: 'Her own TikTok portfolio',
      note: 'Content she concepts, shoots and presents under her own name.',
    },
    {
      to: '/additional-experience/content-producer',
      role: 'As Content Producer & Talent',
      title: 'All In Media production work',
      note: 'Content produced with a team and published on client channels.',
    },
    {
      to: '/additional-experience/graphic-design',
      role: 'As Graphic Designer',
      title: 'ATAMA client artwork',
      note: 'Social media design delivered for agency clients.',
    },
  ]

  return (
    <section aria-labelledby="cross-links" className="py-section">
      <div className="shell">
        <h2
          id="cross-links"
          className="border-t-2 border-ink pt-6 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-extrabold tracking-[-0.035em]"
        >
          The same person, in different roles
        </h2>
        <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-ink/60">
          Each body of work carries a different responsibility. They are kept apart on purpose.
        </p>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {links.map((link, i) => (
            <Reveal key={link.to} delay={i * 0.07} as="li">
              <Link
                to={link.to}
                className="group flex h-full flex-col justify-between border border-ink/18 p-6 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-ink"
              >
                <div>
                  <p className="text-[0.625rem] font-bold tracking-[0.18em] text-cherry uppercase">
                    {link.role}
                  </p>
                  <p className="mt-3 font-display text-lg leading-tight font-bold tracking-[-0.02em]">
                    {link.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{link.note}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.16em] text-cherry uppercase">
                  View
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

function Work() {
  return (
    <section aria-labelledby="director-work" className="paper-grain bg-softpink py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected professional achievements"
          title="Outcomes, not"
          accent="adjectives."
        />
        <h2 id="director-work" className="sr-only">
          Selected work
        </h2>

        <div className="mt-12">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 0.06}>
              <CaseStudyCard study={study} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-[62ch] text-xs leading-relaxed text-ink/50">
            {resultsDisclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section aria-labelledby="director-services" className="py-section">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Services" title="From idea" accent="to execution." />
          <h2 id="director-services" className="sr-only">
            Services
          </h2>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-[44ch] leading-relaxed text-ink/65">{directorServicesNote}</p>
            <p className="mt-8 font-editorial text-[clamp(1.5rem,3vw,2.25rem)] leading-tight italic text-cherry">
              {directorServicesCta}
            </p>
            <ActionLink to="/contact" variant="solid" className="mt-6">
              Start a project
            </ActionLink>
          </Reveal>
        </div>

        <div>
          {directorServices.map((service, i) => (
            <Reveal key={service} delay={i * 0.04}>
              <div className="group flex items-baseline justify-between gap-6 border-t border-ink/12 py-5 transition-colors duration-300 hover:border-cherry">
                <h3 className="text-[clamp(1.25rem,2.4vw,1.875rem)] leading-tight transition-colors duration-300 group-hover:text-cherry">
                  {service}
                </h3>
                <span className="font-display text-xs font-bold text-cherry tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
