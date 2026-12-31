import {
  allInKulinerAdditional,
  allInKulinerReels,
  producerDisclaimer,
  producerHeadline,
  producerIntro,
  producerResponsibilities,
  producerTitle,
  reelToProject,
} from '../data/producerProjects'
import {
  allInBrandGroups,
  allInBrandsNote,
  mediaPlatforms,
  mediaPlatformsNote,
} from '../data/mediaPlatforms'
import { andManyMore } from '../data/clientProfiles'
import { profile } from '../data/profile'
import { Seo } from '../components/shared/Seo'
import { EditorialHero } from '../components/shared/EditorialHero'
import { SectionHeading } from '../components/shared/Primitives'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'
import { Reveal } from '../components/motion/Reveal'
import { VideoCard } from '../components/video/VideoCard'
import { BrandCard } from '../components/portfolio/BrandCard'
import { Lightbox, type LightboxImage } from '../components/shared/Lightbox'
import { useState } from 'react'
import type { ClientProfile } from '../data/clientProfiles'

/** Turns any brand list into a lightbox gallery of its supplied previews. */
function usePreviews(profiles: ClientProfile[]) {
  const images: LightboxImage[] = profiles
    .filter((p) => p.feedImage)
    .map((p) => ({
      src: p.feedImage!.src,
      alt: p.feedImage!.alt,
      title: p.name,
      caption: `${p.handle} on Instagram`,
    }))
  const [index, setIndex] = useState<number | null>(null)
  const open = (p: ClientProfile) => setIndex(images.findIndex((i) => i.title === p.name))
  return { images, index, setIndex, open }
}
import { ContactCTA } from '../components/shared/ContactCTA'

export default function ContentProducer() {
  return (
    <>
      <Seo
        title="Content Producer & Talent at All In Media — Nadiya Darma Rinanda"
        description="Content production, creative coordination and on-camera presenting for @allinkuliner.id and the All In network in Malang."
        path="/additional-experience/content-producer"
      />

      <EditorialHero
        eyebrow={producerTitle}
        headline={['Behind the', 'scenes. In front', 'of the camera.']}
        lede={producerIntro[0]}
        surface="softpink"
        meta={[
          { label: 'Channel', value: '@allinkuliner.id' },
          { label: 'Roles', value: 'Producer & Talent' },
          { label: 'City', value: 'Malang' },
        ]}
      />

      <Responsibilities />
      <SelectedContent />
      <Platforms />
      <Brands />
      <ContactCTA
        line="Need a producer who can present?"
        cta="Discuss a production"
        tone="cherry"
        track="producer"
      />
    </>
  )
}

/* ---------------------------------------------------------------- *
 *  What each role actually involved
 * ---------------------------------------------------------------- */

function Responsibilities() {
  return (
    <section aria-labelledby="producer-roles" className="py-section">
      <div className="shell">
        <SectionHeading eyebrow="The work" title="Two roles," accent="one production." as="h2" />
        <h2 id="producer-roles" className="sr-only">
          {producerHeadline}
        </h2>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[58ch] text-lede leading-relaxed text-ink/70">
            {producerIntro[1]}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {producerResponsibilities.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.08}>
              <div className="border-t-2 border-cherry pt-5">
                <p className="font-display text-xs font-bold text-cherry tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] leading-tight font-extrabold tracking-[-0.035em]">
                  {group.title}
                </h3>
                <p className="mt-2 font-editorial text-base text-ink/70 italic">{group.caption}</p>
                <ul className="mt-5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-ink/12 py-2.5 text-[0.9375rem] leading-snug text-ink/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-12 max-w-[64ch] text-xs leading-relaxed text-ink/65">
            {producerDisclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  All In Kuliner selected reels
 *
 *  Kept entirely separate from Nanadly's own TikTok portfolio: this is
 *  work published on a client channel, produced with a team.
 * ---------------------------------------------------------------- */

function SelectedContent() {
  return (
    <section
      aria-labelledby="producer-content"
      className="paper-grain relative bg-softpink py-section"
    >
      <CreativeOrnament
        name="sparkle"
        className="absolute top-12 right-[6%] hidden h-10 w-10 text-cherry/50 sm:block"
        float
      />
      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="All In Kuliner, selected content"
            title="Produced for"
            accent="@allinkuliner.id."
          />
          <h2 id="producer-content" className="sr-only">
            Selected All In Kuliner content
          </h2>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-sm leading-relaxed text-ink/70">
              Each cover plays through Instagram’s own player, right here. The view counts are
              the real ones.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {allInKulinerReels.map((reel, i) => (
            <li key={reel.id}>
              <VideoCard project={reelToProject(reel)} index={i} eager={i < 4} />
            </li>
          ))}
        </ul>

        <div className="mt-14 border-t-2 border-ink pt-6">
          <h3 className="font-display text-[clamp(1.125rem,2.2vw,1.5rem)] font-extrabold tracking-[-0.035em]">
            Additional projects
          </h3>
          <p className="mt-1.5 text-sm text-ink/70">
            I don’t have the view figures for these, so none are shown.
          </p>

          <ul className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-8">
            {allInKulinerAdditional.map((reel, i) => (
              <li key={reel.id}>
                <VideoCard project={reelToProject(reel)} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  The platforms inside the network
 * ---------------------------------------------------------------- */

function Platforms() {
  const preview = usePreviews(mediaPlatforms)
  return (
    <section aria-labelledby="producer-platforms" className="py-section">
      <div className="shell">
        <SectionHeading eyebrow="Media platforms" title="Inside the" accent="All In network." />
        <h2 id="producer-platforms" className="sr-only">
          Media platforms
        </h2>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[58ch] text-lede leading-relaxed text-ink/65">
            {mediaPlatformsNote}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {mediaPlatforms.map((platform, i) => (
            <Reveal key={platform.id} delay={(i % 4) * 0.06} as="li" className="h-full">
              <BrandCard profile={platform} onPreview={preview.open} />
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox
        images={preview.images}
        index={preview.index}
        onClose={() => preview.setIndex(null)}
        onIndex={preview.setIndex}
      />
    </section>
  )
}

/* ---------------------------------------------------------------- *
 *  Client brands the production work covered
 * ---------------------------------------------------------------- */

function Brands() {
  const preview = usePreviews(allInBrandGroups.flatMap((g) => g.brands))
  return (
    <section aria-labelledby="producer-brands" className="paper-grain bg-softpink py-section">
      <div className="shell">
        <SectionHeading eyebrow="Selected brands & clients" title="Who the work" accent="was for." />
        <h2 id="producer-brands" className="sr-only">
          Selected brands and clients
        </h2>

        <div className="mt-12 flex flex-col gap-12">
          {allInBrandGroups.map((group, g) => (
            <div key={group.id}>
              <h3 className="border-t-2 border-ink pt-4 font-display text-[clamp(1.125rem,2.2vw,1.5rem)] font-extrabold tracking-[-0.035em]">
                {group.title}
              </h3>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.brands.map((brand, i) => (
                  <Reveal key={brand.id} delay={(g * 0.04 + i * 0.06)} as="li" className="h-full">
                    <BrandCard profile={brand} onPreview={preview.open} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 font-editorial text-[clamp(1.5rem,3vw,2.25rem)] text-cherry italic">
            {andManyMore}
          </p>
          <p className="mt-5 max-w-[64ch] text-xs leading-relaxed text-ink/65">{allInBrandsNote}</p>
          <p className="mt-2 text-xs text-ink/70">
            Produced in Malang with the All In team, alongside {profile.creatorName}’s own
            independent work.
          </p>
        </Reveal>
      </div>

      <Lightbox
        images={preview.images}
        index={preview.index}
        onClose={() => preview.setIndex(null)}
        onIndex={preview.setIndex}
      />
    </section>
  )
}
