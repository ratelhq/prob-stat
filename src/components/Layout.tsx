import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BookOpenText, FileCheck2, ListChecks, ListTree } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { chapters } from '../data/course'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { to: '/', label: 'Le cours' },
  { to: '/exercices', label: 'Exercices' },
  { to: '/examens', label: 'Examens' },
]

/* The four tabs use the icon set; the theme switch keeps its own half-disc,
   which says the current state instead of naming an action. */
const icons = {
  cours: <BookOpenText size={20} strokeWidth={1.5} />,
  sommaire: <ListTree size={20} strokeWidth={1.5} />,
  exercices: <ListChecks size={20} strokeWidth={1.5} />,
  examens: <FileCheck2 size={20} strokeWidth={1.5} />,
}

function Tab({ to, label, icon, end }: { to: string; label: string; icon: React.ReactNode; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `relative flex flex-col items-center gap-1 pb-2 pt-2.5 no-underline transition-colors ${
          isActive ? 'text-ink' : 'text-faint'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`absolute inset-x-5 top-0 h-[2px] rounded-full transition-opacity ${isActive ? 'bg-accent opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
          />
          <span className="block h-5 w-5">{icon}</span>
          <span className="text-[0.66rem] leading-none tracking-wide">{label}</span>
        </>
      )}
    </NavLink>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [sheetOpen, setSheetOpen] = useState(false)
  const location = useLocation()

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
        <div className="mx-auto flex w-full max-w-page flex-col gap-2 px-5 py-8 pb-24 text-[0.78rem] text-faint md:flex-row md:items-baseline md:justify-between md:px-8 md:pb-8">
          <p className="m-0">
            Contenu tiré du cours, des séries de TD et des sujets d’examen du module de Probabilités et statistique.
          </p>
          <p className="m-0">Site en construction, section par section.</p>
        </div>
      </footer>

      {/* Phone navigation: a tab bar at the bottom, the way an app does it. */}
      <nav className="tabbar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/97 backdrop-blur-sm md:hidden">
        <div className="mx-auto grid max-w-page grid-cols-4 px-2">
          <Tab to="/" end label="Le cours" icon={icons.cours} />
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            className="relative flex flex-col items-center gap-1 pb-2 pt-2.5 text-faint transition-colors"
          >
            <span className="absolute inset-x-5 top-0 h-[2px] rounded-full bg-accent opacity-0" aria-hidden="true" />
            <span className="block h-5 w-5">{icons.sommaire}</span>
            <span className="text-[0.66rem] leading-none tracking-wide">Sommaire</span>
          </button>
          <Tab to="/exercices" label="Exercices" icon={icons.exercices} />
          <Tab to="/examens" label="Examens" icon={icons.examens} />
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
                        return written ? (
                          <Link
                            key={s.num}
                            to={`/chapitre/${c.slug}/${s.slug}`}
                            className="flex items-baseline gap-3 border-b border-line py-2.5 no-underline"
                          >
                            <span className="w-9 shrink-0 font-serif text-[0.8rem] text-soft">{s.num}</span>
                            <span className="text-[0.9rem] leading-snug">{s.title}</span>
                          </Link>
                        ) : (
                          <div key={s.num} className="flex items-baseline gap-3 border-b border-line py-2.5 text-faint">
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
