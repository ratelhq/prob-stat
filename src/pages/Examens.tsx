import { useEffect, useState } from 'react'
import { exams } from '../data/course'
import { ScreenHeader } from '../components/ScreenHeader'
import { ExamSheet } from '../components/ExamSheet'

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
const CHEV = (
  <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 5l7 7-7 7" />
  </svg>
)

type Paper = { year: string; session: 'Normale' | 'Rattrapage'; ok: boolean; detail: string }

/** Our five papers, from the course deck: "Session normale 2018-2019" reads as
    the session and the academic year. */
const papers: Paper[] = exams.map((e) => {
  const m = e.title.match(/^Session (normale|de rattrapage) (\d{4}-\d{4})$/)
  return {
    year: m?.[2] ?? e.title,
    session: m?.[1] === 'de rattrapage' ? 'Rattrapage' : 'Normale',
    ok: false,
    detail: e.detail,
  }
})

const years = [...new Set(papers.map((p) => p.year))].sort((a, b) => (a < b ? 1 : -1))
const okCount = papers.filter((p) => p.ok).length

/** Examens, ported from his vExams: the summary strip, the year groups, the
    paper cards with the mini sheet and its stamp. */
export function Examens() {
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  let n = 0

  return (
    <main className="accueil a-page">
      <ScreenHeader>Examens</ScreenHeader>

      <h1 className="a-title-page">Les sujets d’examen</h1>
      <p className="a-sub">
        Cinq sujets complets, avec le barème détaillé de chaque question et le corrigé. Une ou deux questions en
        ouverture, puis un exercice long, puis des tests.
      </p>

      <div className="xsm">
        <div>
          <b>
            {papers.length}
            <small> sujets</small>
          </b>
          <span>{okCount === papers.length ? 'tous corrigés' : `${okCount} corrigé${okCount > 1 ? 's' : ''} pour l’instant`}</span>
        </div>
        <div className="segs" aria-hidden="true">
          {papers.map((p, k) => (
            <i key={k} className={p.ok ? 'on' : undefined} style={{ '--k': k } as React.CSSProperties} />
          ))}
        </div>
      </div>

      {years.map((y) => {
        const list = papers.map((p, k) => [p, k] as const).filter(([p]) => p.year === y)
        return (
          <section className="yg" key={y}>
            <div className="yh">
              <span>{y}</span>
              <i />
              <em>
                {list.length} sujet{list.length > 1 ? 's' : ''}
              </em>
            </div>
            {list.map(([p, k]) => (
              <button
                type="button"
                className="xc"
                key={k}
                style={{ '--i': n++ } as React.CSSProperties}
                onClick={() => setOpen(k)}
                aria-label={`${y}, ${p.session}, ${p.ok ? 'corrigé disponible' : 'corrigé en préparation'}`}
              >
                <span className={p.ok ? 'ms' : 'ms dz'} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <b style={{ '--i': n - 1 } as React.CSSProperties}>{p.ok ? CHECK : GLASS}</b>
                </span>
                <div>
                  <span className="xt">
                    {p.session === 'Normale' ? CAL : RETRY}
                    {p.session}
                  </span>
                  <span className={p.ok ? 'xp' : 'xp no'}>
                    {p.ok ? CHECK : GLASS}
                    {p.ok ? 'Corrigé disponible' : 'Corrigé en préparation'}
                  </span>
                </div>
                {CHEV}
              </button>
            ))}
          </section>
        )
      })}

      {open !== null ? <ExamSheet paper={papers[open]} onClose={() => setOpen(null)} /> : null}
    </main>
  )
}
