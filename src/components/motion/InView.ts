import { useEffect, useRef, useState } from 'react'

/**
 * True while the element is on screen, false once it leaves — so an
 * animation driven by it can play again on the way back.
 *
 * `amount` is how much of the element must be visible before it counts,
 * and the hook keeps a small hysteresis gap between entering and leaving
 * so a one-pixel scroll jitter cannot make it flicker.
 */
export function useInViewRepeat<T extends HTMLElement>(amount = 0.35) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView((was) =>
          was ? entry.intersectionRatio > Math.max(amount - 0.15, 0.02) : entry.intersectionRatio >= amount,
        )
      },
      { threshold: [0, 0.02, amount - 0.15, amount, 1].filter((t) => t >= 0 && t <= 1).sort() },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [amount])

  return { ref, inView }
}
