import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { useInViewRepeat } from './InView'

/**
 * Counts up to a supplied figure when the number scrolls into view, and
 * resets when it leaves so it plays again on the way back.
 *
 * The target is always the figure the owner supplied — the animation only
 * controls how it arrives on screen, never what it says. With reduced
 * motion on, the final value is rendered straight away.
 */
export function CountUp({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1400,
  className,
}: {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInViewRepeat<HTMLSpanElement>(0.4)
  const [value, setValue] = useState(reduced ? to : 0)

  useEffect(() => {
    if (reduced) {
      setValue(to)
      return
    }
    if (!inView) {
      setValue(0)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      /* easeOutCubic — fast off the mark, settles gently on the figure. */
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(to * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, duration, reduced])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}
