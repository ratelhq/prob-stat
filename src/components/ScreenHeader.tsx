import type { ReactNode } from 'react'
import { ThemeSwitch } from './ThemeSwitch'

/** His sticky course header, on every screen: solid, a hairline under it, the
    switch at its right. The page scrolls beneath it, so nothing floats over a
    line of text. */
export function ScreenHeader({ children }: { children: ReactNode }) {
  return (
    <header className="sh">
      {/* The way back to the Accueil, on every inner screen. */}
      <a className="sh-home" href="/">
        <span aria-hidden="true">←</span> Accueil
      </a>
      <span className="sh-sep" aria-hidden="true">
        /
      </span>
      {children}
      <ThemeSwitch />
    </header>
  )
}
