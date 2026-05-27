import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import './PageHeader.css'

const ease = [0.22, 0.61, 0.36, 1] as const

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string
  title: string
  lede?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="page-header shell">
      <motion.span
        className="meta page-header__eyebrow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.05, ease } }}
      >
        {eyebrow}
      </motion.span>

      <motion.h1
        className="page-header__title serif-display"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.12, ease } }}
      >
        {title}
      </motion.h1>

      <motion.hr
        className="page-header__rule"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1, transition: { duration: 0.8, delay: 0.25, ease } }}
        style={{ transformOrigin: 'left center' }}
      />

      {lede && (
        <motion.p
          className="page-header__lede serif-display"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.35, ease } }}
        >
          {lede}
        </motion.p>
      )}

      {children}
    </header>
  )
}
