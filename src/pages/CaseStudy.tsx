import { Link, useParams } from 'react-router-dom'
import {
  getCaseStudy,
  nextCaseStudy,
  resultsDisclaimer,
  type CaseStudy as CaseStudyType,
} from '../data/creativeDirectorProjects'
import { Seo } from '../components/shared/Seo'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { ActionLink } from '../components/shared/Primitives'
import { MaskReveal, Reveal, StaggerWords } from '../components/motion/Reveal'
import { VideoCard } from '../components/video/VideoCard'
import { ContactCTA } from '../components/shared/ContactCTA'

/**
 * Reusable case study page. Every narrative and media section is rendered
 * only when real content exists in `creativeDirectorProjects.ts`, so an
 * unfinished case study shows its verified results and nothing else —
 * no empty headings, no filler.
 */
export default function CaseStudy() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)

  if (!study) return <NotFoundStudy />

  const next = nextCaseStudy(study.slug)

  return (
    <>
      <Seo
        title={`${study.brand} — Creative direction case study | Nadiya Darma Rinanda`}
        description={
          study.overview ??
          `${study.brand}: ${study.discipline}. ${study.results.map((r) => `${r.value} ${r.label}`).join(', ')}.`
        }
        path={`/creative-director/${study.slug}`}
      />

      {/* Header */}
      <section className="paper-grain relative overflow-hidden bg-paper">
        <CreativeOrnament
          name="blob"
          className="absolute -top-20 right-[-8%] h-80 w-80 text-softpink"
          rotate={-14}
        />
        <div className="shell relative pt-[clamp(7rem,14vw,10rem)] pb-[clamp(2.5rem,5vw,4rem)]">
          <Reveal y={10}>
            <Link
              to="/creative-director"
              className="eyebrow inline-flex items-center gap-2 text-cherry transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span> Back to creative direction
            </Link>
          </Reveal>

          <h1 className="mt-7 text-[length:var(--text-h1)] text-cherry">
            <StaggerWords text={study.brand} delay={0.1} />
          </h1>
          <Reveal delay={0.2}>
            <p className="mt-4 font-editorial text-xl italic text-ink/70">{study.discipline}</p>
          </Reveal>
        </div>
      </section>

      {/* Verified results — the lead, in oversized figures */}
      <section aria-labelledby="results" className="paper-grain bg-cherry text-paper">
        <div className="shell py-[clamp(3rem,7vw,5.5rem)]">
          <Reveal>
            <p className="eyebrow text-paper/70">Results &amp; impact</p>
            <h2 id="results" className="sr-only">
              Results
            </h2>
          </Reveal>
          <dl className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {study.results.map((result, i) => (
              <Reveal key={`${result.value}-${result.label}`} delay={i * 0.08}>
                <div className="border-t-2 border-paper/60 pt-5">
                  <dd className="font-display text-[clamp(2.75rem,8vw,6rem)] leading-none font-extrabold tracking-[-0.06em] tabular-nums">
                    {result.value}
                  </dd>
                  <dt className="mt-4 text-sm font-bold tracking-[0.16em] uppercase">
                    {result.label}
                  </dt>
                  {result.note ? (
                    <p className="mt-1.5 text-xs text-paper/65">{result.note}</p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.15}>
            <p className="mt-12 max-w-[60ch] text-xs leading-relaxed text-paper/65">
              {resultsDisclaimer}
            </p>
          </Reveal>
        </div>
      </section>

      <Narrative study={study} />
      <Media study={study} />

      {/* Next project */}
      <section className="border-t border-ink/12">
        <Link
          to={`/creative-director/${next.slug}`}
          className="group block bg-paper transition-colors duration-500 hover:bg-softpink"
        >
          <div className="shell flex flex-col gap-3 py-[clamp(2.5rem,6vw,4.5rem)] sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-cherry">Next project</p>
              <p className="mt-3 font-display text-[clamp(2rem,5.5vw,4rem)] leading-[0.95] font-extrabold tracking-[-0.055em] transition-colors duration-500 group-hover:text-cherry">
                {next.brand}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="text-3xl text-ink/30 transition-all duration-500 group-hover:translate-x-2 group-hover:text-cherry"
            >
              →
            </span>
          </div>
        </Link>
      </section>

      <ContactCTA
        line="Want results like these?"
        cta="Discuss a project"
        tone="ink"
        track="director"
      />
    </>
  )
}

/* ---------------------------------------------------------------- *
 *  Narrative — each block hidden until real content exists
 * ---------------------------------------------------------------- */

function Narrative({ study }: { study: CaseStudyType }) {
  const blocks: { label: string; body?: string; list?: string[] }[] = [
    { label: 'Project overview', body: study.overview },
    { label: 'Challenge', body: study.challenge },
    { label: 'Campaign objective', body: study.objective },
    { label: 'Creative approach', body: study.creativeApproach },
    { label: 'Strategy & execution', list: study.strategy },
    { label: 'Visual direction', body: study.visualDirection },
    { label: 'Project deliverables', list: study.deliverables },
    { label: 'Impact', body: study.impact },
  ].filter((b) => Boolean(b.body) || (b.list && b.list.length > 0))

  /* Nothing verified to show yet: the section is hidden entirely rather
     than shown as an empty or 'coming soon' panel. */
  if (blocks.length === 0) return null

  return (
    <section className="py-section">
      <div className="shell grid gap-12 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-cherry">The work</p>
        </div>
        <div>
          {blocks.map((block, i) => (
            <Reveal key={block.label} delay={i * 0.05}>
              <div className="border-t border-ink/12 py-8 first:border-t-0 first:pt-0">
                <h2 className="text-[clamp(1.25rem,2.4vw,1.75rem)]">{block.label}</h2>
                {block.body ? (
                  <p className="mt-4 max-w-[60ch] leading-relaxed text-ink/70">{block.body}</p>
                ) : null}
                {block.list ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {block.list.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-ink/70">
                        <span aria-hidden="true" className="text-cherry">
                          ✳
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Media — images, moodboards and in-site video
 * ---------------------------------------------------------------- */

function Media({ study }: { study: CaseStudyType }) {
  const hasImages = (study.images?.length ?? 0) > 0
  const hasMood = (study.moodboard?.length ?? 0) > 0
  const hasVideo = (study.videos?.length ?? 0) > 0

  if (!hasImages && !hasMood && !hasVideo) return null

  return (
    <section className="paper-grain bg-softpink pb-section pt-[clamp(3rem,6vw,5rem)]">
      <div className="shell">
        {hasImages ? (
          <>
            <p className="eyebrow text-cherry">Campaign visuals</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {study.images!.map((img, i) => (
                <MaskReveal key={img.src} delay={i * 0.06}>
                  <figure>
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-cover"
                    />
                    {img.caption ? (
                      <figcaption className="mt-2 text-xs text-ink/55">{img.caption}</figcaption>
                    ) : null}
                  </figure>
                </MaskReveal>
              ))}
            </div>
          </>
        ) : null}

        {hasMood ? (
          <>
            <p className="eyebrow mt-16 text-cherry">Moodboard</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {study.moodboard!.map((img, i) => (
                <MaskReveal key={img.src} delay={i * 0.05}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover"
                  />
                </MaskReveal>
              ))}
            </div>
          </>
        ) : null}

        {hasVideo ? (
          <>
            <p className="eyebrow mt-16 text-cherry">Campaign video</p>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {study.videos!.map((project, i) => (
                <VideoCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}

function NotFoundStudy() {
  return (
    <section className="shell grid min-h-[70svh] place-items-center py-section text-center">
      <div>
        <Seo
          title="Case study not found — Nadiya Darma Rinanda"
          description="This case study could not be found."
        />
        <CreativeOrnament name="asterisk" className="mx-auto h-12 w-12 text-cherry" rotate={-12} />
        <h1 className="mt-6 text-h2">That case study isn’t here.</h1>
        <p className="mt-4 text-ink/60">It may have been renamed or not published yet.</p>
        <ActionLink to="/creative-director" variant="solid" className="mt-8">
          Back to the portfolio
        </ActionLink>
      </div>
    </section>
  )
}
