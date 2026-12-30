import { profile } from '../data/profile'
import { contactTracks, emailHref, hasEmail, hasWhatsapp, whatsappHref } from '../data/contact'
import { Seo } from '../components/shared/Seo'
import { ActionLink } from '../components/shared/Primitives'
import { CreativeOrnament, CreativeStamp } from '../components/shared/CreativeOrnament'
import { Reveal, StaggerWords } from '../components/motion/Reveal'
import { asset } from '../lib/asset'

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact — Nadiya Darma Rinanda (Nanadly)"
        description="Four ways to work with Nadiya Darma Rinanda: content creation, creative direction and social media, content production and talent, or graphic design. Based in Madiun, East Java, Indonesia."
        path="/contact"
      />

      <section className="paper-grain relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-[32%] bg-softpink lg:block"
        />
        <CreativeOrnament
          name="squiggle"
          className="absolute right-0 bottom-0 hidden h-8 w-1/2 text-bubblegum/60 sm:block"
        />

        <div className="shell relative grid gap-10 pt-[clamp(6.5rem,13vw,9.5rem)] pb-[clamp(2.5rem,6vw,4rem)] lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <Reveal y={10}>
              <p className="eyebrow text-cherry">Contact</p>
            </Reveal>
            <h1 className="mt-5 text-h1">
              <span className="block text-cherry">
                <StaggerWords text="Have a Story to Tell?" delay={0.06} />
              </span>
              <span className="block font-editorial font-medium italic">
                <StaggerWords text="Let’s Create It Together." delay={0.2} />
              </span>
            </h1>
            <Reveal delay={0.24}>
              <p className="mt-7 max-w-[44ch] text-lede text-ink/70">
                Tell her what you’re building and which part you need — content, direction,
                production or design. She replies fastest on WhatsApp.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="relative">
            {profile.portraits.contact ? (
              /* A third crop of the same photograph — tight and landscape,
                 so it reads as a sign-off rather than a repeat. */
              <img
                src={asset(profile.portraits.contact)}
                alt={profile.portraitAlt}
                width={1200}
                height={1022}
                loading="lazy"
                decoding="async"
                className="mb-6 aspect-[5/3] w-full bg-softpink object-cover object-[58%_22%]"
              />
            ) : null}
            <div className="border-l-2 border-cherry pl-5">
              <p className="eyebrow text-cherry/70">Direct</p>
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 block font-display text-lg leading-tight font-bold tracking-tight break-all transition-colors hover:text-cherry"
                >
                  {profile.email}
                </a>
              ) : null}
              {hasWhatsapp ? (
                <a
                  href={profile.whatsapp as string}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 block font-display text-lg font-bold tracking-tight transition-colors hover:text-cherry"
                >
                  {profile.whatsappDisplay}
                </a>
              ) : null}
              <p className="mt-3 text-sm text-ink/55">{profile.location}</p>
            </div>
            <CreativeStamp className="absolute -top-16 right-0 hidden h-20 w-20 text-cherry lg:block" />
          </Reveal>
        </div>
      </section>

      <Tracks />
      <Details />
    </>
  )
}

function Tracks() {
  return (
    <section aria-labelledby="tracks" className="py-section">
      <div className="shell">
        <h2 id="tracks" className="sr-only">
          Ways to get in touch
        </h2>
        <p className="mb-10 max-w-[52ch] font-editorial text-[clamp(1.25rem,2.6vw,1.75rem)] leading-snug text-ink/70 italic">
          Pick the one that matches your project — each opens a message with the right questions
          already in it.
        </p>

        <div className="grid gap-px bg-ink/12 lg:grid-cols-2">
          {contactTracks.map((track, i) => {
            const mail = emailHref(track.id)
            const wa = whatsappHref(track.id)
            return (
              <Reveal
                key={track.id}
                delay={i * 0.08}
                className={`relative flex flex-col justify-between p-8 sm:p-11 ${
                  i % 2 === 0 ? 'bg-softpink' : 'bg-paper'
                }`}
              >
                <div>
                  <p className="eyebrow text-cherry">{track.kicker}</p>
                  <h3 className="mt-5 text-[clamp(1.625rem,3.4vw,2.5rem)] leading-[1]">
                    {track.title}
                  </h3>
                  <p className="mt-4 max-w-[38ch] leading-relaxed text-ink/65">{track.blurb}</p>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <ActionLink href={wa ?? undefined} variant="solid" external disabled={!wa}>
                    WhatsApp
                  </ActionLink>
                  <ActionLink href={mail ?? undefined} variant="outline" disabled={!mail}>
                    Email enquiry
                  </ActionLink>
                </div>

                <p className="mt-4 text-xs text-ink/45">
                  Opens with a short message already written — edit it before you send.
                </p>

                {i === 0 ? (
                  <CreativeOrnament
                    name="flower"
                    className="absolute top-8 right-8 hidden h-10 w-10 text-cherry/45 sm:block"
                    float
                  />
                ) : null}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Details() {
  const rows: { label: string; value: string; href?: string; external?: boolean }[] = [
    { label: 'Name', value: profile.fullName },
    { label: 'Creator', value: profile.links.tiktok.handle },
    { label: 'Based in', value: profile.location },
  ]

  if (profile.email) {
    rows.push({ label: 'Email', value: profile.email, href: `mailto:${profile.email}` })
  }
  if (profile.whatsapp) {
    rows.push({
      label: 'WhatsApp',
      value: profile.whatsappDisplay,
      href: profile.whatsapp,
      external: true,
    })
  }
  rows.push(
    {
      label: 'TikTok',
      value: profile.links.tiktok.handle,
      href: profile.links.tiktok.href,
      external: true,
    },
    {
      label: 'Instagram',
      value: profile.links.instagram.handle,
      href: profile.links.instagram.href,
      external: true,
    },
  )

  return (
    <section aria-labelledby="details" className="paper-grain bg-cherry text-paper">
      <div className="shell py-[clamp(3rem,7vw,5rem)]">
        <Reveal>
          <p className="eyebrow text-paper/70">Details</p>
          <h2 id="details" className="sr-only">
            Contact details
          </h2>
        </Reveal>

        <dl className="mt-8">
          {rows.map((row, i) => (
            <Reveal key={row.label} delay={i * 0.04}>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-4 border-t border-paper/25 py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                <dt className="eyebrow text-paper/60">{row.label}</dt>
                <dd className="font-display text-[clamp(1rem,2vw,1.5rem)] leading-tight font-bold tracking-tight break-words">
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.external ? '_blank' : undefined}
                      rel={row.external ? 'noreferrer noopener' : undefined}
                      className="underline-offset-[6px] transition-colors hover:text-bubblegum hover:underline"
                    >
                      {row.value}
                      {row.external ? <span aria-hidden="true"> ↗</span> : null}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
