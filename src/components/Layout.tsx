import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChapterPage } from '../pages/Chapter'
import { Examens } from '../pages/Examens'
import { Exercices } from '../pages/Exercices'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Section11 } from '../pages/Section11'
import { Dock } from './Dock'
import { Mark, MarkPicker, type MarkId } from './Marks'
import { SwipeTrack } from './SwipeTrack'
import { ThemeSwitch } from './ThemeSwitch'

function readMark(): MarkId {
  try {
    const param = new URLSearchParams(window.location.search).get('mark')
    if (param && 'ABCD'.includes(param.toUpperCase())) return param.toUpperCase() as MarkId
    const stored = localStorage.getItem('ps-mark')
    if (stored && 'ABCD'.includes(stored)) return stored as MarkId
  } catch {
    /* nothing stored yet */
  }
  return 'A'
}

const known = (pathname: string) =>
  pathname === '/' ||
  pathname.startsWith('/chapitre') ||
  pathname.startsWith('/exercices') ||
  pathname.startsWith('/examens')

/* The three places the dock's tabs lead, for a mouse. Same links, same order
   as the top bar had before the dock; the square mark still goes home. */
const navItems = [
  { to: '/chapitre/1', label: 'Le cours', match: (p: string) => p.startsWith('/chapitre') },
  { to: '/exercices', label: 'Exercices', match: (p: string) => p.startsWith('/exercices') },
  { to: '/examens', label: 'Examens', match: (p: string) => p.startsWith('/examens') },
]

export function Layout() {
  const { pathname } = useLocation()
  const [sheet, setSheet] = useState(false)
  const [mark, setMark] = useState<MarkId>(readMark)

  useEffect(() => {
    try {
      localStorage.setItem('ps-mark', mark)
    } catch {
      /* private mode: the choice just does not persist */
    }
  }, [mark])

  useEffect(() => {
    setSheet(false)
    window.scrollTo(0, 0)
  }, [pathname])

  /* From 768 px the dock does not exist: if the sheet was open when the window
     grew, it closes rather than hanging over a page with no control under it. */
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const sync = () => {
      if (wide.matches) setSheet(false)
    }
    sync()
    wide.addEventListener('change', sync)
    return () => wide.removeEventListener('change', sync)
  }, [])

  const slug = pathname.match(/^\/chapitre\/([^/]+)/)?.[1] ?? '1'
  const course = pathname === '/chapitre/1/1-1' ? <Section11 /> : <ChapterPage slug={slug} />
  const screens = [<Home />, course, <Exercices />, <Examens />]

  return (
    <div className="flex min-h-screen flex-col">
      <header className="top-bar">
        <Link to="/" className="top-logo" aria-label="Probabilités et statistique, accueil">
          <span className="top-mark">
            <Mark id={mark} size={21} />
          </span>
          <span className="top-name">Probabilités &amp; Statistique</span>
        </Link>

        <nav className="top-nav" aria-label="Sections du cours">
          {navItems.map((item) => {
            const on = item.match(pathname)
            return (
              <Link key={item.to} to={item.to} aria-current={on ? 'page' : undefined}>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <ThemeSwitch />
      </header>

      <MarkPicker value={mark} onChange={setMark} />

      {known(pathname) ? (
        <SwipeTrack screens={screens} />
      ) : (
        <main className="flex-1">
          <NotFound />
        </main>
      )}

      <footer className="mt-20 border-b border-line md:border-b-0">
        <div className="page-foot mx-auto flex w-full max-w-page flex-col gap-2 px-5 pt-8 text-[0.78rem] text-faint md:flex-row md:items-baseline md:justify-between md:px-8">
          <p className="m-0">
            Contenu tiré du cours, des séries de TD et des sujets d’examen du module de Probabilités et statistique.
          </p>
          <p className="m-0">Site en construction, section par section.</p>
        </div>
      </footer>

      <Dock open={sheet} onOpen={() => setSheet(true)} onClose={() => setSheet(false)} />
    </div>
  )
}
