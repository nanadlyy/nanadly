import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { marqueeProjects } from '../../data/creatorProjects'
import { useVideoModal } from '../video/VideoModal'
import { asset } from '../../lib/asset'

/**
 * A continuous right-to-left band of real video covers.
 *
 * The track holds the covers twice and slides by exactly half its width,
 * so the loop closes on itself with no visible jump. Motion runs in CSS
 * on the compositor, which keeps it smooth while the rest of the page
 * scrolls.
 *
 * It pauses on hover, on keyboard focus, while a video is open, and when
 * the visitor prefers reduced motion. There is an explicit pause button
 * as well, because hover is not available on touch.
 */
export function VideoMarquee({ speedSeconds = 60 }: { speedSeconds?: number }) {
  const reduced = useReducedMotion()
  const { open, current: playing } = useVideoModal()
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)

  const covers = marqueeProjects
  const running = !reduced && !paused && !hovered && !focused && !playing

  /* With reduced motion the band becomes an ordinary horizontal scroller,
     so every cover is still reachable without any animation at all. */
  useEffect(() => {
    const el = scroller.current
    if (el && reduced) el.scrollLeft = 0
  }, [reduced])

  if (covers.length === 0) return null

  return (
    <section
      aria-label="Selected video covers"
      className="relative overflow-hidden border-y-2 border-ink bg-ink py-5"
    >
      <div
        ref={scroller}
        className={`flex w-full ${reduced ? 'gap-3 overflow-x-auto px-gutter' : 'overflow-hidden'}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
      >
        <ul
          className={reduced ? 'flex gap-3' : 'marquee-row flex shrink-0 gap-3 pr-3'}
          style={
            reduced
              ? undefined
              : {
                  animationDuration: `${speedSeconds}s`,
                  animationPlayState: running ? 'running' : 'paused',
                }
          }
        >
          {covers.map((p) => (
            <li key={p.id} className="shrink-0">
              <button
                type="button"
                onClick={() => open(p)}
                className="group relative block aspect-[9/16] w-[7.5rem] overflow-hidden bg-ink/40 sm:w-[9rem] lg:w-[10.5rem]"
              >
                <img
                  src={asset(p.posterSrc)}
                  alt={`${p.title} — open the video on this site`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25"
                />
                {p.views ? (
                  <span className="absolute top-2 left-2 bg-paper/90 px-1.5 py-0.5 font-display text-[0.625rem] font-bold text-ink tabular-nums">
                    {p.views}
                  </span>
                ) : null}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-2.5 pt-6 pb-2 text-left text-[0.6875rem] leading-tight font-bold text-white">
                  {p.title}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* The second copy is decorative: the first one carries the real
            buttons, this one only has to make the loop seamless. */}
        {!reduced ? (
          <ul aria-hidden="true" className="marquee-row flex shrink-0 gap-3 pr-3">
            {covers.map((p) => (
              <li key={`${p.id}-echo`} className="shrink-0">
                <span className="relative block aspect-[9/16] w-[7.5rem] overflow-hidden bg-ink/40 sm:w-[9rem] lg:w-[10.5rem]">
                  <img
                    src={asset(p.posterSrc)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-2.5 pt-6 pb-2 text-[0.6875rem] leading-tight font-bold text-white">
                    {p.title}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {!reduced ? (
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="absolute top-2 right-3 z-10 rounded-full border border-white/30 bg-ink/70 px-3 py-1 text-[0.625rem] font-bold tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors hover:border-bubblegum hover:text-bubblegum"
        >
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> the scrolling cover band</span>
        </button>
      ) : null}
    </section>
  )
}
