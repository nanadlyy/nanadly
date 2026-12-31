import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { whatsappHref } from '../../data/contact'
import { CreativeOrnament, CreativeStamp } from '../shared/CreativeOrnament'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="paper-grain relative overflow-hidden bg-ink text-paper">
      <CreativeOrnament
        name="blob"
        className="absolute -top-24 -left-24 h-72 w-72 text-cherry/25"
        rotate={24}
      />

      <div className="shell relative py-[clamp(3.5rem,8vw,6rem)]">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="eyebrow text-bubblegum">The art of creating</p>
            <p className="mt-5 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] font-extrabold tracking-[-0.05em]">
              Let’s make
              <br />
              something
              <span className="font-editorial font-medium text-bubblegum italic"> worth </span>
              watching.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 bg-cherry px-6 py-3.5 text-[0.8125rem] font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-bubblegum hover:text-ink"
            >
              Start a project <span aria-hidden="true">→</span>
            </Link>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-paper/45">Pages</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/content-creator', label: 'Content Creator' },
                { to: '/creative-director', label: 'Creative Director' },
                { to: '/additional-experience/graphic-design', label: 'Graphic Design at ATAMA' },
                { to: '/additional-experience/content-producer', label: 'Content Producer at All In' },
                { to: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-paper/75 transition-colors duration-300 hover:text-bubblegum"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-paper/45">Elsewhere</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a
                  href={profile.links.tiktok.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-paper/75 transition-colors duration-300 hover:text-bubblegum"
                >
                  TikTok {profile.links.tiktok.handle} ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.links.instagram.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-paper/75 transition-colors duration-300 hover:text-bubblegum"
                >
                  Instagram {profile.links.instagram.handle} ↗
                </a>
              </li>
            </ul>
            <p className="eyebrow mt-8 text-paper/45">Direct</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {profile.email ? (
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-paper/75 break-all transition-colors duration-300 hover:text-bubblegum"
                  >
                    {profile.email}
                  </a>
                </li>
              ) : null}
              {profile.whatsapp ? (
                <li>
                  <a
                    href={whatsappHref('creator') ?? profile.whatsapp}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-paper/75 transition-colors duration-300 hover:text-bubblegum"
                  >
                    WhatsApp {profile.whatsappDisplay} ↗
                  </a>
                </li>
              ) : null}
            </ul>
            <p className="mt-6 text-sm text-paper/55">{profile.location}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-paper/15 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-paper/45">
            © {year} {profile.fullName} · {profile.creatorName}
          </p>
          <CreativeStamp className="h-20 w-20 text-bubblegum" />
        </div>
      </div>
    </footer>
  )
}
