import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { graphicDesignProjects } from '../data/graphicDesignProjects'
import { allInKulinerAll } from '../data/producerProjects'
import { Seo } from '../components/shared/Seo'
import { EditorialHero } from '../components/shared/EditorialHero'
import { Reveal } from '../components/motion/Reveal'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { ContactCTA } from '../components/shared/ContactCTA'
import { asset } from '../lib/asset'

/**
 * The index for the two additional professional experiences. They sit
 * behind their own route rather than on the homepage so the two main
 * portfolio pillars stay unambiguous.
 */
export default function AdditionalExperience() {
  const cards = [
    {
      ...profile.additionalExperience[0],
      role: 'Graphic Designer',
      org: 'ATAMA',
      tally: `${graphicDesignProjects.length} client collections`,
      cover: graphicDesignProjects[0]?.artworks[0]?.src,
      coverAlt: graphicDesignProjects[0]?.artworks[0]?.alt ?? '',
    },
    {
      ...profile.additionalExperience[1],
      role: 'Content Producer & Talent',
      org: 'All In Media',
      tally: `${allInKulinerAll.length} selected reels`,
      cover: allInKulinerAll[0]?.posterSrc,
      coverAlt: `${allInKulinerAll[0]?.title} — Instagram reel cover`,
    },
  ]

  return (
    <>
      <Seo
        title="Additional Experience — Nadiya Darma Rinanda"
        description="Graphic Designer at ATAMA and Content Producer & Talent at All In Media — professional experience alongside Nadiya's content creation and creative direction work."
        path="/additional-experience"
      />

      <EditorialHero
        eyebrow="Additional experience"
        headline={['Two more', 'ways she has', 'worked.']}
        lede="Alongside content creation and creative direction, Nadiya has worked as a graphic designer and as a content producer and on-camera talent."
        surface="paper"
        meta={[
          { label: 'Design', value: 'ATAMA' },
          { label: 'Production', value: 'All In Media' },
          { label: 'Base', value: profile.shortLocation },
        ]}
      />

      <section aria-labelledby="experiences" className="py-section">
        <div className="shell">
          <h2 id="experiences" className="sr-only">
            Experiences
          </h2>

          <ul className="grid gap-px overflow-hidden bg-ink/12 lg:grid-cols-2">
            {cards.map((card, i) => (
              <Reveal key={card.id} delay={i * 0.08} as="li" className="bg-paper">
                <Link
                  to={card.to}
                  className="group relative flex h-full flex-col overflow-hidden transition-colors duration-500 hover:bg-softpink"
                >
                  {card.cover ? (
                    <span className="relative block aspect-[16/10] overflow-hidden bg-ink/5">
                      <img
                        src={asset(card.cover)}
                        alt={card.coverAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                      />
                    </span>
                  ) : null}

                  <span className="flex flex-1 flex-col justify-between p-8 sm:p-10">
                    <span className="block">
                      <span className="eyebrow block text-cherry">
                        0{i + 1} — {card.role}
                      </span>
                      <span className="mt-5 block font-display text-[clamp(1.5rem,3.4vw,2.25rem)] leading-[1.02] font-extrabold tracking-[-0.045em]">
                        {card.org}
                      </span>
                      <span className="mt-3 block max-w-[38ch] text-ink/70">{card.blurb}</span>
                    </span>

                    <span className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-[0.6875rem] font-bold tracking-[0.16em] text-ink/45 uppercase">
                        {card.tally}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.16em] text-cherry uppercase">
                        View work
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1.5"
                        >
                          →
                        </span>
                      </span>
                    </span>
                  </span>

                  <CreativeOrnament
                    name="sparkle"
                    className="absolute top-6 right-6 h-6 w-6 text-bubblegum opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA
        line="Need either of these?"
        cta="Start a conversation"
        tone="pink"
        track="producer"
      />
    </>
  )
}
