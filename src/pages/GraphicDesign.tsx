import { useState } from 'react'
import {
  feedDisclaimer,
  graphicDesignClosing,
  graphicDesignHeadline,
  graphicDesignIntro,
  graphicDesignProjects,
  graphicDesignTitle,
  type DesignProject,
} from '../data/graphicDesignProjects'
import { Seo } from '../components/shared/Seo'
import { EditorialHero } from '../components/shared/EditorialHero'
import { Reveal } from '../components/motion/Reveal'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { Lightbox, type LightboxImage } from '../components/shared/Lightbox'
import { ContactCTA } from '../components/shared/ContactCTA'
import { asset } from '../lib/asset'

/**
 * Visual-first, minimal text: the artwork is the argument.
 *
 * Every piece sits on a neutral field and is never recoloured, so each
 * client's own palette reaches the visitor intact.
 */
export default function GraphicDesign() {
  return (
    <>
      <Seo
        title="Graphic Designer at ATAMA — Nadiya Darma Rinanda"
        description="Social media graphic design, visual communication and campaign assets designed for ATAMA clients across agriculture, construction and F&B."
        path="/additional-experience/graphic-design"
      />

      <EditorialHero
        eyebrow={graphicDesignTitle}
        headline={['Turning ideas', 'into visual', 'experiences.']}
        lede={graphicDesignIntro[0]}
        surface="paper"
        meta={[
          { label: 'Clients', value: String(graphicDesignProjects.length) },
          { label: 'Discipline', value: 'Social Media Design' },
          { label: 'Studio', value: 'ATAMA' },
        ]}
      />

      <div className="sr-only">
        <h2>{graphicDesignHeadline}</h2>
      </div>

      {graphicDesignProjects.map((project, i) => (
        <ClientSet key={project.id} project={project} index={i} />
      ))}

      <section className="pb-section">
        <div className="shell">
          <p className="relative inline-block font-editorial text-[clamp(2rem,6vw,4rem)] leading-none text-cherry italic">
            {graphicDesignClosing}
            <CreativeOrnament
              name="underline"
              className="absolute top-full right-0 left-0 mt-2 hidden h-5 w-full text-bubblegum sm:block"
            />
          </p>
        </div>
      </section>

      <ContactCTA
        line="Need design that carries the message?"
        cta="Discuss a design project"
        tone="ink"
        track="design"
      />
    </>
  )
}

function ClientSet({ project, index }: { project: DesignProject; index: number }) {
  const images: LightboxImage[] = [
    ...project.artworks.map((a) => ({
      src: a.src,
      alt: a.alt,
      title: a.title,
      caption: a.caption,
    })),
    ...(project.feed
      ? [
          {
            src: project.feed.src,
            alt: project.feed.alt,
            title: `${project.client}, feed context`,
            caption: feedDisclaimer,
          },
        ]
      : []),
  ]
  const [open, setOpen] = useState<number | null>(null)
  const alt = index % 2 === 1

  return (
    <section
      aria-labelledby={`design-${project.id}`}
      className={`py-section ${alt ? 'paper-grain bg-softpink' : ''}`}
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow text-cherry">
              Project {String(index + 1).padStart(2, '0')}
            </p>
            <h2
              id={`design-${project.id}`}
              className="mt-4 font-display text-[clamp(1.75rem,4vw,3rem)] leading-[0.98] font-extrabold tracking-[-0.045em]"
            >
              {project.client}
            </h2>
            <p className="mt-3 text-[0.6875rem] font-bold tracking-[0.18em] text-ink/65 uppercase">
              {project.industry}
            </p>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-[52ch] leading-relaxed text-ink/70">{project.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="text-xs text-ink/65">{project.palette}</p>
              <a
                href={project.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 border-b-2 border-cherry pb-0.5 text-[0.75rem] font-bold tracking-[0.14em] text-cherry uppercase transition-colors hover:border-ink hover:text-ink"
              >
                {project.instagramHandle} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Artwork — neutral frames, original proportions, no recolouring */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {project.artworks.map((art, i) => (
            <Reveal key={art.id} delay={i * 0.07} as="li">
              <figure className="h-full">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden bg-[#151314]"
                >
                  <img
                    src={asset(art.src)}
                    alt={art.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15"
                  />
                  <span className="absolute right-3 bottom-3 bg-paper/92 px-2.5 py-1 text-[0.625rem] font-bold tracking-[0.14em] text-ink uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View full size
                  </span>
                </button>
                <figcaption className="mt-3">
                  <span className="block font-display text-sm font-bold tracking-[-0.01em] text-ink">
                    {art.title}
                  </span>
                  {art.caption ? (
                    <span className="mt-0.5 block text-xs text-ink/65">{art.caption}</span>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        {/* Feed context */}
        {project.feed ? (
          <Reveal delay={0.1}>
            <div className="mt-12 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-10">
              <button
                type="button"
                onClick={() => setOpen(project.artworks.length)}
                className="group relative block overflow-hidden border border-ink/15 bg-paper"
              >
                <img
                  src={asset(project.feed.src)}
                  alt={project.feed.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] sm:h-64"
                />
                <span className="absolute right-2 bottom-2 bg-ink/80 px-2 py-1 text-[0.625rem] font-bold tracking-[0.14em] text-white uppercase">
                  Open
                </span>
              </button>
              <div className="self-center">
                <p className="eyebrow text-cherry">Feed context</p>
                <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-ink/70">
                  {feedDisclaimer}
                </p>
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  )
}
