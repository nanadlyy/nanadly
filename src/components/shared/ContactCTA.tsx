import { Link } from 'react-router-dom'
import { CreativeOrnament } from './CreativeOrnament'
import { Reveal } from '../motion/Reveal'
import { whatsappHref, type TrackId } from '../../data/contact'

export function ContactCTA({
  line,
  cta = 'Get in touch',
  to = '/contact',
  tone = 'cherry',
  track,
}: {
  line: string
  cta?: string
  to?: string
  tone?: 'cherry' | 'ink' | 'pink'
  /** Adds a direct WhatsApp button carrying that track's prefilled message. */
  track?: TrackId
}) {
  const wa = track ? whatsappHref(track) : null
  const surface =
    tone === 'ink'
      ? 'bg-ink text-paper'
      : tone === 'pink'
        ? 'bg-bubblegum text-ink'
        : 'bg-cherry text-paper'

  return (
    <section className={`paper-grain relative overflow-hidden ${surface}`}>
      <CreativeOrnament
        name="asterisk"
        className="absolute top-8 left-[4%] hidden h-14 w-14 opacity-35 sm:block"
        float
        rotate={-14}
      />
      <CreativeOrnament
        name="sparkle"
        className="absolute right-[7%] bottom-10 h-10 w-10 opacity-40"
        float
        rotate={10}
      />

      <div className="shell relative py-[clamp(4rem,9vw,7.5rem)] text-center">
        <Reveal>
          <p className="mx-auto max-w-[20ch] font-display text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.055em]">
            {line}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={to}
              className={`group inline-flex items-center gap-3 px-8 py-4 text-[0.8125rem] font-bold tracking-[0.16em] uppercase transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 ${
                tone === 'pink'
                  ? 'bg-cherry text-white hover:bg-ink'
                  : 'bg-paper text-cherry hover:bg-ink hover:text-paper'
              }`}
            >
              {cta}
              <span
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noreferrer noopener"
                className={`inline-flex items-center gap-2.5 border px-7 py-4 text-[0.8125rem] font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 ${
                  tone === 'pink'
                    ? 'border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper'
                    : 'border-current/45 hover:bg-paper/15'
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.21.88 2.38 1 2.55.12.16 1.72 2.63 4.17 3.69.58.25 1.04.4 1.39.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
                </svg>
                WhatsApp
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
