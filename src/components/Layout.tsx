import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChapterPage } from '../pages/Chapter'
import { Course } from '../pages/Course'
import { Examens } from '../pages/Examens'
import { Section21, Section22, Section23, Section24 } from '../pages/Chapter2'
import { Section31, Section32 } from '../pages/Chapter3'
import { Section33 } from '../pages/Chapter3Exercises'
import { Section41, Section42, Section43, Section44, Section45 } from '../pages/Chapter4'
import { Section46, Section47 } from '../pages/Chapter4Exercises'
import { Exercices } from '../pages/Exercices'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Section11 } from '../pages/Section11'
import { Section12, Section13, Section14, Section15 } from '../pages/Sections'
import { Section16 } from '../pages/Section16'
import { fitFormulas } from '../lib/fitmath'
import { markRead } from '../lib/progress'
import { Dock } from './Dock'
import { ThemeSwitch } from './ThemeSwitch'

const known = (pathname: string) =>
  pathname === '/' ||
  pathname.startsWith('/cours') ||
  pathname.startsWith('/chapitre') ||
  pathname.startsWith('/exercices') ||
  pathname.startsWith('/examens')

export function Layout() {
  /* A deep link can arrive with a trailing slash (a host that redirects a
     clean path to its directory form adds one), so the routes are matched
     against the path without it. '/' itself is left alone. */
  const { pathname: raw } = useLocation()
  const pathname = raw.length > 1 ? raw.replace(/\/+$/, '') : raw
  const [sheet, setSheet] = useState(false)

  useEffect(() => {
    setSheet(false)
    window.scrollTo(0, 0)
    /* Opening a section is what counts as reading it. */
    const opened = pathname.match(/^\/chapitre\/[^/]+\/([^/]+)$/)?.[1]
    if (opened) markRead(opened)
  }, [pathname])

  /* Every display formula is fitted to its column: on arrival, when the fonts
     land, on resize, and after a click (an exercise panel opening). */
  useEffect(() => {
    let raf = 0
    const fit = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => fitFormulas())
    }
    fit()
    const timers = [window.setTimeout(fit, 120), window.setTimeout(fit, 450)]
    window.addEventListener('resize', fit)
    document.addEventListener('click', fit)
    document.fonts?.ready.then(fit).catch(() => {})
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('resize', fit)
      document.removeEventListener('click', fit)
    }
  }, [pathname])

  /* The Accueil is his own page now: full width, no dock, no track. Every
     other screen keeps the shell it had. */
  const slug = pathname.match(/^\/chapitre\/([^/]+)/)?.[1] ?? '1'
  /* A written reading page: /chapitre/<chapter>/<num>-<k>. */
  /* /chapitre/4/4-7 is chapter 4, section 7: the first digit is the chapter,
     the second the section inside it. */
  const secMatch = pathname.match(/^\/chapitre\/(\d)\/(\d)-(\d)$/)
  const section = secMatch ? `${secMatch[1]}-${secMatch[3]}` : undefined
  const written: Record<string, React.ReactNode> = {
    '1-1': <Section11 />,
    '1-2': <Section12 />,
    '1-3': <Section13 />,
    '1-4': <Section14 />,
    '1-5': <Section15 />,
    '1-6': <Section16 />,
    '2-1': <Section21 />,
    '2-2': <Section22 />,
    '2-3': <Section23 />,
    '2-4': <Section24 />,
    '3-1': <Section31 />,
    '3-2': <Section32 />,
    '3-3': <Section33 />,
    '4-1': <Section41 />,
    '4-2': <Section42 />,
    '4-3': <Section43 />,
    '4-4': <Section44 />,
    '4-5': <Section45 />,
    '4-6': <Section46 />,
    '4-7': <Section47 />,
  }
  /* One route, one page: the URL decides what is on screen, so a cold load, a
     click, the back button and a refresh all land on the same page. */
  const page =
    pathname === '/' ? (
      <Home />
    ) : pathname === '/cours' || pathname.startsWith('/cours/') ? (
      <Course />
    ) : pathname === '/exercices' ? (
      <Exercices />
    ) : pathname === '/examens' ? (
      <Examens />
    ) : section && written[section] ? (
      written[section]
    ) : pathname.startsWith('/chapitre') ? (
      <ChapterPage slug={slug} />
    ) : (
      <NotFound />
    )

  return (
    <div className="app-shell relative flex flex-col">
      {/* Every screen carries its own sticky header with the switch in it;
          only the not-found page has none, so it keeps the floating one. */}
      {known(pathname) ? null : <ThemeSwitch />}
      {known(pathname) ? (
        <>
          {/* One bar for the whole site, owned here so no page can inset it
              or carry one of its own. */}
          <header className="sh">
            <div id="sh-slot" className="sh-slot" />
            <ThemeSwitch />
          </header>
          <div className="pg">{page}</div>
        </>
      ) : (
        <main>{page}</main>
      )}
      <Dock open={sheet} onOpen={() => setSheet(true)} onClose={() => setSheet(false)} />
    </div>
  )
}
