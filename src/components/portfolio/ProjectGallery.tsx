import { useEffect, useMemo, useRef, useState } from 'react'
import {
  creatorCategories,
  sortByViews,
  viewsToNumber,
  type CreatorCategoryId,
  type VideoProject,
} from '../../data/creatorProjects'
import { VideoCard } from '../video/VideoCard'
import { CreativeOrnament } from '../shared/CreativeOrnament'

type FilterId = CreatorCategoryId | 'all'
type SortId = 'curated' | 'views'

const PAGE_SIZE = 16

/**
 * The complete, filterable gallery.
 *
 * The database is large, so the grid pages in rather than mounting every
 * card at once, and no video player is created until a card is opened.
 * Every project stays reachable: a filter narrows the list, Load More
 * walks the rest of it, and search looks across the whole database.
 */
export function ProjectGallery({ projects }: { projects: VideoProject[] }) {
  const [active, setActive] = useState<FilterId>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortId>('curated')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const gridTop = useRef<HTMLDivElement>(null)

  const counts = useMemo(() => {
    const map: Partial<Record<FilterId, number>> = { all: projects.length }
    for (const p of projects) {
      for (const c of p.categories ?? []) map[c] = (map[c] ?? 0) + 1
    }
    return map
  }, [projects])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = active === 'all' ? projects : projects.filter((p) => p.categories?.includes(active))
    if (q) list = list.filter((p) => p.title.toLowerCase().includes(q))
    return sort === 'views' ? sortByViews(list) : list
  }, [projects, active, query, sort])

  // A narrower list should never leave the reader stranded on page 4.
  useEffect(() => setLimit(PAGE_SIZE), [active, query, sort])

  const shown = visible.slice(0, limit)
  const remaining = visible.length - shown.length
  const activeCategory = creatorCategories.find((c) => c.id === active)

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-[4.25rem] z-30 -mx-gutter mb-8 bg-paper/92 px-gutter py-3 backdrop-blur-md">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-xs">
            <span className="sr-only">Search projects by name</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by project name"
              className="w-full border-b-2 border-ink/15 bg-transparent py-2 pr-8 pl-0 text-sm text-ink placeholder:text-ink/65 focus:border-cherry focus:outline-none"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-1 text-ink/65"
            >
              ⌕
            </span>
          </label>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-ink/65">Sort</span>
            <div className="flex overflow-hidden border border-ink/15">
              {(
                [
                  ['curated', 'Curated'],
                  ['views', 'Most viewed'],
                ] as [SortId, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSort(id)}
                  aria-pressed={sort === id}
                  className={`px-3 py-1.5 font-semibold tracking-[0.1em] uppercase transition-colors ${
                    sort === id ? 'bg-ink text-paper' : 'text-ink/70 hover:text-cherry'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="scrollbar-none -mx-gutter mt-3 flex gap-2 overflow-x-auto px-gutter pb-1">
          {creatorCategories.map((cat) => {
            const isActive = cat.id === active
            const count = counts[cat.id as FilterId] ?? 0
            if (cat.id !== 'all' && count === 0) return null
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id as FilterId)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.75rem] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-cherry bg-cherry text-white'
                    : 'border-ink/15 text-ink/70 hover:border-cherry hover:text-cherry'
                }`}
              >
                {cat.short ?? cat.label}
                <span className={`ml-1.5 tabular-nums ${isActive ? 'text-white/70' : 'text-ink/65'}`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {activeCategory?.blurb && !query ? (
        <p className="mb-6 max-w-[48ch] font-editorial text-lg text-ink/70 italic">
          {activeCategory.blurb}
        </p>
      ) : null}

      <div ref={gridTop} />

      {shown.length === 0 ? (
        <div className="border border-dashed border-ink/20 px-6 py-16 text-center">
          <CreativeOrnament name="asterisk" className="mx-auto h-8 w-8 text-cherry/50" />
          <p className="mt-4 text-sm text-ink/70">
            Nothing matches “{query}”. Try a shorter word, or clear the search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActive('all')
            }}
            className="mt-4 border-b-2 border-cherry pb-0.5 text-xs font-bold tracking-[0.16em] text-cherry uppercase"
          >
            Show everything
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((project, i) => (
            <li key={project.id}>
              <VideoCard project={project} index={i} eager={i < 4} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex flex-col items-center gap-3">
        {remaining > 0 ? (
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="border-2 border-ink px-7 py-3 text-xs font-bold tracking-[0.18em] uppercase transition-colors hover:border-cherry hover:bg-cherry hover:text-white"
          >
            Load {Math.min(remaining, PAGE_SIZE)} more
          </button>
        ) : null}
        <p className="text-xs text-ink/65 tabular-nums">
          Showing {shown.length} of {visible.length}
          {visible.length !== projects.length ? ` (${projects.length} in total)` : ''}
        </p>
      </div>
    </div>
  )
}

/** Count of works that carry a supplied view figure. */
export function countWithViews(projects: VideoProject[]): number {
  return projects.filter((p) => viewsToNumber(p.views) !== null).length
}
