import { useReducedMotion } from 'motion/react'
import type { ClientMetric, ClientPerformance } from '../../data/clientPerformance'
import { CountUp } from '../motion/CountUp'
import { useInViewRepeat } from '../motion/InView'
import { CreativeOrnament } from '../shared/CreativeOrnament'

/**
 * One chart per client, and one bar group per metric.
 *
 *  • Real before-and-after values get two bars on a shared scale, with
 *    both raw numbers printed next to them.
 *  • A supplied percentage with no absolute values gets an indexed
 *    chart whose baseline is labelled 100 — so no starting or ending
 *    count is ever implied, let alone invented.
 *  • A single supplied figure is shown as a figure, not as a bar that
 *    would need a second value to mean anything.
 *
 * Bars grow from their baseline when the card enters the viewport and
 * reset when it leaves, so scrolling back replays them. The hook behind
 * that keeps a gap between its enter and leave thresholds, which stops
 * small scroll movements from making the chart flicker.
 */
export function PerformanceChart({ client }: { client: ClientPerformance }) {
  const { ref, inView } = useInViewRepeat<HTMLDivElement>(0.3)

  return (
    <div
      ref={ref}
      className="relative flex h-full flex-col border-2 border-ink bg-paper p-6 transition-shadow duration-500 hover:shadow-[0_26px_50px_-30px_rgba(35,31,32,.55)] sm:p-7"
    >
      <CreativeOrnament
        name="sparkle"
        className="absolute top-5 right-5 hidden h-5 w-5 text-bubblegum sm:block"
        rotate={12}
      />

      <header className="border-b border-ink/12 pb-4">
        <h3 className="pr-8 font-display text-[1.375rem] leading-tight font-extrabold tracking-[-0.03em] text-ink">
          {client.brand}
        </h3>
        <p className="mt-1 text-xs tracking-[0.12em] text-ink/65 uppercase">{client.industry}</p>
      </header>

      <div className="mt-6 flex flex-1 flex-col gap-7">
        {client.metrics.map((metric) => (
          <Metric key={metric.label} metric={metric} inView={inView} />
        ))}
      </div>
    </div>
  )
}

function Metric({ metric, inView }: { metric: ClientMetric; inView: boolean }) {
  if (metric.kind === 'total') {
    return (
      <div>
        <p className="text-xs font-semibold tracking-[0.1em] text-ink/70 uppercase">
          {metric.label}
        </p>
        <p className="mt-2 font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-extrabold tracking-[-0.045em] text-cherry tabular-nums">
          {metric.display}
        </p>
        {metric.period ? <p className="mt-1.5 text-xs text-ink/65">{metric.period}</p> : null}
      </div>
    )
  }

  if (metric.kind === 'growth') {
    /* Indexed against a baseline of 100. The baseline bar is labelled so
       nobody can read the second bar as a raw view or follower count. */
    const index = 100 + metric.percent
    const max = Math.max(index, 100)
    return (
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.1em] text-ink/70 uppercase">
            {metric.label}
          </p>
          <p className="font-display text-lg font-extrabold text-cherry tabular-nums">
            {metric.display}
          </p>
        </div>
        <div className="mt-3 space-y-2">
          <Bar
            label="Baseline = 100"
            widthPercent={(100 / max) * 100}
            inView={inView}
            tone="muted"
            value="100"
          />
          <Bar
            label="After"
            widthPercent={(index / max) * 100}
            inView={inView}
            tone="cherry"
            value={`${index.toLocaleString('en-GB', { maximumFractionDigits: 1 })} index`}
            delay={0.12}
          />
        </div>
        {metric.period ? <p className="mt-2 text-xs text-ink/65">{metric.period}</p> : null}
      </div>
    )
  }

  const max = Math.max(metric.before, metric.after, 1)
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-semibold tracking-[0.1em] text-ink/70 uppercase">
          {metric.label}
        </p>
        {metric.growth ? (
          <p className="font-display text-lg font-extrabold text-cherry tabular-nums">
            {metric.growth}
          </p>
        ) : null}
      </div>
      <div className="mt-3 space-y-2">
        <Bar
          label="Before"
          widthPercent={(metric.before / max) * 100}
          inView={inView}
          tone="muted"
          value={metric.beforeLabel}
        />
        <Bar
          label="After"
          widthPercent={(metric.after / max) * 100}
          inView={inView}
          tone="cherry"
          value={metric.afterLabel}
          delay={0.12}
        />
      </div>
      {metric.period ? <p className="mt-2 text-xs text-ink/65">{metric.period}</p> : null}
    </div>
  )
}

function Bar({
  label,
  value,
  widthPercent,
  inView,
  tone,
  delay = 0,
}: {
  label: string
  value: string
  widthPercent: number
  inView: boolean
  tone: 'cherry' | 'muted'
  delay?: number
}) {
  const reduced = useReducedMotion()
  /* A zero-value bar still needs to be visible as a bar, so it keeps a
     hairline width. The printed value is what carries the number. */
  const target = Math.max(widthPercent, 1.5)
  const width = reduced || inView ? `${target}%` : '0%'

  return (
    <div className="group/bar flex items-center gap-3" title={`${label}: ${value}`}>
      <span className="w-[3.75rem] shrink-0 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink/65 uppercase">
        {label}
      </span>
      <span className="relative h-7 flex-1 overflow-hidden bg-softpink">
        <span
          className={`absolute inset-y-0 left-0 ${
            tone === 'cherry' ? 'bg-cherry' : 'bg-bubblegum'
          }`}
          style={{
            width,
            transition: reduced
              ? 'none'
              : `width 1.05s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
          }}
        />
        <span
          className={`absolute inset-y-0 right-2 flex items-center font-display text-xs font-bold tabular-nums ${
            tone === 'cherry' ? 'text-ink' : 'text-ink/70'
          }`}
        >
          {value}
        </span>
      </span>
    </div>
  )
}

/** The audience strip's animated figure. */
export function StatFigure({
  to,
  decimals,
  prefix,
  suffix,
  className,
}: {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  return (
    <CountUp to={to} decimals={decimals} prefix={prefix} suffix={suffix} className={className} />
  )
}
