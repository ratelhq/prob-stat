import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { chapters } from '../data/course'
import { ThemeToggle } from './ThemeToggle'
import { IconAccueil, IconCours, IconExercices, IconExamens, IconSommaire } from './MobileIcons'

const navItems = [
  { to: '/', label: 'Le cours' },
  { to: '/exercices', label: 'Exercices' },
  { to: '/examens', label: 'Examens' },
]

function Tab({
  to,
  label,
  icon,
  end,
  active,
}: {
  to: string
  label: string
  icon: React.ReactNode
  end?: boolean
  active?: boolean
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => {
        const on = active === undefined ? isActive : active
        return `mx-0.5 flex flex-col items-center gap-1 rounded-[14px] px-1 pb-1.5 pt-1.5 no-underline transition-colors ${
          on ? 'bg-accent/10 text-accent ring-1 ring-inset ring-accent/25' : 'text-faint'
        }`
      }}
    >
      {({ isActive }) => {
        const on = active === undefined ? isActive : active
        return (
          <>
            <span className="block h-[22px] w-[22px]">{icon}</span>
            <span className={`text-[0.62rem] leading-none tracking-wide ${on ? 'font-medium' : ''}`}>{label}</span>
          </>
        )
      }}
    </NavLink>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [sheetOpen, setSheetOpen] = useState(false)
  const location = useLocation()
  const inChapter = location.pathname.startsWith('/chapitre')
  const chapterSlug = location.pathname.split('/')[2] || '1'
  const courseHref = `/chapitre/${inChapter ? chapterSlug : '1'}`

  useEffect(() => {
    setSheetOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [sheetOpen])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-page items-center gap-6 px-5 md:px-8">
          <Link to="/" className="flex items-baseline gap-2.5 no-underline">
            <span className="font-serif text-[1.02rem] leading-none tracking-tight text-ink md:text-[1.1rem]">
              Probabilités <span className="text-faint">&amp;</span> Statistique
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-7 md:flex">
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

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      <footer className="mt-20 border-b border-line md:border-b-0">
        <div className="page-foot mx-auto flex w-full max-w-page flex-col gap-2 px-5 pt-8 text-[0.78rem] text-faint md:flex-row md:items-baseline md:justify-between md:px-8">
          <p className="m-0">
            Contenu tiré du cours, des séries de TD et des sujets d’examen du module de Probabilités et statistique.
          </p>
          <p className="m-0">Site en construction, section par section.</p>
        </div>
      </footer>

      {/* Phone navigation: a floating bar, inset from the edges, with the
          sommaire standing proud in the middle. */}
      <nav className="tabbar fixed inset-x-3 bottom-3 z-40 rounded-[22px] border border-line bg-paper/92 shadow-[0_10px_28px_-14px_rgba(28,25,20,0.35)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-5 items-end px-1 pb-1 pt-1.5">
          <Tab to="/" end label="Accueil" icon={<IconAccueil />} />
          <Tab to={courseHref} label="Le cours" icon={<IconCours />} active={inChapter} />
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-expanded={sheetOpen}
              aria-label="Ouvrir le sommaire"
              className="-mt-[26px] flex h-11 w-11 items-center justify-center rounded-[15px] bg-accent text-paper ring-4 ring-paper transition-transform active:scale-95"
            >
              <IconSommaire size={22} />
            </button>
            <span
              className={`pb-2 pt-1.5 text-[0.62rem] leading-none tracking-wide transition-colors ${
                sheetOpen ? 'text-accent' : 'text-soft'
              }`}
            >
              Sommaire
            </span>
          </div>
          <Tab to="/exercices" label="Exercices" icon={<IconExercices />} />
          <Tab to="/examens" label="Examens" icon={<IconExamens />} />
        </div>
      </nav>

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
              <div className="px-5 pb-10 pt-3">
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
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
