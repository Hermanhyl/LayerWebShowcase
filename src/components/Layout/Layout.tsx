import type { ReactNode } from 'react'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import './Layout.css'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="layout">
      <Header />
      <div className="layout__outlet">{children}</div>
      <Footer />
    </div>
  )
}
