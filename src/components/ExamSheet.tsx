import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Formula } from '../lib/math'
import { Tex } from './Tex'
import type { ExamPaper, PaperExercise } from '../data/examPapers'

const CHECK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
const CAL = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
    <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
  </svg>
)
const RETRY = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.5 12a7.5 7.5 0 0113-5l2 2" />
    <path d="M19.5 4.5V9H15" />
    <path d="M19.5 12a7.5 7.5 0 01-13 5l-2-2" />
    <path d="M4.5 19.5V15H9" />
  </svg>
)
const GLASS = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 3.5h8M8 20.5h8M8.5 3.5c0 4.5 3.5 5.5 3.5 8.5s-3.5 4-3.5 8.5M15.5 3.5c0 4.5-3.5 5.5-3.5 8.5s3.5 4 3.5 8.5" />
  </svg>
)

/** The sujet, on his sheet: the header where his header lines are, then each
    exercise with its points, its statement, its table and its questions. */
function Sheet({ paper, correction }: { paper: ExamPaper; correction: boolean }) {
  return (
    <>
      {correction ? (
        <div className="stamp">
          {CHECK}
          <span>Corrigé</span>
        </div>
      ) : null}

      <header className="xs-h">
        <span className="xs-meta">
          Examen · {paper.year} · session {paper.session === 'Normale' ? 'normale' : 'de rattrapage'}
        </span>
        <h3 className="xs-t">Épreuve de Probabilités et Statistique</h3>
        <span className="xs-meta">
          {paper.total} · {paper.exercises.length} exercice{paper.exercises.length > 1 ? 's' : ''}
        </span>
      </header>

      {paper.exercises.map((ex: PaperExercise, i) => (
        <section className="xs-ex" key={i}>
          <h4 className="xs-ex-t">{ex.title}</h4>
          {ex.intro ? (
            <p className="xs-p">
              <Tex>{ex.intro}</Tex>
            </p>
          ) : null}
          {ex.display ? <Formula>{ex.display}</Formula> : null}
          {ex.table ? (
            <table className="xs-tb">
              <thead>
                <tr>
                  {ex.table.head.map((h, k) => (
                    <th key={k}>{h ? <Tex>{h}</Tex> : null}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ex.table.rows.map((row, k) => (
                  <tr key={k}>
                    {row.map((c, j) => (
                      <td key={j}>
                        <Tex>{c}</Tex>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          <ol className="xs-qs">
            {ex.questions.map((q, k) => (
              <li key={k}>
                <Tex>{q}</Tex>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  )
}

/** The exam page, ported from his vExam: the head, the sheet, and the
    Sujet/Corrigé switch with the flip once a correction exists. */
export function ExamSheet({ paper, onClose }: { paper: ExamPaper; onClose: () => void }) {
  const [corrige, setCorrige] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const hasCorrection = false

  return createPortal(
    <div className="xover" role="dialog" aria-modal="true" aria-label={`Examen ${paper.year}`}>
      <div className="xbar">
        <button type="button" className="xback" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          Examens
        </button>
      </div>

      <div className="xscroll">
        <div className="xd">
          <div className="xh">
            <span className="xi">{paper.session === 'Normale' ? CAL : RETRY}</span>
            <div>
              <small>Examen · {paper.year}</small>
              <h2>Session {paper.session === 'Normale' ? 'normale' : 'de rattrapage'}</h2>
            </div>
          </div>

          <span className="xp no">
            {GLASS}
            Corrigé en préparation
          </span>

          {hasCorrection ? (
            <>
              <div className={corrige ? 'tg2 v' : 'tg2'} role="tablist">
                <i className="th" />
                <button
                  type="button"
                  role="tab"
                  aria-selected={!corrige}
                  onClick={() => {
                    setCorrige(false)
                    setFlipped(false)
                  }}
                >
                  <span>Sujet</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={corrige}
                  onClick={() => {
                    setCorrige(true)
                    setFlipped(true)
                  }}
                >
                  {CHECK}
                  <span>Corrigé</span>
                </button>
              </div>

              <div className="flip" onClick={() => setFlipped((v) => !v)}>
                <div className={flipped ? 'fi back' : 'fi'}>
                  <div className="paper fc">
                    <Sheet paper={paper} correction={false} />
                  </div>
                  <div className="paper fc rv">
                    <Sheet paper={paper} correction />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flip">
              <div className="fi">
                <div className="paper fc">
                  <Sheet paper={paper} correction={false} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
