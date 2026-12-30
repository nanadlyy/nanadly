import { useEffect, useRef, useState } from 'react'
import {
  instagramCodeFromUrl,
  postUrl,
  tiktokIdFromUrl,
  type VideoProject,
} from '../../data/creatorProjects'
import { CreativeOrnament } from '../shared/CreativeOrnament'
import { asset } from '../../lib/asset'

/**
 * VideoPlayer — renders the correct player for a project's source type.
 *
 *  mp4 / hosted  → native <video> with full controls (best experience)
 *  tiktok        → TikTok's official embed player, in-site, in an iframe
 *  instagram     → Instagram's official embed, in-site, in an iframe
 *  youtube/vimeo → official embeds, for future work
 *  gallery       → in-site image gallery for photo posts
 *
 * The component is only ever mounted when playback has actually been
 * requested, so no third-party player loads on page load.
 */

export function VideoPlayer({
  project,
  autoPlay = true,
}: {
  project: VideoProject
  autoPlay?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Pause and release the file when the player unmounts (modal close).
  useEffect(() => {
    const el = videoRef.current
    return () => {
      if (el) {
        el.pause()
        el.removeAttribute('src')
        el.load()
      }
    }
  }, [])

  switch (project.sourceType) {
    case 'mp4':
    case 'hosted':
      return project.videoSrc ? (
        <video
          ref={videoRef}
          src={asset(project.videoSrc)}
          poster={asset(project.posterSrc)}
          controls
          autoPlay={autoPlay}
          playsInline
          preload="metadata"
          className="h-full w-full bg-ink object-contain"
          style={{ aspectRatio: project.aspectRatio ?? '9 / 16' }}
        >
          <track kind="captions" />
          Your browser does not support embedded video.
        </video>
      ) : (
        <EmbedFallback project={project} reason="This entry has no playable file attached yet." />
      )

    case 'tiktok':
      return <TikTokEmbed project={project} />

    case 'instagram':
      return <InstagramEmbed project={project} />

    case 'youtube':
      return (
        <iframe
          src={project.videoSrc}
          title={project.title}
          className="h-full w-full border-0 bg-ink"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )

    case 'vimeo':
      return (
        <iframe
          src={project.videoSrc}
          title={project.title}
          className="h-full w-full border-0 bg-ink"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )

    case 'gallery':
      return <ImageGallery project={project} />

    default:
      return <EmbedFallback project={project} reason="Unsupported source type." />
  }
}

/* ---------------------------------------------------------------- *
 *  TikTok official embed
 * ---------------------------------------------------------------- */

function TikTokEmbed({ project }: { project: VideoProject }) {
  const id = tiktokIdFromUrl(postUrl(project))
  const [state, setState] = useState<'loading' | 'ready' | 'blocked'>('loading')

  // If the iframe has not reported a load after a grace period, the platform
  // or the network has blocked it — show the honest fallback instead of a
  // permanently empty black box.
  useEffect(() => {
    if (state !== 'loading') return
    const t = window.setTimeout(() => setState((s) => (s === 'loading' ? 'blocked' : s)), 9000)
    return () => window.clearTimeout(t)
  }, [state])

  if (!id) {
    return <EmbedFallback project={project} reason="Could not read a post id from the link." />
  }

  if (state === 'blocked') {
    return (
      <EmbedFallback
        project={project}
        reason="TikTok’s embedded player could not load here — it may be restricted for this post, region or browser."
      />
    )
  }

  return (
    <div className="relative h-full w-full bg-ink">
      {state === 'loading' ? (
        <div className="absolute inset-0 grid place-items-center text-white/70">
          <div className="text-center">
            <CreativeOrnament
              name="asterisk"
              className="mx-auto h-8 w-8 text-bubblegum"
              style={{ animation: 'spin-slow 3.5s linear infinite' }}
            />
            <p className="eyebrow mt-4">Loading player</p>
          </div>
        </div>
      ) : null}
      <iframe
        key={id}
        src={`https://www.tiktok.com/player/v1/${id}?music_info=1&description=1&autoplay=1`}
        title={`${project.title} — video`}
        onLoad={() => setState('ready')}
        className="relative h-full w-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        scrolling="no"
      />
    </div>
  )
}

/* ---------------------------------------------------------------- *
 *  Instagram official embed
 * ---------------------------------------------------------------- */

function InstagramEmbed({ project }: { project: VideoProject }) {
  const code = instagramCodeFromUrl(postUrl(project))
  const [state, setState] = useState<'loading' | 'ready' | 'blocked'>('loading')

  useEffect(() => {
    if (state !== 'loading') return
    const t = window.setTimeout(() => setState((s) => (s === 'loading' ? 'blocked' : s)), 9000)
    return () => window.clearTimeout(t)
  }, [state])

  if (!code) {
    return <EmbedFallback project={project} reason="Could not read a post id from the link." />
  }

  if (state === 'blocked') {
    return (
      <EmbedFallback
        project={project}
        reason="Instagram’s embedded player could not load here — it may be restricted for this post, region or browser."
      />
    )
  }

  return (
    <div className="relative h-full w-full bg-ink">
      {state === 'loading' ? (
        <div className="absolute inset-0 grid place-items-center text-white/70">
          <div className="text-center">
            <CreativeOrnament
              name="asterisk"
              className="mx-auto h-8 w-8 text-bubblegum"
              style={{ animation: 'spin-slow 3.5s linear infinite' }}
            />
            <p className="eyebrow mt-4">Loading player</p>
          </div>
        </div>
      ) : null}
      <iframe
        key={code}
        src={`https://www.instagram.com/reel/${code}/embed/`}
        title={`${project.title} — Instagram reel`}
        onLoad={() => setState('ready')}
        className="relative h-full w-full border-0 bg-white"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        scrolling="no"
      />
    </div>
  )
}

/* ---------------------------------------------------------------- *
 *  Photo posts
 * ---------------------------------------------------------------- */

function ImageGallery({ project }: { project: VideoProject }) {
  const images = project.images ?? []
  const [index, setIndex] = useState(0)

  if (images.length === 0) {
    return (
      <EmbedFallback
        project={project}
        /* Owner note: add stills to `images` in creatorProjects.ts and they
           display here instead of this message. */
        reason="A photo post rather than a video — the stills live on the original post."
        kind="photo"
      />
    )
  }

  return (
    <div className="flex h-full w-full flex-col bg-ink">
      <div className="relative flex-1 overflow-hidden">
        <img
          src={images[index].src}
          alt={images[index].alt}
          className="h-full w-full object-contain"
        />
      </div>
      {images.length > 1 ? (
        <div className="flex items-center justify-center gap-2 bg-ink px-4 py-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === index ? 'bg-bubblegum' : 'bg-white/35 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

/* ---------------------------------------------------------------- *
 *  Honest fallback — never a fake thumbnail, always a real link out
 * ---------------------------------------------------------------- */

export function EmbedFallback({
  project,
  reason,
  kind = 'video',
}: {
  project: VideoProject
  reason: string
  kind?: 'video' | 'photo'
}) {
  return (
    <div className="paper-grain grid h-full w-full place-items-center bg-softpink px-6 py-12 text-center">
      <div className="max-w-[34ch]">
        <CreativeOrnament
          name={kind === 'photo' ? 'flower' : 'asterisk'}
          className="mx-auto mb-5 h-10 w-10 text-cherry/60"
          rotate={-10}
        />
        <p className="eyebrow text-cherry">{kind === 'photo' ? 'Photo post' : 'Playback blocked'}</p>
        <h3 className="mt-3 text-h3">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">{reason}</p>
        <a
          href={postUrl(project)}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-6 inline-flex items-center gap-2 border-b-2 border-cherry pb-1 text-[0.8125rem] font-bold tracking-[0.16em] text-cherry uppercase transition-colors hover:border-ink hover:text-ink"
        >
          View original post <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}
