import { motion, type Variants } from 'framer-motion'
import { easeQuiet } from '../../lib/motion'
import './Logo.css'

type Mode = 'mark' | 'lockup'
type Tone = 'brass' | 'bone' | 'ink'

const toneMap: Record<Tone, { letter: string; dot: string; rule: string }> = {
  brass: { letter: '#B8945A', dot: '#B8945A', rule: '#B8945A' },
  bone:  { letter: '#E8E2D2', dot: '#B8945A', rule: '#E8E2D2' },
  ink:   { letter: '#0E0F12', dot: '#B8945A', rule: '#0E0F12' },
}

export function Logo({
  mode = 'mark',
  tone = 'brass',
  size = 28,
  animate = false,
  title = 'Söderqvist & Reuther',
}: {
  mode?: Mode
  tone?: Tone
  size?: number
  animate?: boolean
  title?: string
}) {
  if (mode === 'lockup') return <Lockup tone={tone} size={size} animate={animate} title={title} />
  return <Mark tone={tone} size={size} animate={animate} title={title} />
}

function Mark({ tone, size, animate, title }: { tone: Tone; size: number; animate: boolean; title: string }) {
  const c = toneMap[tone]
  return (
    <svg
      className={`logo logo--mark logo--${tone}`}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <Glyphs color={c.letter} dot={c.dot} animate={animate} />
    </svg>
  )
}

function Lockup({ tone, size, animate, title }: { tone: Tone; size: number; animate: boolean; title: string }) {
  const c = toneMap[tone]
  const h = size
  const markW = h
  return (
    <span className={`logo logo--lockup logo--${tone}`} role="img" aria-label={title}>
      <svg
        className="logo__svg"
        viewBox="0 0 64 64"
        width={markW}
        height={h}
        aria-hidden
      >
        <Glyphs color={c.letter} dot={c.dot} animate={animate} />
      </svg>
      <span className="logo__divider" style={{ background: c.rule }} aria-hidden />
      <span className="logo__name serif-sc">Söderqvist &amp; Reuther</span>
    </span>
  )
}

function Glyphs({ color, dot, animate }: { color: string; dot: string; animate: boolean }) {
  const draw: Variants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1, transition: { duration: 1.4, ease: easeQuiet, delay: 0.2 } },
  }
  const fade: Variants = {
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeQuiet, delay: 1.4 } },
  }

  const STROKE = 1.4

  return (
    <g
      stroke={color}
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {/* S — refined two-arc construction, hairline-traced */}
      <motion.path
        d="M 30 16
           C 26 13 18 13 14 16
           C 10 19 10 24 14 27
           L 22 30
           C 26 31 28 33 28 36
           C 28 41 22 43 16 41
           C 13 40 11 38 10 36"
        variants={animate ? draw : undefined}
        initial={animate ? 'initial' : undefined}
        animate={animate ? 'animate' : undefined}
      />

      {/* R — stem, bowl, leg. Stem kisses S's right edge */}
      <motion.path
        d="M 36 16 L 36 48"
        variants={animate ? draw : undefined}
        initial={animate ? 'initial' : undefined}
        animate={animate ? 'animate' : undefined}
      />
      <motion.path
        d="M 36 16
           L 46 16
           C 52 16 54 19 54 23
           C 54 27 52 30 46 30
           L 36 30"
        variants={animate ? draw : undefined}
        initial={animate ? 'initial' : undefined}
        animate={animate ? 'animate' : undefined}
      />
      <motion.path
        d="M 44 30 L 54 48"
        variants={animate ? draw : undefined}
        initial={animate ? 'initial' : undefined}
        animate={animate ? 'animate' : undefined}
      />

      {/* Brass dot at the meeting point of the two letters */}
      <motion.circle
        cx="33"
        cy="22"
        r="1.4"
        fill={dot}
        stroke="none"
        variants={animate ? fade : undefined}
        initial={animate ? 'initial' : undefined}
        animate={animate ? 'animate' : undefined}
      />

      {/* Lower S — two-stage curve, completes the second bowl */}
      <motion.path
        d="M 28 36
           C 28 33 26 31 22 30"
        variants={animate ? draw : undefined}
        initial={animate ? 'initial' : undefined}
        animate={animate ? 'animate' : undefined}
        style={{ display: 'none' }}
      />
    </g>
  )
}
