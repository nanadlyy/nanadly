import { useCallback, useEffect, useRef, useState } from 'react'
import {
  categoryShortLabel,
  postUrl,
  primaryCategory,
  type VideoProject,
} from '../../data/creatorProjects'
import { CreativeOrnament } from '../shared/CreativeOrnament'
import { useVideoModal } from './VideoModal'
import { asset } from '../../lib/asset'

/** Only one hover preview may play at a time, anywhere on the page. */
let activePreview: HTMLVideoElement | null = null

function canHover() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

function prefersReducedData() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return Boolean(conn?.saveData)
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export type CardSize = 'default' | 'feature'

export function VideoCard({
  project,
  index = 0,
  size = 'default',
  eager = false,
  aspectClass,
}: {
  project: VideoProject
  index?: number
  size?: CardSize
  /** Load the thumbnail immediately — for above-the-fold showcase slots. */
  eager?: boolean
  /** Responsive aspect utility classes; overrides the project's own ratio. */
  aspectClass?: string
}) {
  const { open } = useVideoModal()
  const cardRef = useRef<HTMLElement>(null)
  const previewRef = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(eager)
  const [previewing, setPreviewing] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  /* Nothing heavy is requested until the card nears the viewport. */
  useEffect(() => {
    const el = cardRef.current
    if (!el || inView) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '500px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView])

  const poster = imgFailed ? null : (project.posterSrc ?? null)
  const isPhoto = project.sourceType === 'gallery'
  const cat = primaryCategory(project)
  const label = cat ? categoryShortLabel(cat) : ''

  const startPreview = useCallback(() => {
    if (!project.previewSrc) return
    if (!canHover() || prefersReducedData() || prefersReducedMotion()) return
    const el = previewRef.current
    if (!el) return
    if (activePreview && activePreview !== el) {
      activePreview.pause()
      activePreview.currentTime = 0
    }
    activePreview = el
    setPreviewing(true)
    void el.play().catch(() => setPreviewing(false))
  }, [project.previewSrc])

  const stopPreview = useCallback(() => {
    const el = previewRef.current
    if (!el) return
    el.pause()
    el.currentTime = 0
    if (activePreview === el) activePreview = null
    setPreviewing(false)
  }, [])

  useEffect(() => stopPreview, [stopPreview])

  return (
    <article
      ref={cardRef}
      className="group relative h-full"
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <button
        type="button"
        onClick={() => open(project)}
        aria-label={`Play ${project.title}${project.views ? `, ${project.views} views` : ''} — opens a player on this site`}
        className={`relative block h-full w-full overflow-hidden bg-ink/[0.06] text-left transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1 group-hover:shadow-[0_22px_44px_-26px_rgba(35,31,32,.6)] ${aspectClass ?? ''}`}
        style={aspectClass ? undefined : { aspectRatio: project.aspectRatio ?? '9 / 16' }}
      >
        {poster ? (
          <img
            src={asset(poster)}
            alt={`${project.title}${label ? ` — ${label}` : ''} — cover of the ${
              project.attribution ? `${project.attribution} post` : 'post by Nanadly'
            }`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045]"
          />
        ) : (
          <PosterPlaceholder index={index} />
        )}

        {/* Muted hover preview, only when an authorised clip exists */}
        {project.previewSrc ? (
          <video
            ref={previewRef}
            src={inView ? asset(project.previewSrc) : undefined}
            poster={poster ?? undefined}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              previewing ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : null}

        {/* Readability scrim — only across the caption band */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-ink/85 via-ink/30 to-transparent"
        />

        {/* Minimal play mark */}
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full border border-white/45 bg-ink/35 text-white backdrop-blur-[2px] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 group-hover:border-transparent group-hover:bg-cherry"
        >
          {isPhoto ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 11 4-5 3 4 2-2 4 5H5Zm11-7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          )}
        </span>

        {/* Small view badge */}
        {project.views ? (
          <span className="absolute top-3 left-3 bg-paper/92 px-2 py-0.5 font-display text-[0.6875rem] font-bold text-ink tabular-nums">
            {project.views}
          </span>
        ) : null}

        <span className={`absolute inset-x-0 bottom-0 p-3.5 ${size === 'feature' ? 'sm:p-5' : ''}`}>
          <span
            className={`block pr-11 font-display leading-tight font-bold text-white ${
              size === 'feature' ? 'text-base sm:text-xl' : 'text-sm sm:text-[0.9375rem]'
            }`}
          >
            {project.title}
          </span>
          {label || isPhoto ? (
            <span className="mt-1 block text-[0.625rem] font-semibold tracking-[0.16em] text-bubblegum uppercase">
              {label}
              {isPhoto ? `${label ? ' · ' : ''}Photo` : null}
            </span>
          ) : null}
        </span>
      </button>

      {/* Secondary action — the original post, costing no vertical space */}
      <a
        href={postUrl(project)}
        target="_blank"
        rel="noreferrer noopener"
        className="absolute top-2.5 right-2.5 z-10 grid h-8 w-8 place-items-center rounded-full bg-paper/0 text-white/0 transition-all duration-300 group-hover:bg-paper/92 group-hover:text-ink focus-visible:bg-paper focus-visible:text-ink"
      >
        <span className="sr-only">View {project.title} original post</span>
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </a>
    </article>
  )
}

/** Shown only when a thumbnail is genuinely missing. Never a fabricated image. */
function PosterPlaceholder({ index }: { index: number }) {
  const tones = [
    'bg-softpink text-cherry',
    'bg-bubblegum/55 text-ink',
    'bg-cherry/90 text-white',
    'bg-ink text-bubblegum',
  ]
  return (
    <span
      aria-hidden="true"
      className={`paper-grain absolute inset-0 grid place-items-center overflow-hidden ${tones[index % tones.length]}`}
    >
      <CreativeOrnament
        name={index % 2 === 0 ? 'flower' : 'star'}
        className="h-14 w-14 opacity-30"
        rotate={index % 2 === 0 ? -12 : 8}
      />
    </span>
  )
}
