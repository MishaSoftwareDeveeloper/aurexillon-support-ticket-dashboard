import './Layout.scss'
import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'layout__nav-link layout__nav-link--active' : 'layout__nav-link'

  return (
    <div className="layout">
      <header className="layout__header">
        <div className="layout__header-inner">
          <NavLink to="/" className="layout__brand">
            Support Tickets
          </NavLink>
          <nav className="layout__nav" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              All tickets
            </NavLink>
            <NavLink to="/tickets/new" className={navLinkClass}>
              New ticket
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="layout__main">{children}</main>
    </div>
  )
}
