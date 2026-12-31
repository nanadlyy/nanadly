import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CreativeOrnament } from './CreativeOrnament'
import { Reveal } from '../motion/Reveal'
import { asset } from '../../lib/asset'

/* ---------------------------------------------------------------- *
 *  Buttons / links
 * ---------------------------------------------------------------- */

const baseButton =
  'group relative inline-flex items-center gap-3 px-6 py-3.5 text-[0.8125rem] font-bold uppercase tracking-[0.16em] transition-[transform,background-color,color,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] will-change-transform'

const variants = {
  solid:
    'bg-cherry text-white hover:-translate-y-0.5 hover:bg-[#b4172c] hover:shadow-[0_14px_30px_-14px_rgba(217,31,54,.9)]',
  outline:
    'border border-ink/25 text-ink hover:-translate-y-0.5 hover:border-cherry hover:text-cherry',
  ink: 'bg-ink text-white hover:-translate-y-0.5 hover:bg-cherry',
  ghost: 'text-ink hover:text-cherry',
  /* For dark panels: a light outline that stays legible on ink. */
  outlineLight:
    'border border-white/35 text-white hover:-translate-y-0.5 hover:border-bubblegum hover:text-bubblegum',
  paper: 'bg-paper text-ink hover:-translate-y-0.5 hover:bg-bubblegum',
} as const

type Variant = keyof typeof variants

export function ActionLink({
  to,
  href,
  children,
  variant = 'solid',
  className,
  external,
  disabled,
}: {
  to?: string
  href?: string
  children: ReactNode
  variant?: Variant
  className?: string
  external?: boolean
  disabled?: boolean
}) {
  const classes = `${baseButton} ${variants[variant]} ${className ?? ''}`

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="translate-x-0 transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1"
      >
        →
      </span>
    </>
  )

  if (disabled) {
    return (
      <span
        className={`${baseButton} cursor-not-allowed border border-ink/15 text-ink/65 ${className ?? ''}`}
        aria-disabled="true"
      >
        {inner}
      </span>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : null)}
      >
        {inner}
      </a>
    )
  }

  return (
    <Link to={to ?? '/'} className={classes}>
      {inner}
    </Link>
  )
}

/* ---------------------------------------------------------------- *
 *  Section heading
 * ---------------------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  accent,
  lede,
  align = 'left',
  tone = 'ink',
  as: Tag = 'h2',
  ornament,
}: {
  eyebrow?: string
  title: ReactNode
  /** Trailing word(s) set in the editorial serif + cherry. */
  accent?: string
  lede?: string
  align?: 'left' | 'center'
  tone?: 'ink' | 'cherry'
  as?: 'h1' | 'h2' | 'h3'
  ornament?: boolean
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      {eyebrow ? (
        <p className="eyebrow mb-5 flex items-center gap-2.5 text-cherry">
          <span className="inline-block h-px w-8 bg-cherry" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}

      <Tag
        className={`relative text-h2 ${tone === 'cherry' ? 'text-cherry' : 'text-ink'}`}
      >
        {title}
        {accent ? (
          <>
            {' '}
            <span className="font-editorial font-medium italic text-cherry">{accent}</span>
          </>
        ) : null}
        {ornament ? (
          <CreativeOrnament
            name="sparkle"
            className="absolute -top-6 -right-2 h-8 w-8 text-bubblegum sm:-right-8 sm:h-10 sm:w-10"
            rotate={12}
            float
          />
        ) : null}
      </Tag>

      {lede ? (
        <p
          className={`mt-6 max-w-[48ch] text-lede leading-relaxed text-ink/70 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {lede}
        </p>
      ) : null}
    </Reveal>
  )
}

/* ---------------------------------------------------------------- *
 *  Portrait frame — real asset, or a clearly replaceable placeholder
 * ---------------------------------------------------------------- */

export function PortraitFrame({
  src,
  alt,
  label = 'Portrait',
  className,
  ratio = '3 / 4',
  tone = 'softpink',
  caption,
}: {
  src: string | null
  alt: string
  label?: string
  className?: string
  ratio?: string
  tone?: 'softpink' | 'bubblegum' | 'cherry'
  /** Short line set across the typographic panel when no image exists. */
  caption?: string
}) {
  if (src) {
    return (
      <div className={`overflow-hidden ${className ?? ''}`} style={{ aspectRatio: ratio }}>
        <img
          src={asset(src)}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  /* No image yet: a composed typographic panel rather than an obvious
     empty slot. Nothing here reads as an unfinished placeholder to a
     visitor, and no invented likeness is ever shown. */
  const toneClass =
    tone === 'cherry'
      ? 'bg-cherry text-paper'
      : tone === 'bubblegum'
        ? 'bg-bubblegum/45 text-ink'
        : 'bg-softpink text-ink'

  return (
    <div
      className={`paper-grain relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 ${toneClass} ${className ?? ''}`}
      style={{ aspectRatio: ratio }}
      aria-label={label}
      role="img"
    >
      <span className="sr-only">{alt}</span>

      <CreativeOrnament
        name="blob"
        className={`absolute -right-16 -bottom-16 h-56 w-56 ${tone === 'cherry' ? 'text-paper/10' : 'text-cherry/10'}`}
        rotate={16}
      />

      <p className={`eyebrow relative ${tone === 'cherry' ? 'text-paper/70' : 'text-cherry'}`}>
        Nanadly
      </p>

      <div className="relative">
        <p className="font-display text-[clamp(2.75rem,8vw,4.5rem)] leading-[0.82] font-extrabold tracking-[-0.06em]">
          N<span className={tone === 'cherry' ? 'text-bubblegum' : 'text-cherry'}>D</span>R
        </p>
        <p className="mt-4 max-w-[20ch] font-editorial text-base leading-snug italic opacity-75 sm:text-lg">
          {caption ?? 'Nadiya Darma Rinanda'}
        </p>
      </div>

      <CreativeOrnament
        name="asterisk"
        className={`absolute top-5 right-5 h-6 w-6 ${tone === 'cherry' ? 'text-paper/50' : 'text-cherry/45'}`}
        rotate={14}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- *
 *  Marquee strip
 * ---------------------------------------------------------------- */

export function Marquee({
  items,
  tone = 'cherry',
  separator = '✳',
}: {
  items: readonly string[]
  tone?: 'cherry' | 'ink' | 'pink'
  separator?: string
}) {
  const toneClass =
    tone === 'cherry'
      ? 'bg-cherry text-white'
      : tone === 'pink'
        ? 'bg-bubblegum text-ink'
        : 'bg-ink text-white'

  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden="true">
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-lg font-bold tracking-tight uppercase sm:text-2xl">
            {item}
          </span>
          <span className="text-sm opacity-70">{separator}</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className={`relative overflow-hidden py-4 ${toneClass}`}>
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
      <span className="sr-only">{items.join(', ')}</span>
    </div>
  )
}

/* ---------------------------------------------------------------- *
 *  Numbered editorial list item
 * ---------------------------------------------------------------- */

export function IndexRow({
  index,
  title,
  note,
  highlight,
}: {
  index: number
  title: string
  note?: string
  highlight?: boolean
}) {
  return (
    <div className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 border-t border-ink/12 py-5 transition-colors duration-300 hover:border-cherry sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-8">
      <span className="font-display text-xs font-bold text-cherry tabular-nums">
        {String(index).padStart(2, '0')}
      </span>
      <h3
        className={`text-h3 leading-[1.05] transition-colors duration-300 group-hover:text-cherry ${
          highlight ? 'text-cherry' : ''
        }`}
      >
        {title}
        {highlight ? (
          <span className="ml-3 align-middle text-[0.5em] tracking-[0.2em] text-bubblegum uppercase">
            primary
          </span>
        ) : null}
      </h3>
      {note ? (
        <p className="col-start-2 max-w-[42ch] text-sm text-ink/70 sm:col-start-3 sm:text-right">
          {note}
        </p>
      ) : null}
    </div>
  )
}
