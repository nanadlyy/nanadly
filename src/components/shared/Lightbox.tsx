import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { asset } from '../../lib/asset'

export interface LightboxImage {
  src: string
  alt: string
  title?: string
  caption?: string
}

/**
 * Full-size image viewer for the design galleries.
 *
 * Artwork is shown on a neutral charcoal field and never tinted, so a
 * client's own colours are exactly what the visitor sees.
 *
 * Keyboard: Escape closes, ← and → step through the set. Focus is
 * trapped inside the dialog and returned to the thumbnail on close.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: LightboxImage[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const reduced = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const isOpen = index !== null
  const count = images.length

  const step = useCallback(
    (delta: number) => {
      if (index === null || count === 0) return
      onIndex((index + delta + count) % count)
    },
    [index, count, onIndex],
  )

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = (document.activeElement as HTMLElement) ?? null
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    const prevOverflow = document.body.style.overflow
    const prevPadding = document.body.style.paddingRight
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    window.requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPadding
      window.requestAnimationFrame(() => openerRef.current?.focus?.())
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose, step])

  const image = index !== null ? images[index] : null

  return (
    <AnimatePresence>
      {image ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-zoom-out bg-ink/92 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={image.title ?? image.alt}
            className="relative flex max-h-full w-full max-w-5xl flex-col"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: reduced ? 0.2 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 pb-3">
              <div className="min-w-0 text-white">
                {image.title ? (
                  <h2 className="truncate font-display text-base font-bold tracking-tight">
                    {image.title}
                  </h2>
                ) : null}
                {image.caption ? (
                  <p className="mt-0.5 text-xs text-white/60">{image.caption}</p>
                ) : null}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full border border-white/30 px-3 py-2 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:border-transparent hover:bg-cherry"
              >
                Close ✕
              </button>
            </div>

            {/* Neutral field: client artwork keeps its own colours. */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#151314]">
              <img
                src={asset(image.src)}
                alt={image.alt}
                className="max-h-[72svh] w-auto max-w-full object-contain"
              />

              {count > 1 ? (
                <>
                  <LightboxArrow dir="prev" onClick={() => step(-1)} />
                  <LightboxArrow dir="next" onClick={() => step(1)} />
                </>
              ) : null}
            </div>

            {count > 1 ? (
              <div className="flex items-center justify-center gap-2 pt-3">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => onIndex(i)}
                    aria-label={`Show image ${i + 1} of ${count}`}
                    aria-current={i === index}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === index ? 'bg-bubblegum' : 'bg-white/35 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function LightboxArrow({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const next = dir === 'next'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-ink/60 text-white backdrop-blur-sm transition-colors hover:border-transparent hover:bg-cherry ${
        next ? 'right-2 sm:right-3' : 'left-2 sm:left-3'
      }`}
    >
      <span className="sr-only">{next ? 'Next image' : 'Previous image'}</span>
      <span aria-hidden="true" className="text-lg leading-none">
        {next ? '›' : '‹'}
      </span>
    </button>
  )
}
