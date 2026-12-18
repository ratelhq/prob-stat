import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { chapters } from '../data/course'
import { ThemeToggle } from './ThemeToggle'
import { Mark, MarkPicker, type MarkId } from './Marks'
import { IconIndex } from './MobileIcons'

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

const navItems = [
  { to: '/', label: 'Le cours' },
  { to: '/exercices', label: 'Exercices' },
  { to: '/examens', label: 'Examens' },
]

const destinations = [
  { to: '/chapitre/1', label: 'Le cours', match: (p: string) => p.startsWith('/chapitre') },
  { to: '/exercices', label: 'Exercices', match: (p: string) => p.startsWith('/exercices') },
  { to: '/examens', label: 'Examens', match: (p: string) => p.startsWith('/examens') },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const [sheetOpen, setSheetOpen] = useState(false)
  const [mark, setMark] = useState<MarkId>(readMark)
  const [fabVisible, setFabVisible] = useState(true)
  const location = useLocation()
  const currentSection = location.pathname
    .split('/')
    .slice(1)
    .join('/')
    .match(/^chapitre\/\d+\/([\d-]+)$/)?.[1]
    ?.replace('-', '.')

  useEffect(() => {
    setSheetOpen(false)
  }, [location.pathname])

  useEffect(() => {
    try {
      localStorage.setItem('ps-mark', mark)
    } catch {
      /* private mode: the choice just does not persist */
    }
  }, [mark])

  /* The phone control is a helper, not furniture: it stays out of the way
     while the reader moves down the page, and only comes back when they
     scroll back up. It never sits over a line of prose while they read. */
  useEffect(() => {
    let lastY = window.scrollY
    let timer: number | undefined
    const onScroll = () => {
      const y = window.scrollY
      if (y > lastY + 6) {
        setFabVisible(false)
      } else if (y < lastY - 6) {
        setFabVisible(true)
        window.clearTimeout(timer)
        timer = window.setTimeout(() => setFabVisible(false), 2400)
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [sheetOpen])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-page items-center gap-6 px-5 md:gap-9 md:px-8">
          <Link to="/" aria-label="Probabilités et statistique, accueil" className="mark-link text-ink">
            <Mark id={mark} />
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[0.82rem] tracking-wide no-underline transition-colors ${
                    isActive ? 'text-ink' : 'text-soft hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? (
                      <span className="absolute inset-x-0 -bottom-[3px] h-px bg-accent" aria-hidden="true" />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <MarkPicker value={mark} onChange={setMark} />

      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      <footer className="mt-20 border-b border-line md:border-b-0">
        <div className="page-foot mx-auto flex w-full max-w-page flex-col gap-2 px-5 pt-8 text-[0.78rem] text-faint md:flex-row md:items-baseline md:justify-between md:px-8">
          <p className="m-0">
            Contenu tiré du cours, des séries de TD et des sujets d’examen du module de Probabilités et statistique.
          </p>
          <p className="m-0">Site en construction, section par section.</p>
        </div>
      </footer>

      {/* Phone navigation: one small control in thumb reach, and a sheet that
          opens from it. Nothing sits along the bottom of the page. */}
      {!sheetOpen ? (
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-expanded={sheetOpen}
          aria-label="Ouvrir le sommaire"
          data-visible={fabVisible}
          className="fab fixed z-40 md:hidden"
        >
          {currentSection ? (
            <span className="font-serif text-[0.92rem] leading-none tracking-tight text-accent">
              {currentSection}
            </span>
          ) : (
            <IconIndex size={20} />
          )}
        </button>
      ) : null}

      <AnimatePresence>
        {sheetOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Fermer le sommaire"
              onClick={() => setSheetOpen(false)}
              className="fixed inset-0 z-40 bg-ink/25 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.div
              role="dialog"
              aria-label="Sommaire"
              className="fixed inset-x-0 bottom-0 z-50 max-h-[82vh] overflow-y-auto rounded-t-2xl border-t border-line bg-paper md:hidden"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90) setSheetOpen(false)
              }}
            >
              <div className="mx-auto mb-1 mt-2.5 h-1 w-10 rounded-full bg-line" aria-hidden="true" />
              <div className="px-5 pb-12 pt-3">
                <div className="flex flex-wrap gap-2">
                  {destinations.map((d) => {
                    const on = d.match(location.pathname)
                    return (
                      <Link
                        key={d.to}
                        to={d.to}
                        className={`rounded-full border px-4 py-2 text-[0.82rem] no-underline transition-colors ${
                          on ? 'border-accent/50 bg-accent/10 text-accent' : 'border-line text-soft'
                        }`}
                      >
                        {d.label}
                      </Link>
                    )
                  })}
                </div>

                <div className="mt-7 border-t border-line pt-5">
                  <p className="eyebrow m-0">Sommaire</p>
                {chapters.map((c) => (
                  <div key={c.slug} className="mt-6">
                    <Link to={`/chapitre/${c.slug}`} className="flex items-baseline gap-3 no-underline">
                      <span className="font-serif text-[0.85rem] text-accent">{c.n}</span>
                      <span className="font-serif text-[1.05rem] leading-snug">{c.title}</span>
                    </Link>
                    <div className="mt-2 border-t border-line">
                      {c.sections.map((s) => {
                        const written = s.status === 'written' && s.slug
                        const current = location.pathname === `/chapitre/${c.slug}/${s.slug}`
                        return written ? (
                          <Link
                            key={s.num}
                            to={`/chapitre/${c.slug}/${s.slug}`}
                            aria-current={current ? 'page' : undefined}
                            className={`flex items-baseline gap-3 border-b border-line py-2.5 pl-3 no-underline ${
                              current ? 'border-l-2 border-l-accent' : 'border-l-2 border-l-transparent'
                            }`}
                          >
                            <span
                              className={`w-9 shrink-0 font-serif text-[0.8rem] ${current ? 'text-accent' : 'text-soft'}`}
                            >
                              {s.num}
                            </span>
                            <span className={`text-[0.9rem] leading-snug ${current ? 'text-ink' : 'text-soft'}`}>
                              {s.title}
                            </span>
                          </Link>
                        ) : (
                          <div
                            key={s.num}
                            className="flex items-baseline gap-3 border-b border-line py-2.5 pl-3 text-faint"
                          >
                            <span className="w-9 shrink-0 font-serif text-[0.8rem]">{s.num}</span>
                            <span className="text-[0.9rem] leading-snug">{s.title}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
