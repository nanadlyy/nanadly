import { useEffect, useState } from 'react'

/**
 * Fetches the *authentic* poster frame for a TikTok post through TikTok's
 * public oEmbed endpoint. No scraping, no private API: this is the same
 * endpoint the official embed script uses.
 *
 * It is called lazily (only once a card scrolls into view) and the result is
 * cached in memory for the session. If the request is blocked — ad blockers,
 * offline, CORS, or a removed post — we resolve to `null` and the card falls
 * back to its clean typographic placeholder. We never substitute an invented
 * image.
 *
 * Set ENABLE_OEMBED_THUMBNAILS to false to switch this off entirely and rely
 * only on owner-supplied posterSrc files.
 */

/**
 * NOTE (checked 2026-12-29): TikTok's oEmbed response for these posts no
 * longer includes a `thumbnail_url` field, so this lookup currently returns
 * nothing and every card falls back to its designed placeholder. It is left
 * here, switched OFF, because the field has come and gone before — flip this
 * to `true` to try again. The reliable route to real poster frames is to drop
 * owner-supplied images into /public/assets/thumbnails/ and set `posterSrc`.
 */
export const ENABLE_OEMBED_THUMBNAILS = false

type CacheEntry = { status: 'loading' | 'done'; url: string | null }
const cache = new Map<string, CacheEntry>()
const listeners = new Map<string, Set<() => void>>()

function notify(key: string) {
  listeners.get(key)?.forEach((fn) => fn())
}

async function load(url: string) {
  cache.set(url, { status: 'loading', url: null })
  try {
    const res = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`)
    if (!res.ok) throw new Error(String(res.status))
    const data = (await res.json()) as { thumbnail_url?: string }
    cache.set(url, { status: 'done', url: data.thumbnail_url ?? null })
  } catch {
    cache.set(url, { status: 'done', url: null })
  }
  notify(url)
}

export function useTikTokThumbnail(originalUrl: string, active: boolean): string | null {
  const [, force] = useState(0)

  useEffect(() => {
    if (!active || !ENABLE_OEMBED_THUMBNAILS) return
    if (!/tiktok\.com/.test(originalUrl)) return

    const rerender = () => force((n) => n + 1)
    let set = listeners.get(originalUrl)
    if (!set) {
      set = new Set()
      listeners.set(originalUrl, set)
    }
    set.add(rerender)

    if (!cache.has(originalUrl)) void load(originalUrl)

    return () => {
      set?.delete(rerender)
    }
  }, [originalUrl, active])

  return cache.get(originalUrl)?.url ?? null
}
