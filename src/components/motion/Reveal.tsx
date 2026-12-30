import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/* ------------------------------------------------------------------ *
 *  Scroll reveals.
 *
 *  These use an explicit `useInView` ref rather than `whileInView`:
 *  with a viewport margin, `whileInView` could leave an element stuck
 *  in its initial state when the page was opened or jumped straight to
 *  that position. Driving `animate` from a boolean is deterministic —
 *  the content is always revealed once, and never gets stranded.
 * ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * True once the element has reached the viewport — including when the
 * page jumped straight past it (a deep link, a restored scroll position,
 * a fast flick). An IntersectionObserver alone cannot see that case: an
 * element skipped over is never "intersecting", so it would stay stuck
 * at its hidden starting state forever. Checking `top` against the
 * viewport catches both, and the listener detaches as soon as it fires.
 */
function useRevealed(ref: React.RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (revealed) return
    let frame = 0

    const check = () => {
      const el = ref.current
      if (!el) return
      // Anything at or above the bottom of the viewport has been reached.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
        setRevealed(true)
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(check)
    }

    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, revealed])

  return revealed
}

type RevealProps = {
  children: ReactNode
  /** Seconds. */
  delay?: number
  /** Distance travelled on the way in, in px. */
  y?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'span' | 'p' | 'figure' | 'article'
}

/** Gentle editorial fade-and-rise, once, when scrolled into view. */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }: RevealProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useRevealed(ref)
  const Tag = motion[as]

  return (
    <Tag
      ref={ref as never}
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: reduced ? 0.25 : 0.7,
        delay: reduced ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </Tag>
  )
}

type StaggerWordsProps = {
  text: string
  className?: string
  wordClassName?: string
  delay?: number
}

/** Headline that arrives word by word. Falls back to a plain fade. */
export function StaggerWords({ text, className, wordClassName, delay = 0 }: StaggerWordsProps) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  if (reduced) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {text}
      </motion.span>
    )
  }

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className={`inline-block ${wordClassName ?? ''}`}
            initial={{ y: '115%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.7, delay: delay + i * 0.05, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

type MaskRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

/**
 * Image mask reveal. Two counter-translated layers inside an
 * overflow-hidden frame: the mask slides up while the content slides
 * down by the same amount, so the image itself never appears to move.
 *
 * Transforms only — deliberately not an animated `clip-path`, which
 * browsers and the animation runtime handle inconsistently and which
 * could leave an image permanently hidden.
 */
export function MaskReveal({ children, className, delay = 0 }: MaskRevealProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useRevealed(ref)

  if (reduced) {
    return (
      <motion.div
        ref={ref}
        className={className}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ duration: 0.3, delay }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div
        initial={{ y: '100%' }}
        animate={inView ? { y: '0%' } : undefined}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        <motion.div
          initial={{ y: '-100%' }}
          animate={inView ? { y: '0%' } : undefined}
          transition={{ duration: 0.9, delay, ease: EASE }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}
