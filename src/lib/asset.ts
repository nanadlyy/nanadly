/**
 * Resolves a root-relative asset path against the app's deploy base.
 *
 * Data files store paths such as `/assets/thumbnails/x.webp`. Vite rewrites
 * only the paths it can see in HTML, CSS and imported modules — strings held
 * in data are untouched — so under a project-page base like `/nanadly/` every
 * such path would 404. This puts the base back on, once, at render time.
 *
 * Paths that are already absolute URLs, data URIs or base-prefixed are
 * returned unchanged, so it is safe to call more than once.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

export function asset(path: string): string
export function asset(path: string | undefined): string | undefined
export function asset(path: string | null): string | null
export function asset(path: string | null | undefined): string | null | undefined
export function asset(path: string | null | undefined): string | null | undefined {
  if (!path) return path
  if (!path.startsWith('/')) return path
  if (BASE && path.startsWith(`${BASE}/`)) return path
  return `${BASE}${path}`
}
