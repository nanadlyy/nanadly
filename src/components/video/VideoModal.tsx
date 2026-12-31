import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  categoryShortLabel,
  postUrl,
  primaryCategory,
  type VideoProject,
} from '../../data/creatorProjects'
import { VideoPlayer } from './VideoPlayer'

/* ------------------------------------------------------------------ *
 *  One modal for the whole app.
 *
 *  Because exactly one project can be open at a time, two videos can
 *  never play at once. Closing the modal unmounts the player, which
 *  pauses native video and tears down third-party embeds.
 * ------------------------------------------------------------------ */

type Ctx = {
  open: (project: VideoProject) => void
  close: () => void
  current: VideoProject | null
}

const VideoModalContext = createContext<Ctx | null>(null)

export function useVideoModal() {
  const ctx = useContext(VideoModalContext)
  if (!ctx) throw new Error('useVideoModal must be used inside <VideoModalProvider>')
  return ctx
}

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<VideoProject | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const open = useCallback((project: VideoProject) => {
    openerRef.current = (document.activeElement as HTMLElement) ?? null
    setCurrent(project)
  }, [])

  const close = useCallback(() => {
    setCurrent(null)
    // Return focus to the card that opened the modal.
    window.requestAnimationFrame(() => openerRef.current?.focus?.())
  }, [])

  const value = useMemo(() => ({ open, close, current }), [open, close, current])

  return (
    <VideoModalContext.Provider value={value}>
      {children}
      <VideoModal project={current} onClose={close} />
    </VideoModalContext.Provider>
  )
}

function VideoModal({ project, onClose }: { project: VideoProject | null; onClose: () => void }) {
  const reduced = useReducedMotion()
  const modalCat = project ? primaryCategory(project) : undefined
  const modalLabel = modalCat ? categoryShortLabel(modalCat) : ''
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  /* Escape to close + focus trap + scroll lock */
  useEffect(() => {
    if (!project) return

    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`

    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, video, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close video"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-zoom-out bg-ink/85 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative flex max-h-[94svh] w-full max-w-[min(92vw,26rem)] flex-col overflow-hidden bg-paper shadow-[0_40px_90px_-30px_rgba(0,0,0,.7)]"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reduced ? 0.2 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-ink/10 px-5 py-4">
              <div className="min-w-0">
                {modalLabel ? <p className="eyebrow text-cherry">{modalLabel}</p> : null}
                <h2 className="mt-1 truncate font-display text-lg font-bold tracking-tight">
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full border border-ink/15 px-3 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors hover:border-cherry hover:bg-cherry hover:text-white"
              >
                Close<span className="sr-only"> video</span> ✕
              </button>
            </header>

            <div
              className="relative w-full flex-1 overflow-hidden bg-ink"
              style={{ aspectRatio: project.aspectRatio ?? '9 / 16' }}
            >
              <VideoPlayer project={project} />
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-5 py-4 text-sm">
              {project.views ? (
                <span className="font-display font-bold text-cherry tabular-nums">
                  {project.views} views
                </span>
              ) : (
                <span className="text-ink/65">{project.description ?? ''}</span>
              )}
              <a
                href={postUrl(project)}
                target="_blank"
                rel="noreferrer noopener"
                className="border-b border-ink/30 pb-0.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors hover:border-cherry hover:text-cherry"
              >
                View original post ↗
              </a>
            </footer>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
