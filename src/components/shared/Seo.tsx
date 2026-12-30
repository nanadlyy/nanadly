import { useEffect } from 'react'

type SeoProps = {
  title: string
  description: string
  /** Absolute or root-relative path to the social sharing image. */
  image?: string
  path?: string
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Per-route title, description, canonical and Open Graph tags. */
export function Seo({ title, description, image = '/assets/og-default.svg', path }: SeoProps) {
  useEffect(() => {
    document.title = title

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    /* Social crawlers need an absolute URL, and under a project-page base the
       stored path needs that base put back on it first. */
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    const imageUrl = image.startsWith('http')
      ? image
      : `${window.location.origin}${base}${image}`
    setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl)

    const url = `${window.location.origin}${base}${path ?? window.location.pathname.slice(base.length)}`
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, image, path])

  return null
}
