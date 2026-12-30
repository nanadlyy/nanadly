import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CreativeOrnament } from '../shared/CreativeOrnament'

interface NavItem {
  to: string
  label: string
  children?: { to: string; label: string; note: string }[]
}

const links: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/content-creator', label: 'Content Creator' },
  { to: '/creative-director', label: 'Creative Director' },
  {
    to: '/additional-experience',
    label: 'Additional Experience',
    children: [
      {
        to: '/additional-experience/graphic-design',
        label: 'Graphic Designer at ATAMA',
        note: 'Visual communication & social media design',
      },
      {
        to: '/additional-experience/content-producer',
        label: 'Content Producer at All In',
        note: 'Production & on-camera talent',
      },
    ],
  },
]

/** Flat list of every destination, for the mobile overlay. */
const mobileLinks = links.flatMap((l) => (l.children ? [l, ...l.children] : [l]))

/* The desktop breakpoint is written out in full at every use site below.
   Tailwind finds classes by scanning the source text, so one assembled from
   a constant is never generated and silently does nothing. Keep them literal. */

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [submenuOpen, setSubmenuOpen] = useState(false)
  const location = useLocation()
  const reduced = useReducedMotion()

  useEffect(() => {
    setOpen(false)
    setSubmenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-cherry focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'bg-paper/92 shadow-[0_1px_0_0_rgba(35,31,32,.1)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav className="shell flex items-center justify-between py-4" aria-label="Primary">
          <Link
            to="/"
            className="group relative flex items-baseline gap-2"
            aria-label="Nanadly — home"
          >
            <span className="font-display text-xl font-extrabold tracking-[-0.06em] text-ink transition-colors duration-300 group-hover:text-cherry sm:text-2xl">
              NANADLY
            </span>
            <CreativeOrnament
              name="asterisk"
              className="h-3 w-3 text-cherry transition-transform duration-500 group-hover:rotate-90"
            />
          </Link>

          <ul className="hidden items-center gap-5 min-[1120px]:flex xl:gap-7">
            {links.map((link) =>
              link.children ? (
                <DesktopDropdown
                  key={link.to}
                  item={link}
                  open={submenuOpen}
                  setOpen={setSubmenuOpen}
                />
              ) : (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === '/'} className={deskLink}>
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
            <li>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-cherry px-5 py-2.5 text-[0.75rem] font-bold tracking-[0.16em] text-white uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink"
              >
                Contact
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-10 flex h-11 w-11 items-center justify-center min-[1120px]:hidden"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 block h-0.5 w-full bg-ink transition-all duration-300 ${
                  open ? 'top-1.5 rotate-45 bg-cherry' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-full bg-ink transition-all duration-300 ${
                  open ? 'top-1.5 -rotate-45 bg-cherry' : 'top-3'
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[80] overflow-y-auto bg-softpink min-[1120px]:hidden"
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="shell flex min-h-full flex-col justify-between pt-24 pb-10">
              <MobileMenu reduced={Boolean(reduced)} />

              <div className="relative mt-12">
                <CreativeOrnament
                  name="flower"
                  className="absolute -top-14 right-2 h-14 w-14 text-bubblegum"
                  float
                  rotate={-12}
                />
                <p className="eyebrow text-cherry">Madiun, Indonesia</p>
                <p className="mt-2 font-editorial text-lg text-ink/70 italic">
                  The art of creating.
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

const deskLink = ({ isActive }: { isActive: boolean }) =>
  `relative text-[0.78rem] font-bold tracking-[0.14em] uppercase transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-cherry after:transition-all after:duration-300 ${
    isActive
      ? 'text-cherry after:w-full'
      : 'text-ink/70 after:w-0 hover:text-cherry hover:after:w-full'
  }`

/* ---------------------------------------------------------------- *
 *  Desktop dropdown — opens on hover and on keyboard focus, closes on
 *  Escape or when focus leaves the group, so it is usable either way.
 * ---------------------------------------------------------------- */

function DesktopDropdown({
  item,
  open,
  setOpen,
}: {
  item: NavItem
  open: boolean
  setOpen: (v: boolean) => void
}) {
  const id = useId()
  const ref = useRef<HTMLLIElement>(null)
  const { pathname } = useLocation()
  const isActive = pathname.startsWith(item.to)

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        onFocus={() => setOpen(true)}
        className={`relative flex items-center gap-1.5 text-[0.78rem] font-bold tracking-[0.14em] uppercase transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-cherry after:transition-all after:duration-300 ${
          isActive
            ? 'text-cherry after:w-full'
            : 'text-ink/70 after:w-0 hover:text-cherry hover:after:w-full'
        }`}
      >
        {item.label}
        <span
          aria-hidden="true"
          className={`text-[0.6rem] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 z-50 mt-4 w-[20rem] -translate-x-1/2 border-2 border-ink bg-paper p-1.5 shadow-[0_26px_50px_-28px_rgba(35,31,32,.6)]"
          >
            {item.children?.map((child) => (
              <li key={child.to}>
                <NavLink
                  to={child.to}
                  className={({ isActive: active }) =>
                    `block px-3.5 py-3 transition-colors ${
                      active ? 'bg-softpink' : 'hover:bg-softpink/70'
                    }`
                  }
                >
                  <span className="block font-display text-sm font-bold tracking-tight text-ink">
                    {child.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink/55">{child.note}</span>
                </NavLink>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </li>
  )
}

/* ---------------------------------------------------------------- *
 *  Mobile overlay — the two sub-pages sit in an expandable submenu
 *  under Additional Experience rather than as top-level entries.
 * ---------------------------------------------------------------- */

function MobileMenu({ reduced }: { reduced: boolean }) {
  const [expanded, setExpanded] = useState(true)
  const subId = useId()

  let n = 0
  return (
    <ul className="flex flex-col">
      {links.map((link) => {
        n += 1
        const index = n
        return (
          <motion.li
            key={link.to}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.12 + index * 0.05, duration: 0.42 }}
            className="border-b border-ink/12"
          >
            <div className="flex items-center justify-between gap-3">
              <NavLink to={link.to} end={link.to === '/'} className={mobileLink}>
                <span className="font-body text-[0.625rem] font-bold tracking-[0.2em] text-cherry/60">
                  0{index}
                </span>
                <span className={link.children ? 'text-[1.6rem]' : ''}>{link.label}</span>
              </NavLink>

              {link.children ? (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  aria-controls={subId}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-cherry hover:text-cherry"
                >
                  <span className="sr-only">
                    {expanded ? 'Collapse' : 'Expand'} {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-xs transition-transform duration-300 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  >
                    ▾
                  </span>
                </button>
              ) : null}
            </div>

            {link.children && expanded ? (
              <ul id={subId} className="mb-3 ml-7 flex flex-col gap-1 border-l-2 border-cherry/30 pl-4">
                {link.children.map((child) => (
                  <li key={child.to}>
                    <NavLink
                      to={child.to}
                      className={({ isActive }) =>
                        `block py-2 font-display text-base font-bold tracking-tight ${
                          isActive ? 'text-cherry' : 'text-ink/75'
                        }`
                      }
                    >
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.li>
        )
      })}

      <motion.li
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduced ? 0 : 0.45, duration: 0.42 }}
        className="border-b border-ink/12"
      >
        <NavLink to="/contact" className={mobileLink}>
          <span className="font-body text-[0.625rem] font-bold tracking-[0.2em] text-cherry/60">
            0{links.length + 1}
          </span>
          Contact
        </NavLink>
      </motion.li>
    </ul>
  )
}

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-baseline gap-3 py-4 font-display text-[2rem] leading-tight font-bold tracking-[-0.04em] ${
    isActive ? 'text-cherry' : 'text-ink'
  }`

export { mobileLinks }
