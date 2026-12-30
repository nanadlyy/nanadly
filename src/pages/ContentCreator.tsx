import {
  contentPillars,
  coverageTitle,
  creatorProjects,
  featuredCreatorWork,
  highPerformingNote,
  moreHighPerformingWork,
} from '../data/creatorProjects'
import { creatorServices, creatorServicesCta, creatorServicesNote } from '../data/services'
import { profile } from '../data/profile'
import { Seo } from '../components/shared/Seo'
import { EditorialHero } from '../components/shared/EditorialHero'
import { ActionLink, IndexRow, Marquee, SectionHeading } from '../components/shared/Primitives'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { Reveal } from '../components/motion/Reveal'
import { ProjectGallery } from '../components/portfolio/ProjectGallery'
import { VideoCard } from '../components/video/VideoCard'
import { CoverageMap } from '../components/portfolio/CoverageMap'
import { StatisticsSection } from '../components/shared/StatisticsSection'
import { ContactCTA } from '../components/shared/ContactCTA'

export default function ContentCreator() {
  return (
    <>
      <Seo
        title="Content Creator — Nanadly | Lifestyle & Places To Go"
        description="Nanadly's content creator portfolio: places to go, cafe and restaurant discovery, lifestyle, beauty and brand collaborations. Watch the videos directly on this site."
        path="/content-creator"
      />

      <EditorialHero
        eyebrow={profile.roles.creator}
        headline={['Finding the', 'places worth', 'going to.']}
        lede="Short-form video that helps people discover somewhere new — and gives brands a reason to be part of that discovery."
        surface="softpink"
        meta={[
          { label: 'Handle', value: profile.links.tiktok.handle },
          { label: 'Base', value: profile.shortLocation },
          { label: 'Primary niche', value: 'Places To Go & Lifestyle' },
        ]}
      />

      <Marquee
        items={['Places To Go', 'Cafe & Restaurant', 'Lifestyle', 'Beauty', 'Events', 'UGC']}
        tone="pink"
      />

      <Pillars />
      <Featured />
      <MoreHighPerforming />
      <Gallery />
      <StatisticsSection />
      <Coverage />
      <Services />
      <ContactCTA
        line="Let’s work together."
        cta="Request the media kit"
        tone="cherry"
        track="creator"
      />
    </>
  )
}

function Pillars() {
  return (
    <section aria-labelledby="pillars" className="py-section">
      <div className="shell">
        <SectionHeading eyebrow="Content categories" title="What she" accent="covers." ornament />
        <h2 id="pillars" className="sr-only">
          Content categories
        </h2>

        <div className="mt-12">
          {contentPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.05}>
              <IndexRow
                index={i + 1}
                title={pillar.title}
                note={pillar.note}
                highlight={pillar.primary}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Selected Works — the three highest supplied view counts, picked
 *  from the data rather than hand-listed, so the page stays correct
 *  when the database changes.
 * ---------------------------------------------------------------- */

function Featured() {
  return (
    <section aria-labelledby="featured" className="pb-section">
      <div className="shell">
        <SectionHeading eyebrow="Selected works" title="The three that" accent="travelled furthest." as="h2" />
        <h2 id="featured" className="sr-only">
          Featured videos
        </h2>

        <ul className="mt-12 grid gap-5 sm:grid-cols-3 sm:gap-6">
          {featuredCreatorWork.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} as="li">
              <div className={i === 1 ? 'sm:-mt-8' : ''}>
                <VideoCard project={project} index={i} size="feature" eager />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  The next tier down, at a smaller size
 * ---------------------------------------------------------------- */

function MoreHighPerforming() {
  if (moreHighPerformingWork.length === 0) return null
  return (
    <section aria-labelledby="more-high" className="pb-section">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t-2 border-ink pt-6">
          <h2
            id="more-high"
            className="font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-extrabold tracking-[-0.035em]"
          >
            More high-performing content
          </h2>
          <p className="font-editorial text-base text-cherry italic">{highPerformingNote}</p>
        </div>

        <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
          {moreHighPerformingWork.map((project, i) => (
            <li key={project.id}>
              <VideoCard project={project} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section aria-labelledby="gallery" className="paper-grain relative bg-softpink py-section">
      <CreativeOrnament
        name="sparkle"
        className="absolute top-12 right-[6%] hidden h-10 w-10 text-cherry/50 sm:block"
        float
      />
      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Complete video portfolio" title="Press play," accent="stay here." />
          <h2 id="gallery" className="sr-only">
            Video portfolio
          </h2>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-sm leading-relaxed text-ink/60">
              Every card opens a player on this page, and the original post is always one click
              away. Search by name, filter by niche, or sort by views.
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          <ProjectGallery projects={creatorProjects} />
        </div>
      </div>
    </section>
  )
}

function Coverage() {
  return (
    <section aria-labelledby="coverage" className="py-section">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Nanadly’s travel journal" title={coverageTitle} as="h2" />
          <h2 id="coverage" className="sr-only">
            Coverage
          </h2>
          <Reveal delay={0.1}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink/60">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="inline-block h-3 w-2.5 bg-cherry [clip-path:polygon(50%_100%,0_35%,50%_0,100%_35%)]" />
                Home base
              </li>
              <li className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full border-2 border-cherry bg-paper"
                />
                Within regular reach
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="inline-block h-px w-6 border-t border-dashed border-cherry" />
                Elsewhere by arrangement
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-10">
          <CoverageMap />
        </Reveal>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section aria-labelledby="creator-services" className="paper-grain relative bg-ink text-paper py-section">
      <CreativeOrnament
        name="asterisk"
        className="absolute top-16 right-[7%] hidden h-16 w-16 text-bubblegum sm:block"
        float
        rotate={-18}
      />
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow text-bubblegum">Collaboration</p>
          <h2 id="creator-services" className="mt-4 max-w-[20ch] text-h2">
            Ways to
            <span className="font-editorial font-medium text-bubblegum italic"> work </span>
            together.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-x-12 gap-y-px sm:grid-cols-2">
          {creatorServices.map((service, i) => (
            <Reveal key={service} delay={(i % 5) * 0.05}>
              <div className="flex items-baseline gap-5 border-t border-paper/20 py-5">
                <span className="font-display text-xs font-bold text-bubblegum tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[clamp(1.125rem,2vw,1.5rem)] leading-tight font-bold tracking-tight">
                  {service}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-start gap-8 border-t border-paper/20 pt-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[52ch] text-paper/70">{creatorServicesNote}</p>
            <div className="shrink-0">
              <p className="font-editorial text-[clamp(1.5rem,3vw,2.25rem)] italic text-bubblegum">
                {creatorServicesCta}
              </p>
              <ActionLink to="/contact" variant="solid" className="mt-5">
                Collaborate with Nanadly
              </ActionLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
