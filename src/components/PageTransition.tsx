import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const variants = {
  initial: { opacity: 0, y: 8 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 0.61, 0.36, 1] } },
  exit:    { opacity: 0, y: 0, transition: { duration: 0.18, ease: [0.4, 0, 0.2, 1] } },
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
