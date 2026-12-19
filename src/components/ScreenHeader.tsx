import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'

/** The page's line in the one bar the layout owns. A page renders its crumb
    here; it lands in the shell's header, so every page shares one bar, one
    height and one switch, and no page can carry a header of its own. */
export function ScreenHeader({ children, bare }: { children: ReactNode; bare?: boolean }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  useEffect(() => {
    setSlot(document.getElementById('sh-slot'))
  }, [])
  if (!slot) return null
  return createPortal(
    <>
      {/* The way back to the Accueil, on every inner screen; the Accueil itself
          carries the site name. */}
      {bare ? null : (
        <>
          <Link className="sh-home" to="/">
            <span aria-hidden="true">←</span> Accueil
          </Link>
          <span className="sh-sep" aria-hidden="true">
            /
          </span>
        </>
      )}
      {children}
    </>,
    slot,
  )
}
