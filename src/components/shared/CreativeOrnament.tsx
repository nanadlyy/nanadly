import type { CSSProperties } from 'react'

export type OrnamentName =
  | 'asterisk'
  | 'sparkle'
  | 'flower'
  | 'circle'
  | 'underline'
  | 'arrow'
  | 'blob'
  | 'squiggle'
  | 'star'
  | 'cutout'

type Props = {
  name: OrnamentName
  className?: string
  /** Adds a slow floating drift. Ignored under prefers-reduced-motion. */
  float?: boolean
  /** Base rotation in degrees. */
  rotate?: number
  style?: CSSProperties
  title?: string
}

const paths: Record<OrnamentName, { viewBox: string; node: React.ReactNode }> = {
  asterisk: {
    viewBox: '0 0 100 100',
    node: (
      <g
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M50 8c-1.5 13 .5 26 0 39 1-13 2-26 0-39Z" fill="currentColor" stroke="none" />
        <path d="M50 10v80" />
        <path d="M15 28c12 9 24 19 36 28" />
        <path d="M85 28c-12 9-24 19-36 28" />
        <path d="M12 72c13-4 26-9 39-14" />
        <path d="M88 72c-13-4-26-9-39-14" />
      </g>
    ),
  },
  sparkle: {
    viewBox: '0 0 100 100',
    node: (
      <path
        d="M50 2c3 24 10 38 24 44 2 1 2 3 0 4-14 6-21 20-24 44-3-24-10-38-24-44-2-1-2-3 0-4C40 40 47 26 50 2Z"
        fill="currentColor"
      />
    ),
  },
  flower: {
    viewBox: '0 0 100 100',
    node: (
      <g fill="currentColor">
        <path d="M50 6c9 0 15 10 13 22 9-8 21-7 25 1 4 9-4 18-16 20 12 3 19 12 15 20-4 9-16 10-25 2 2 12-4 23-12 23s-14-11-12-23c-9 8-21 7-25-2-4-8 3-17 15-20-12-2-20-11-16-20 4-8 16-9 25-1C35 16 41 6 50 6Z" />
        <circle cx="50" cy="51" r="9" fill="var(--color-paper)" />
      </g>
    ),
  },
  circle: {
    viewBox: '0 0 200 110',
    node: (
      <path
        d="M103 7C58 4 14 23 8 53c-6 29 34 51 88 50 47-1 93-19 96-46C195 29 155 9 106 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    ),
  },
  underline: {
    viewBox: '0 0 300 24',
    node: (
      <path
        d="M4 16c52-9 104-13 156-10 47 3 94 9 136 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    ),
  },
  arrow: {
    viewBox: '0 0 160 90',
    node: (
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M6 70C30 24 78 4 146 20" />
        <path d="M124 6c9 5 17 9 24 13-6 7-12 14-17 22" />
      </g>
    ),
  },
  blob: {
    viewBox: '0 0 200 200',
    node: (
      <path
        d="M158 38c20 22 25 58 12 85-13 28-45 46-76 44-31-1-61-22-70-50-9-27 2-61 25-82C72 14 108 6 131 13c10 3 17 13 27 25Z"
        fill="currentColor"
      />
    ),
  },
  squiggle: {
    viewBox: '0 0 300 40',
    node: (
      <path
        d="M4 24c18-22 36-22 54 0s36 22 54 0 36-22 54 0 36 22 54 0 36-22 54 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ),
  },
  star: {
    viewBox: '0 0 100 100',
    node: (
      <path
        d="M50 4l11 30 32 1-25 20 9 31-27-19-27 19 9-31L7 35l32-1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    ),
  },
  cutout: {
    viewBox: '0 0 200 200',
    node: (
      <path d="M12 20l176-12-9 62 21 112-96 10L8 178l18-74Z" fill="currentColor" />
    ),
  },
}

/**
 * Hand-drawn decorative mark. Purely decorative: always aria-hidden,
 * never interactive, and always pointer-events-none so it can sit over
 * typography or video without blocking either.
 */
export function CreativeOrnament({ name, className, float, rotate = 0, style }: Props) {
  const { viewBox, node } = paths[name]

  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className ?? ''}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        ...(float
          ? {
              ['--drift-rot' as string]: `${rotate}deg`,
              animation: 'drift 7s var(--ease-editorial) infinite',
              transform: undefined,
            }
          : null),
        ...style,
      }}
    >
      {node}
    </svg>
  )
}

/** Rotating circular stamp of text — used as a seal / sticker. */
export function CreativeStamp({
  text = 'the art of creating ✳ nanadly ✳ ',
  className,
}: {
  text?: string
  className?: string
}) {
  const chars = text.split('')
  const radius = 40

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${className ?? ''}`}
      style={{ animation: 'spin-slow 24s linear infinite' }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
        {chars.map((char, i) => {
          const angle = (i / chars.length) * 360
          return (
            <text
              key={i}
              x="50"
              y={50 - radius}
              textAnchor="middle"
              fill="currentColor"
              style={{
                fontSize: '8.5px',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
              transform={`rotate(${angle} 50 50)`}
            >
              {char}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
