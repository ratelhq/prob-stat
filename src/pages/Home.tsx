import { Link } from 'react-router-dom'
import { chapters } from '../data/course'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'
import { useReadSections } from '../lib/progress'

/** Every exercise of the site, with the chapter it belongs to. */
const allExercises = [...exercises, ...chapterExercises]

/** His Accueil, markup and numbers: the four chapters as one index, the number
    in the margin, and a hairline that is also the progress bar. */
export function Home() {
  const read = useReadSections()

  return (
    <main className="accueil">
      <h1 className="a-course">Probabilités &amp; Statistique</h1>

      <ol className="a-list">
        {chapters.map((chapter, i) => {
          const total = chapter.sections.length
          const done = chapter.sections.filter((s) => s.slug && read.has(s.slug)).length
          const pct = total ? Math.round((done / total) * 100) : 0
          const count = allExercises.filter((e) => e.chapter === chapter.n).length
          const state = done === 0 ? 'todo' : done === total ? 'done' : 'doing'
          const status = done === 0 ? 'Pas commencé' : `${pct} % lu`
          return (
            <li key={chapter.slug}>
              <Link
                to={`/chapitre/${chapter.slug}`}
                className={`a-row ${state}`}
                style={{ '--p': pct, '--d': `${(0.06 * i).toFixed(2)}s` } as React.CSSProperties}
                aria-label={`Chapitre ${chapter.n}, ${chapter.title}, ${done === 0 ? 'pas commencé' : status}`}
              >
                <span className="a-num" aria-hidden="true">
                  {chapter.n}
                </span>
                <div>
                  <h2 className="a-title">{chapter.title}</h2>
                  <div className="a-foot">
                    <span>
                      {total} sections · {count} exercice{count > 1 ? 's' : ''}
                    </span>
                    <span className="a-status">{status}</span>
                  </div>
                </div>
                <span className="a-bar" aria-hidden="true">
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
