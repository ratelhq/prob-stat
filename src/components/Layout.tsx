import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { chapters } from '../data/course'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { to: '/', label: 'Le cours' },
  { to: '/exercices', label: 'Exercices' },
  { to: '/examens', label: 'Examens' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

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
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-soft transition-colors hover:text-ink md:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                ) : (
                  <path d="M2.5 5h11M2.5 11h11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-y-auto border-t border-line bg-paper md:hidden"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <nav className="mx-auto w-full max-w-page px-5 py-6">
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className="border-b border-line py-3.5 font-serif text-lg no-underline"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <p className="eyebrow mt-8">Les quatre chapitres</p>
              <div className="mt-3 flex flex-col">
                {chapters.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/chapitre/${c.slug}`}
                    className="flex items-baseline gap-3 border-b border-line py-3 no-underline"
                  >
                    <span className="font-serif text-sm text-accent">{c.n}</span>
                    <span className="font-serif text-[1.02rem] leading-snug">{c.title}</span>
                  </Link>
                ))}
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      <footer className="mt-20 border-t border-line">
        <div className="mx-auto flex w-full max-w-page flex-col gap-2 px-5 py-8 text-[0.78rem] text-faint md:flex-row md:items-baseline md:justify-between md:px-8">
          <p className="m-0">
            Contenu tiré du cours, des séries de TD et des sujets d’examen du module de Probabilités et statistique.
          </p>
          <p className="m-0">Site en construction, section par section.</p>
        </div>
      </footer>
    </div>
  )
}
