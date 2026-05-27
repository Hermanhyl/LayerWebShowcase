import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import './HeroImage.css'

export function HeroImage({
  src,
  alt = '',
  children,
  height = 'full',
}: {
  src?: string
  alt?: string
  children?: ReactNode
  height?: 'full' | 'half'
}) {
  const reduced = useReducedMotion()

  return (
    <section className={`hero hero--${height}`} aria-label={alt || undefined}>
      <motion.div
        className="hero__media"
        initial={reduced ? { scale: 1 } : { scale: 1.02, opacity: 0 }}
        animate={
          reduced
            ? { opacity: 1 }
            : {
                scale: [1.02, 1.0, 1.025, 1.0],
                opacity: 1,
                transition: {
                  opacity: { duration: 1.6, ease: [0.22, 0.61, 0.36, 1] },
                  scale: { duration: 28, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
                },
              }
        }
      >
        {src ? (
          <img className="hero__img" src={src} alt={alt} />
        ) : (
          <Placeholder />
        )}
      </motion.div>

      <div className="hero__overlay" aria-hidden />
      <div className="hero__grain" aria-hidden />

      <div className="hero__content shell">
        {children}
      </div>

      <motion.span
        className="hero__rule"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1, transition: { duration: 1.4, delay: 0.6, ease: [0.22, 0.61, 0.36, 1] } }}
        style={{ transformOrigin: 'left center' }}
        aria-hidden
      />
    </section>
  )
}

function Placeholder() {
  return (
    <svg
      className="hero__placeholder"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="hero-base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14151A" />
          <stop offset="55%" stopColor="#0E0F12" />
          <stop offset="100%" stopColor="#08090B" />
        </linearGradient>
        <radialGradient id="hero-lamp" cx="0.72" cy="0.18" r="0.55">
          <stop offset="0%" stopColor="#3A2E1C" stopOpacity="0.55" />
          <stop offset="40%" stopColor="#1F1813" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0E0F12" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1814" />
          <stop offset="100%" stopColor="#0F0E0C" />
        </linearGradient>
        <linearGradient id="hero-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(184,148,90,0)" />
          <stop offset="100%" stopColor="rgba(184,148,90,0.06)" />
        </linearGradient>
      </defs>

      <rect width="1600" height="1000" fill="url(#hero-base)" />

      {/* Wood-panel suggestion — slim vertical bands of subtly different dark warmth */}
      <g opacity="0.85">
        <rect x="940" y="0" width="220" height="1000" fill="url(#hero-panel)" />
        <rect x="1160" y="0" width="180" height="1000" fill="#100E0B" opacity="0.6" />
        <rect x="1340" y="0" width="200" height="1000" fill="#15120E" opacity="0.55" />
        {/* Hairline rails between panels */}
        <line x1="940" y1="0" x2="940" y2="1000" stroke="#252119" strokeWidth="1" />
        <line x1="1160" y1="0" x2="1160" y2="1000" stroke="#1F1B14" strokeWidth="1" />
        <line x1="1340" y1="0" x2="1340" y2="1000" stroke="#252119" strokeWidth="1" />
      </g>

      {/* Lamp glow */}
      <rect width="1600" height="1000" fill="url(#hero-lamp)" />

      {/* Subtle architectural element — picture-rail brass hairline near the top */}
      <line x1="0" y1="170" x2="1600" y2="170" stroke="#3A2E1C" strokeWidth="1" opacity="0.6" />
      <line x1="0" y1="172" x2="1600" y2="172" stroke="#B8945A" strokeWidth="0.5" opacity="0.35" />

      {/* Floor wash near the bottom */}
      <rect x="0" y="640" width="1600" height="360" fill="url(#hero-floor)" />

      {/* Distant interior detail — a faint window-jamb suggestion */}
      <rect x="120" y="240" width="2" height="520" fill="#1F1D18" opacity="0.65" />
      <rect x="118" y="240" width="6" height="6" fill="#2A2419" opacity="0.4" />
      <rect x="118" y="756" width="6" height="6" fill="#2A2419" opacity="0.4" />
    </svg>
  )
}
