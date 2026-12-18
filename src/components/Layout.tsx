import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChapterPage } from '../pages/Chapter'
import { Examens } from '../pages/Examens'
import { Exercices } from '../pages/Exercices'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Section11 } from '../pages/Section11'
import { Section12, Section13, Section14, Section15 } from '../pages/Sections'
import { Section16 } from '../pages/Section16'
import { Dock } from './Dock'
import { SwipeTrack } from './SwipeTrack'
import { ThemeSwitch } from './ThemeSwitch'

const known = (pathname: string) =>
  pathname === '/' ||
  pathname.startsWith('/chapitre') ||
  pathname.startsWith('/exercices') ||
  pathname.startsWith('/examens')

export function Layout() {
  const { pathname } = useLocation()
  const [sheet, setSheet] = useState(false)

  useEffect(() => {
    setSheet(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const slug = pathname.match(/^\/chapitre\/([^/]+)/)?.[1] ?? '1'
  const section = pathname.match(/^\/chapitre\/1\/(1-[1-6])$/)?.[1]
  const written: Record<string, React.ReactNode> = {
    '1-1': <Section11 />,
    '1-2': <Section12 />,
    '1-3': <Section13 />,
    '1-4': <Section14 />,
    '1-5': <Section15 />,
    '1-6': <Section16 />,
  }
  const course = section ? written[section] : <ChapterPage slug={slug} />
  const screens = [<Home />, course, <Exercices />, <Examens />]

  return (
    <div className="relative flex flex-col pt-[24px] pb-[120px]">
      {/* His .theme: absolute at the top of the page, in the flow, so it
          scrolls away instead of sitting over the text. */}
      <div className="theme-corner">
        <div className="theme-corner-in">
          <ThemeSwitch />
        </div>
      </div>

      {known(pathname) ? (
        <SwipeTrack screens={screens} />
      ) : (
        <main>
          <NotFound />
        </main>
      )}

      <Dock open={sheet} onOpen={() => setSheet(true)} onClose={() => setSheet(false)} />
    </div>
  )
}
