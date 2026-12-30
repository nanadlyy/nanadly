import { Link } from 'react-router-dom'
import type { CaseStudy } from '../../data/creativeDirectorProjects'
import { CreativeOrnament } from '../shared/CreativeOrnament'

export function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const headline = study.results[0]

  return (
    <Link
      to={`/creative-director/${study.slug}`}
      className="group relative block border-t-2 border-ink/90 py-8 transition-colors duration-500 hover:border-cherry"
    >
      <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-10">
        <span className="font-display text-xs font-bold text-cherry tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div>
          <h3 className="text-[clamp(1.75rem,4.5vw,3.25rem)] leading-[0.95] transition-colors duration-500 group-hover:text-cherry">
            {study.brand}
          </h3>
          <p className="mt-2 text-sm text-ink/55">{study.discipline}</p>
        </div>

        <div className="flex items-end gap-6 md:justify-end">
          {headline ? (
            <div className="text-right">
              <span className="block font-display text-[clamp(1.75rem,4vw,3rem)] leading-none font-extrabold tracking-[-0.05em] text-cherry tabular-nums">
                {headline.value}
              </span>
              <span className="mt-1.5 block text-[0.6875rem] font-bold tracking-[0.16em] text-ink/60 uppercase">
                {headline.label}
              </span>
            </div>
          ) : null}
          <span
            aria-hidden="true"
            className="hidden text-2xl text-ink/30 transition-all duration-500 group-hover:translate-x-1 group-hover:text-cherry md:block"
          >
            →
          </span>
        </div>
      </div>

      <CreativeOrnament
        name="sparkle"
        className="absolute -top-3 right-0 h-5 w-5 text-bubblegum opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        rotate={12}
      />
    </Link>
  )
}
