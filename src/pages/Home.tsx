import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { chapters } from '../data/course'
import { chapterExercises } from '../data/chapterExercises'
import { chapter2Exercises } from '../data/chapter2Exercises'
import { chapter3Exercises } from '../data/chapter3Exercises'
import { chapter4Exercises } from '../data/chapter4Exercises'
import { revisionExercises } from '../data/revisionExercises'
import { useReadSections } from '../lib/progress'
import { exercises } from './Section11Exercises'

/** Every exercise of the site, with the chapter it belongs to. One list, so the
    Accueil counts what the Exercices screen really holds. */
const allExercises = [
  ...exercises,
  ...chapterExercises,
  ...chapter2Exercises,
  ...chapter3Exercises,
  ...chapter4Exercises,
  ...revisionExercises,
]

/** His Accueil, third file: a sticky course header with the switch in it, then
    the chapters as one index. The number sits in the margin, the hairline under
    each row is also its progress bar, and the bar fills in once the row is in
    view. Three states, his: not started, in progress, done. */
export function Home() {
  const read = useReadSections()
  const list = useRef<HTMLOListElement>(null)
  /* Which rows have been on screen: the bar fills in when its row arrives, and
     only once. Kept in state so a re-render cannot wipe the class off. */
  const [filled, setFilled] = useState<string[]>([])

  useEffect(() => {
    const el = list.current
    if (!el) return
    const rows = [...el.querySelectorAll('.row')] as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const key = (entry.target as HTMLElement).dataset.k
          if (key) setFilled((prev) => (prev.includes(key) ? prev : [...prev, key]))
          io.unobserve(entry.target)
        }),
      { threshold: 0.6 },
    )
    rows.forEach((row) => io.observe(row))
    return () => io.disconnect()
  }, [])

  return (
    <main className="home">
      <ScreenHeader>
        <h1>Probabilités &amp; Statistique</h1>
      </ScreenHeader>

      <ol className="list" ref={list}>
        {chapters.map((chapter, i) => {
          const total = chapter.sections.length
          const done = chapter.sections.filter((s) => s.slug && read.has(s.slug)).length
          const pct = total ? Math.round((done / total) * 100) : 0
          const count = allExercises.filter((e) => e.chapter === chapter.n).length
          const state = done === 0 ? 'todo' : done === total ? 'done' : 'doing'
          const status = done === 0 ? 'Pas commencé' : done === total ? 'Terminé' : `${pct} % lu`
          return (
            <li key={chapter.slug}>
              <Link
                to={`/chapitre/${chapter.slug}`}
                className={`row ${state}${filled.includes(chapter.slug) ? ' in' : ''}`}
                data-k={chapter.slug}
                style={{ '--p': pct, '--d': `${(0.06 * i).toFixed(2)}s` } as React.CSSProperties}
                aria-label={`Chapitre ${chapter.n}, ${chapter.title}, ${status}`}
              >
                <span className="num" aria-hidden="true">
                  {chapter.n}
                </span>
                <div>
                  <h2 className="title">{chapter.title}</h2>
                  <div className="foot">
                    <span>
                      {total} sections · {count} exercice{count > 1 ? 's' : ''}
                    </span>
                    <span className="status">
                      {state === 'done' ? (
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      ) : null}
                      {status}
                    </span>
                  </div>
                </div>
                <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
                <span className="bar" aria-hidden="true">
                  <i />
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
