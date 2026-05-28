import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeQuiet, easeRestrain } from '../lib/motion'

const variants: Variants = {
  initial: { opacity: 0, y: 8 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.32, ease: easeQuiet } },
  exit:    { opacity: 0, y: 0, transition: { duration: 0.18, ease: easeRestrain } },
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      style={{ flex: 1, display: 'block' }}
    >
      {children}
    </motion.main>
  )
}
