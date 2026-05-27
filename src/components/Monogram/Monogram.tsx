import './Monogram.css'

type Variant = 'a' | 'b' | 'c' | 'd'

export function Monogram({
  initials,
  variant = 'a',
  size = 240,
}: {
  initials: string
  variant?: Variant
  size?: number
}) {
  const id = `mono-${initials}-${variant}`
  return (
    <svg
      className={`monogram monogram--${variant}`}
      viewBox="0 0 240 300"
      width={size}
      height={(size * 300) / 240}
      role="img"
      aria-label={`Monogram for ${initials}`}
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE8DD" />
          <stop offset="100%" stopColor="#E0D9C7" />
        </linearGradient>
        <pattern
          id={`${id}-grain`}
          x="0"
          y="0"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <rect width="6" height="6" fill="transparent" />
          <circle cx="1" cy="1" r="0.3" fill="#1C1F25" opacity="0.10" />
          <circle cx="4" cy="3" r="0.25" fill="#1C1F25" opacity="0.08" />
          <circle cx="2" cy="5" r="0.2" fill="#1C1F25" opacity="0.06" />
        </pattern>
      </defs>

      <rect width="240" height="300" fill={`url(#${id}-grad)`} />
      <rect width="240" height="300" fill={`url(#${id}-grain)`} />

      {variant === 'a' && <FrameA />}
      {variant === 'b' && <FrameB />}
      {variant === 'c' && <FrameC />}
      {variant === 'd' && <FrameD />}

      <text
        x="50%"
        y="64%"
        textAnchor="middle"
        fontFamily="Spectral, Georgia, serif"
        fontWeight="300"
        fontSize="96"
        fill="#1C1F25"
        letterSpacing="0.02em"
      >
        {initials}
      </text>

      <text
        x="50%"
        y="86%"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9"
        fill="#5A5B5E"
        letterSpacing="0.32em"
      >
        S · R
      </text>
    </svg>
  )
}

function FrameA() {
  return (
    <>
      <rect x="14" y="14" width="212" height="272" fill="none" stroke="#C9C3B6" strokeWidth="1" />
      <line x1="14" y1="46" x2="226" y2="46" stroke="#C9C3B6" strokeWidth="1" />
      <line x1="14" y1="254" x2="226" y2="254" stroke="#C9C3B6" strokeWidth="1" />
      <circle cx="206" cy="30" r="2.4" fill="#7A5A2E" />
    </>
  )
}

function FrameB() {
  return (
    <>
      <line x1="20" y1="40" x2="40" y2="40" stroke="#1C1F25" strokeWidth="1" />
      <line x1="200" y1="40" x2="220" y2="40" stroke="#1C1F25" strokeWidth="1" />
      <line x1="20" y1="260" x2="220" y2="260" stroke="#C9C3B6" strokeWidth="1" />
      <line x1="20" y1="265" x2="220" y2="265" stroke="#C9C3B6" strokeWidth="1" />
    </>
  )
}

function FrameC() {
  return (
    <>
      <rect x="22" y="22" width="196" height="256" fill="none" stroke="#C9C3B6" strokeWidth="1" />
      <rect x="28" y="28" width="184" height="244" fill="none" stroke="#C9C3B6" strokeWidth="0.5" strokeDasharray="3 4" />
      <circle cx="120" cy="48" r="3" fill="none" stroke="#7A5A2E" strokeWidth="1" />
    </>
  )
}

function FrameD() {
  return (
    <>
      <line x1="60" y1="40" x2="180" y2="40" stroke="#1C1F25" strokeWidth="1" />
      <line x1="60" y1="260" x2="180" y2="260" stroke="#1C1F25" strokeWidth="1" />
      <text x="50%" y="38" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="0.3em" fill="#5A5B5E">
        ESTABLISHED 1994
      </text>
    </>
  )
}
