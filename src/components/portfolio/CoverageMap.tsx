import { useMemo, useState } from 'react'
import {
  coverageCities,
  coverageNote,
  creatorProjects,
  type CoverageCity,
} from '../../data/creatorProjects'
import { useVideoModal } from '../video/VideoModal'
import { CreativeOrnament } from '../shared/CreativeOrnament'
import { asset } from '../../lib/asset'

/* ------------------------------------------------------------------ *
 *  Nanadly's Travel Journal
 *
 *  The coastline is real: Java and Madura, clipped from the Natural
 *  Earth 1:50m land polygons (public domain) to 109.30°–114.20°E and
 *  8.95°–6.45°S, then projected equirectangular into a 1000 × 510 frame.
 *  City markers sit at their true coordinates projected the same way,
 *  so the relative geography is accurate.
 *
 *  The dashed lines are a decorative journal flourish, NOT road routes —
 *  the caption under the map says so.
 * ------------------------------------------------------------------ */

const MAP_W = 1000
const MAP_H = 510.2

const JAVA =
  'M0.0 85.0 L21.2 83.7 L40.9 73.5 L58.6 80.1 L106.3 92.3 L129.8 95.1 L156.5 91.6 L183.4 90.8 L196.1 94.4 L208.4 99.7 L218.9 101.6 L229.9 101.5 L249.2 91.3 L262.0 72.6 L272.3 49.0 L280.4 24.5 L285.9 13.9 L293.2 4.6 L300.5 0.0 L344.1 0.0 L347.1 3.0 L378.4 44.7 L384.0 48.3 L416.8 50.9 L425.8 49.6 L445.8 41.2 L457.2 40.5 L478.3 50.8 L487.4 59.5 L497.5 66.0 L548.9 72.6 L568.8 90.5 L578.9 92.9 L614.8 90.7 L639.5 92.5 L661.1 97.2 L670.8 122.6 L678.8 148.6 L683.4 157.4 L704.5 166.3 L713.1 174.4 L710.8 200.3 L713.2 225.0 L757.9 246.5 L805.8 258.8 L856.7 260.0 L907.6 255.7 L933.9 250.5 L966.8 241.2 L973.6 241.4 L1000.0 253.1 L1000.0 443.3 L991.8 444.2 L947.0 432.3 L896.4 413.9 L806.8 374.8 L782.4 375.2 L759.0 380.1 L734.2 390.1 L708.5 397.2 L689.6 399.8 L670.6 397.9 L622.8 388.5 L574.5 382.4 L451.0 378.6 L416.0 369.7 L358.2 365.2 L312.3 357.5 L266.8 346.8 L150.7 294.0 L112.8 281.3 L0.0 256.9 Z'

const MADURA =
  'M927.5 133.7 L923.6 136.7 L889.0 135.0 L866.6 151.7 L851.2 156.8 L795.6 156.8 L789.0 154.6 L784.1 154.6 L781.0 158.0 L763.4 155.5 L706.9 140.7 L699.2 127.1 L707.9 112.5 L728.2 91.8 L768.9 87.8 L954.0 86.3 L974.2 104.1 L976.1 110.1 L935.8 122.2 L927.5 133.7 Z'

const home = coverageCities.find((c) => c.status === 'home') ?? coverageCities[0]

/** Gentle arc between two points, in map units. */
function arc(a: CoverageCity, b: CoverageCity) {
  const x1 = (a.x / 100) * MAP_W
  const y1 = (a.y / 100) * MAP_H
  const x2 = (b.x / 100) * MAP_W
  const y2 = (b.y / 100) * MAP_H
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  // Push the control point perpendicular to the line for a hand-drawn bow.
  const curve = Math.min(len * 0.22, 60)
  return `M${x1} ${y1} Q${mx - (dy / len) * curve} ${my + (dx / len) * curve} ${x2} ${y2}`
}

export function CoverageMap() {
  const [selectedId, setSelectedId] = useState(home.id)
  const { open } = useVideoModal()

  const selected = coverageCities.find((c) => c.id === selectedId) ?? home

  /** Works explicitly tagged to the selected city. Never inferred. */
  const cityWorks = useMemo(
    () => creatorProjects.filter((p) => p.city === selected.id),
    [selected.id],
  )

  return (
    <div>
      <div className="paper-grain relative overflow-hidden border border-ink/10 bg-[#FFFCFA]">
        <div className="relative" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Map of Central and East Java showing Madiun as the home base, with Ponorogo, Solo, Yogyakarta, Malang and Surabaya within regular travelling distance."
          >
            {/* Land */}
            <g>
              <path d={JAVA} fill="var(--color-softpink)" />
              <path d={MADURA} fill="var(--color-softpink)" />
              <path
                d={JAVA}
                fill="none"
                stroke="var(--color-cherry)"
                strokeWidth="1.6"
                strokeOpacity="0.35"
              />
              <path
                d={MADURA}
                fill="none"
                stroke="var(--color-cherry)"
                strokeWidth="1.6"
                strokeOpacity="0.35"
              />
            </g>

            {/* Decorative journal flourishes — not routes */}
            <g aria-hidden="true">
              {coverageCities
                .filter((c) => c.id !== home.id)
                .map((c) => (
                  <path
                    key={c.id}
                    d={arc(home, c)}
                    fill="none"
                    stroke="var(--color-cherry)"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                    strokeOpacity={selectedId === c.id ? 0.85 : 0.3}
                    className="transition-[stroke-opacity] duration-500"
                  />
                ))}
            </g>

            {/* Handwritten travel accents */}
            <g aria-hidden="true" fill="var(--color-cherry)" opacity="0.45">
              <text
                x="120"
                y="430"
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '26px',
                }}
              >
                Indian Ocean
              </text>
              <text
                x="430"
                y="40"
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '26px',
                }}
              >
                Java Sea
              </text>
            </g>

            {/* Compass */}
            <g aria-hidden="true" transform="translate(940 420)" opacity="0.5">
              <circle r="26" fill="none" stroke="var(--color-cherry)" strokeWidth="1.5" />
              <path d="M0 -20 L6 4 L0 -1 L-6 4 Z" fill="var(--color-cherry)" />
              <text
                x="0"
                y="-26"
                textAnchor="middle"
                fill="var(--color-cherry)"
                style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700 }}
              >
                N
              </text>
            </g>
          </svg>

          {/* Markers as real buttons — keyboard and touch friendly */}
          {coverageCities.map((city) => {
            const isHome = city.status === 'home'
            const isSelected = city.id === selectedId
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => setSelectedId(city.id)}
                onMouseEnter={() => setSelectedId(city.id)}
                onFocus={() => setSelectedId(city.id)}
                aria-pressed={isSelected}
                className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${city.x}%`, top: `${city.y}%` }}
              >
                <span className="sr-only">
                  {city.name} — {city.note}
                </span>

                {isHome ? (
                  /* Custom home pin */
                  <span aria-hidden="true" className="relative block">
                    <svg
                      viewBox="0 0 24 32"
                      className={`h-8 w-6 drop-shadow-[0_3px_5px_rgba(35,31,32,.3)] transition-transform duration-300 ${
                        isSelected ? 'scale-110' : 'group-hover:scale-110'
                      }`}
                    >
                      <path
                        d="M12 0C5.9 0 1 4.8 1 10.7 1 18.6 12 32 12 32s11-13.4 11-21.3C23 4.8 18.1 0 12 0Z"
                        fill="var(--color-cherry)"
                      />
                      <g
                        stroke="#fff"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        transform="translate(12 11)"
                      >
                        <path d="M0 -5v10M-4.3 -2.5 4.3 2.5M4.3 -2.5-4.3 2.5" />
                      </g>
                    </svg>
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={`block h-3.5 w-3.5 rounded-full border-2 border-cherry transition-all duration-300 ${
                      isSelected
                        ? 'scale-125 bg-cherry'
                        : 'bg-paper group-hover:scale-125 group-hover:bg-cherry/40'
                    }`}
                  />
                )}

                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 -translate-y-1/2 text-[0.625rem] font-bold tracking-[0.1em] whitespace-nowrap uppercase transition-colors duration-300 sm:text-xs ${
                    city.align === 'left' ? 'right-full mr-1' : 'left-full ml-1'
                  } ${isSelected ? 'text-cherry' : 'text-ink/60'}`}
                >
                  {city.name}
                </span>
              </button>
            )
          })}

          <CreativeOrnament
            name="flower"
            className="absolute top-4 right-4 h-8 w-8 text-bubblegum sm:h-11 sm:w-11"
            rotate={-12}
          />
        </div>
      </div>

      {/* Selected city panel */}
      <div className="mt-5 flex flex-col gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-start sm:justify-between">
        <div aria-live="polite" className="min-h-[3.5rem]">
          <p className="eyebrow text-cherry">
            {selected.status === 'home' ? 'Home base' : 'Within reach'}
          </p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight">{selected.name}</p>
          <p className="mt-1 max-w-[38ch] text-sm text-ink/60">{selected.note}</p>
        </div>

        {cityWorks.length > 0 ? (
          <div className="sm:text-right">
            <p className="eyebrow mb-2.5 text-ink/45">
              {cityWorks.length} tagged {cityWorks.length === 1 ? 'work' : 'works'}
            </p>
            <div className="flex gap-2 sm:justify-end">
              {cityWorks.slice(0, 4).map((work) => (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => open(work)}
                  className="group relative h-20 w-[3.4rem] overflow-hidden bg-softpink transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="sr-only">Play {work.title}</span>
                  {work.posterSrc ? (
                    <img
                      src={asset(work.posterSrc)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/0"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink/45">
        Dashed lines are a decorative journal flourish, not travel routes. {coverageNote}
      </p>
    </div>
  )
}
