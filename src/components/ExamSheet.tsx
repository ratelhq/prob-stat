import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Formula } from '../lib/math'
import { Tex } from './Tex'
import { ExamFigure } from './ExamFigure'
import { answersOf } from '../data/examAnswers'
import { fitFormulas } from '../lib/fitmath'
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

/** The marks of each question, read from the barème printed in the exercise
    title: « Exercice 2 (9 pts=2+2+1+1+1+2) » gives six marks, and a single
    question « Exercice 4 (4 pts) » gives one. */
function marksOf(ex: PaperExercise): string[] {
  const split = ex.title.match(/=\s*([\d\s+]+)\)/)
  if (split) {
    return split[1]
      .split('+')
      .map((s) => s.trim())
      .filter(Boolean)
  }
  const single = ex.title.match(/\((\d+)\s*pts?\)/)
  return single ? [single[1]] : []
}

/** The sujet, on his sheet: the header where his header lines are, then each
    exercise with its points, its statement, its table, its questions, and in
    the correction the written answer under each question. */
function Sheet({ paper, correction }: { paper: ExamPaper; correction: boolean }) {
  const answers = answersOf(paper)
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

      {paper.missing ? <p className="xs-miss">{paper.missing}</p> : null}

      {paper.exercises.map((ex: PaperExercise, i) => {
        const marks = marksOf(ex)
        const ans = correction ? answers?.[i] : undefined
        return (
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
              {ex.questions.map((q, k) => {
                const a = ans?.[k]
                return (
                  <li key={k}>
                    <Tex>{q}</Tex>
                    {marks[k] ? (
                      <span className="xs-pt">
                        {marks[k]} pt{marks[k] === '1' ? '' : 's'}
                      </span>
                    ) : null}
                    {a ? (
                      <div className="xs-ans">
                        {a.body}
                        {a.figure ? <ExamFigure data={a.figure} /> : null}
                        {a.result ? (
                          <div className="xs-res">
                            <span className="xs-res-l">Réponse</span>
                            <Formula>{a.result.value}</Formula>
                            <p className="xs-p xs-res-s">{a.result.sentence}</p>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </>
  )
}

/** The exam page, ported from his vExam: the head, the sheet, and the
    Sujet/Corrigé switch with the flip, the correction written on the back. */
export function ExamSheet({ paper, onClose }: { paper: ExamPaper; onClose: () => void }) {
  const [corrige, setCorrige] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const box = useRef<HTMLDivElement | null>(null)
  const hasCorrection = paper.ok

  /* The sheet's formulas are set in the sheet's small type: each one steps down
     until it fits its box, with a lower floor than the course pages because the
     sheet is a paper. */
  useEffect(() => {
    if (!corrige) return
    let frame = 0
    const fit = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (box.current) fitFormulas(box.current, 8.5)
      })
    }
    fit()
    /* KaTeX's fonts arrive after the first paint: the formulas are measured
       again once they are in place, or a fit made on the fallback font leaves
       the widest ones cut. */
    const timers = [setTimeout(fit, 400), setTimeout(fit, 1400)]
    const fonts = document.fonts
    if (fonts?.addEventListener) fonts.addEventListener('loadingdone', fit)
    else if (fonts?.ready) void fonts.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => {
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      if (fonts?.removeEventListener) fonts.removeEventListener('loadingdone', fit)
      window.removeEventListener('resize', fit)
    }
  }, [corrige, paper])

  return createPortal(
    <div className="xover" ref={box} role="dialog" aria-modal="true" aria-label={`Examen ${paper.year}`}>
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

          <span className={hasCorrection ? 'xp' : 'xp no'}>
            {CHECK}
            Corrigé disponible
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
