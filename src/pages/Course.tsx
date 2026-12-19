import { Link } from 'react-router-dom'
import { chapters } from '../data/course'
import { useReadSections } from '../lib/progress'
import { ScreenHeader } from '../components/ScreenHeader'

/** Le cours: the four chapters, in his rows, without the exercise counts. */
export function Course() {
  const read = useReadSections()

  return (
    <main className="accueil">
      <ScreenHeader>Le cours</ScreenHeader>
      <h1 className="vh">Le cours</h1>

      <ol className="a-list">
        {chapters.map((chapter, i) => {
          const total = chapter.sections.length
          const done = chapter.sections.filter((s) => s.slug && read.has(s.slug)).length
          const pct = total ? Math.round((done / total) * 100) : 0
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
                      {total} section{total > 1 ? 's' : ''}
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
