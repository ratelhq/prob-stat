import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { chapters } from '../data/course'

/** His pager, from composants-3d: the two square arrows, and the card holding
    the section name, "SECTION 03 / 20", the dots and the two pills. */
const flat = chapters.flatMap((c) =>
  c.sections
    .filter((s) => s.slug)
    .map((s) => ({ num: s.num, title: s.title, to: `/chapitre/${c.slug}/${s.slug}` })),
)

const ARR_P = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)
const ARR_N = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export function Pager() {
  const { pathname } = useLocation()
  const i = flat.findIndex((s) => pathname.endsWith(s.to.split('/').pop() ?? ''))
  const at = i < 0 ? 0 : i
  const prev = at > 0 ? flat[at - 1] : null
  const next = at < flat.length - 1 ? flat[at + 1] : null
  const [dir] = useState<0 | 1 | -1>(0)
  const [flip, setFlip] = useState<'go-n' | 'go-p' | ''>('')
  const t = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!dir || !t.current) return
    const el = t.current
    el.classList.remove('fn', 'fp')
    void el.offsetWidth
    el.classList.add(dir > 0 ? 'fn' : 'fp')
  }, [dir, at])

  const flash = (d: 'n' | 'p') => {
    setFlip(d === 'n' ? 'go-n' : 'go-p')
    window.setTimeout(() => setFlip(''), 460)
  }

  return (
    <div className="p3">
      <div className="p3-row">
        <Link
          className={`b3d arr${prev ? '' : ' off'} ${flip === 'go-p' ? 'go-p' : ''}`}
          to={prev ? prev.to : '#'}
          aria-label="Section précédente"
          aria-disabled={!prev}
          onClick={(e) => {
            if (!prev) e.preventDefault()
            flash('p')
          }}
        >
          {ARR_P}
        </Link>
        <Link
          className={`b3d arr dark${next ? '' : ' off'} ${flip === 'go-n' ? 'go-n' : ''}`}
          to={next ? next.to : '#'}
          aria-label="Section suivante"
          aria-disabled={!next}
          onClick={(e) => {
            if (!next) e.preventDefault()
            flash('n')
          }}
        >
          {ARR_N}
        </Link>
      </div>

      <div className="b3d card p3-card">
        <div className="p3-meta">
          SECTION {String(at + 1).padStart(2, '0')} / {String(flat.length).padStart(2, '0')}
        </div>
        <div className="p3-title" ref={t}>
          {flat[at]?.title}
        </div>
        <div className="p3-dots">
          {flat.map((s, k) => (
            <span key={s.to} className={k === at ? 'a' : undefined} />
          ))}
        </div>
        <div className="p3-row between">
          {prev ? (
            <Link className="b3d pill prev" to={prev.to}>
              <i>{ARR_P}</i>Précédent
            </Link>
          ) : (
            <button className="b3d pill prev" disabled>
              <i>{ARR_P}</i>Précédent
            </button>
          )}
          {next ? (
            <Link className="b3d pill next" to={next.to}>
              Suivant<i>{ARR_N}</i>
            </Link>
          ) : (
            <button className="b3d pill next" disabled>
              Suivant<i>{ARR_N}</i>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
