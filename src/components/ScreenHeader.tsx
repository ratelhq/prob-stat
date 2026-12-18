import type { ReactNode } from 'react'
import { ThemeSwitch } from './ThemeSwitch'

/** His sticky course header, on every screen: solid, a hairline under it, the
    switch at its right. The page scrolls beneath it, so nothing floats over a
    line of text. */
export function ScreenHeader({ children }: { children: ReactNode }) {
  return (
    <header className="sh">
      {children}
      <ThemeSwitch />
    </header>
  )
}
