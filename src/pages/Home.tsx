import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../data/course'
import { homeExercises, sectionExerciseCounts } from '../data/homeExercises'
import { papers } from '../data/examPapers'
import { readList } from '../lib/progress'
import '../home.css'

/* The Accueil, built from his own file: the hero with its figure, the four
   chapter cards that open the sections panel, the exercises of one chapter at
   a time with their ticks, and the five papers with their barème. The data is
   ours: the real twenty sections, the real thirty-nine exercises, the real
   papers. Nothing here is charged: one line per card, the way he drew it. */

const SHORT: Record<number, string> = {
  1: 'Événements, probabilités et variables aléatoires.',
  2: 'Décrire une série à une ou deux variables.',
  3: 'De l’échantillon à la population.',
  4: 'Décider avec un risque fixé.',
}

const DONE_KEY = 'exo-v1'
const tick = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12l5 5L20 6" />
  </svg>
)

const readDone = (): Set<number> => {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) ?? '{}')
    return new Set(Object.keys(raw?.done ?? {}).map(Number))
  } catch {
    return new Set()
  }
}

const writeDone = (set: Set<number>) => {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) ?? '{}')
    const done: Record<string, boolean> = {}
    set.forEach((n) => (done[String(n)] = true))
    localStorage.setItem(DONE_KEY, JSON.stringify({ ...raw, done }))
  } catch {
    /* private mode: the ticks simply do not persist */
  }
}

const S = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const ILL = [
  <svg viewBox="0 0 220 110" {...S} key="i1">
    <circle cx="16" cy="55" r="8" fill="currentColor" />
    <path d="M24 55L80 28M24 55L80 82M88 28L150 14M88 28L150 42M88 82L150 68M88 82L150 96" />
    <circle cx="84" cy="28" r="4" />
    <circle cx="84" cy="82" r="4" />
    <text x="46" y="32" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">A</text>
    <text x="46" y="84" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">Ā</text>
    <text x="158" y="18" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">P(A∩B)</text>
    <text x="158" y="46" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">P(A∩B̄)</text>
    <text x="158" y="72" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">…</text>
    <text x="158" y="100" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">…</text>
  </svg>,
  <svg viewBox="0 0 220 110" {...S} key="i2">
    <path d="M10 96h200" />
    <rect x="22" y="70" width="26" height="26" className="bgf" />
    <rect x="52" y="36" width="26" height="60" className="bgf" />
    <rect x="82" y="14" width="26" height="82" className="bgf" />
    <rect x="112" y="40" width="26" height="56" className="bgf" />
    <rect x="142" y="66" width="26" height="30" className="bgf" />
    <path d="M95 6v96" strokeDasharray="2 7" />
    <text x="100" y="10" fontSize="11" fontWeight="600" fill="currentColor" stroke="none">x̄</text>
    <text x="176" y="40" fontSize="13" fontWeight="600" fill="currentColor" stroke="none">s²</text>
    <path d="M174 50h28" />
  </svg>,
  <svg viewBox="0 0 220 110" {...S} key="i3">
    <circle cx="52" cy="55" r="42" />
    <circle cx="38" cy="42" r="3" fill="currentColor" />
    <circle cx="62" cy="38" r="3" fill="currentColor" />
    <circle cx="50" cy="66" r="3" fill="currentColor" />
    <circle cx="72" cy="68" r="3" fill="currentColor" />
    <circle cx="34" cy="72" r="3" />
    <path d="M104 55h28M124 47l8 8-8 8" />
    <text x="8" y="108" fontSize="9" fontWeight="600" fill="currentColor" stroke="none">population</text>
    <path d="M146 36v38M146 55h66M212 36v38" />
    <circle cx="179" cy="55" r="6" fill="currentColor" />
    <text x="158" y="28" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">x̄ ± t·s/√n</text>
    <text x="150" y="94" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">IC</text>
  </svg>,
  <svg viewBox="0 0 220 110" {...S} key="i4">
    <path d="M10 96h200" />
    <path d="M14 96C60 96 80 12 110 12S160 96 206 96" />
    <path d="M150 96V60M150 60l2-20" />
    <path d="M150 96c14-10 22 0 56 0Z" fill="currentColor" />
    <path d="M150 96V40" strokeDasharray="3 5" />
    <text x="112" y="108" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">H₀</text>
    <text x="176" y="76" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">rejet</text>
    <text x="142" y="32" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">seuil</text>
  </svg>,
]

export function Home() {
  const [panel, setPanel] = useState<number | null>(null)
  const [tab, setTab] = useState(1)
  const [done, setDone] = useState<Set<number>>(readDone)
  const read = useMemo(() => new Set(readList()), [])
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('hm-locked', panel !== null)
    return () => document.body.classList.remove('hm-locked')
  }, [panel])

  const toggleTheme = () => {
    const root = document.documentElement
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('ps-theme', next)
    } catch {
      /* private mode */
    }
  }

  const toggleDone = (n: number) => {
    setDone((prev) => {
      const next = new Set(prev)
      next.has(n) ? next.delete(n) : next.add(n)
      writeDone(next)
      return next
    })
  }

  const countFor = (num: string) =>
    sectionExerciseCounts[num] ?? homeExercises.filter((e) => e.section === num).length
  const chapterDone = (n: number) => chapters.find((c) => c.n === n)?.sections.filter((s) => read.has(s.num)).length ?? 0
  const pct = (n: number) => {
    const c = chapters.find((x) => x.n === n)
    if (!c) return 0
    return Math.round((chapterDone(n) / c.sections.length) * 100)
  }

  const list = homeExercises.filter((e) => e.chapter === tab)
  const levels: Array<['Facile' | 'Moyen' | 'Difficile', number]> = [
    ['Facile', 1],
    ['Moyen', 2],
    ['Difficile', 3],
  ]
  const worked = list.filter((e) => done.has(e.n)).length

  return (
    <div className={`hm${panel !== null ? ' hopen' : ''}`}>
      <section className="hero">
        <div className="t0">
          <span className="kick">COURS · EXERCICES · EXAMENS</span>
          <button className="tm" onClick={toggleTheme} aria-label="Changer de thème">
            <svg className="sn" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </svg>
            <svg className="mn" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 14.5A8.5 8.5 0 119.5 4 7 7 0 0020 14.5z" />
            </svg>
          </button>
        </div>
        <h1>
          <span>Statistique Inférentielle</span>
        </h1>
        <div className="bd2">
          <div className="lc">
            <p className="desc">
              Un cours complet en quatre chapitres, du dénombrement aux tests d’hypothèses : le cours
              rédigé, des exercices corrigés pas à pas et cinq sujets d’examen.
            </p>
            <div className="facts">
              <div>
                <b>4</b>
                <span>chapitres</span>
              </div>
              <div>
                <b>20</b>
                <span>sections</span>
              </div>
              <div>
                <b>39</b>
                <span>exercices</span>
              </div>
              <div>
                <b>5</b>
                <span>examens</span>
              </div>
            </div>
            <a className="go" href="#cours">
              Commencer le cours
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>
          <div className="card figure">
            <div className="face">
              <svg viewBox="0 0 340 225" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round">
                <defs>
                  <clipPath id="hm-t">
                    <path d="M20 190C85 190 115 16 170 16S255 190 320 190Z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#hm-t)" stroke="none">
                  <rect x="95" y="6" width="150" height="190" style={{ fill: 'var(--soft2)' }} />
                </g>
                <path className="draw" d="M20 190C85 190 115 16 170 16S255 190 320 190" />
                <path d="M10 190h320" />
                <path d="M170 16v174" strokeDasharray="2 8" />
                <path d="M95 202v12M245 202v12M95 208h150" strokeWidth={2.5} />
                <text x="208" y="150" textAnchor="middle" fontSize="16" fontWeight="600" fill="currentColor" stroke="none">
                  95 %
                </text>
              </svg>
              <div className="cap">
                <b>Fig. 1</b>Intervalle de confiance autour de la moyenne
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sec" id="cours">
        <h2>Le cours</h2>
        <p className="hint">
          <span className="mo">Glissez pour changer de chapitre, touchez pour ouvrir.</span>
          <span className="de">Cliquez sur un chapitre pour voir ses sections.</span>
        </p>
        <div className="rail" id="ch">
          {chapters.map((c, i) => (
            <a className="card" key={c.n} onClick={() => setPanel(i)}>
              <div className="face">
                <div className="ill">{ILL[i]}</div>
                <div className="tx">
                  <div className="kick">CHAPITRE 0{c.n}</div>
                  <h3>{c.title}</h3>
                  <p>{SHORT[c.n]}</p>
                  <div className="meta">
                    <span>
                      {c.sections.length} sections · {homeExercises.filter((e) => e.chapter === c.n).length} ex.
                    </span>
                    <span>{pct(c.n) === 0 ? 'Pas commencé' : pct(c.n) === 100 ? 'Terminé ✓' : `${pct(c.n)} % lu`}</span>
                  </div>
                  <div className="pb">
                    <i style={{ width: `${pct(c.n)}%` }} />
                  </div>
                  <div className="vsec">
                    <span>Voir les sections</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="hdots" id="d1">
          {chapters.map((c, i) => (
            <i key={c.n} className={i === 0 ? 'on' : undefined} />
          ))}
        </div>
      </div>

      <div className="duo">
        <div className="sec" id="exsec">
          <h2>Les exercices</h2>
          <p className="hint">
            39 exercices rangés par chapitre, puis par difficulté. Touchez un exercice pour le cocher quand
            vous l’avez travaillé.
          </p>
          <div className="chips">
            {chapters.map((c) => (
              <button key={c.n} className={`chip${c.n === tab ? ' on' : ''}`} onClick={() => setTab(c.n)}>
                <b>Ch. {c.n}</b>
                <small>
                  {c.title} · {homeExercises.filter((e) => e.chapter === c.n).length} exercices
                </small>
              </button>
            ))}
          </div>
          <div className="xw">
            <div className="card">
              <div className="face" id="xc">
                <div className="kick">CHAPITRE 0{tab}</div>
                <h3 style={{ fontSize: '1.02rem', margin: '5px 0 0' }}>{chapters.find((c) => c.n === tab)?.title}</h3>
                <div className="xs3">
                  {list.map((e) => (
                    <i key={e.n} className={done.has(e.n) ? 'd' : undefined} />
                  ))}
                </div>
                <div className="meta" style={{ margin: '0 0 4px' }}>
                  <span>
                    {worked} / {list.length} travaillés
                  </span>
                  <span>{list.length} exercices</span>
                </div>
                <div className="gps">
                  {levels.map(([label, lvl]) => {
                    const rows = list.filter((e) => (e.level === 'Facile' ? 1 : e.level === 'Moyen' ? 2 : 3) === lvl)
                    if (!rows.length) return null
                    return (
                      <div className="gp" key={label}>
                        <div className="gh">
                          <span>
                            <span className="lvl">
                              {[1, 2, 3].map((q) => (
                                <i key={q} className={q <= lvl ? 'f' : undefined} style={{ height: `${5 + q * 4}px` }} />
                              ))}
                            </span>
                            <b>{label}</b>
                          </span>
                          <span>{rows.length}</span>
                        </div>
                        {rows.map((e) => (
                          <div
                            className={`xr${done.has(e.n) ? ' d' : ''}`}
                            key={e.n}
                            onClick={() => toggleDone(e.n)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(ev) => {
                              if (ev.key === 'Enter' || ev.key === ' ') {
                                ev.preventDefault()
                                toggleDone(e.n)
                              }
                            }}
                          >
                            <span className="n">{String(e.n).padStart(2, '0')}</span>
                            <span className="t">{e.title}</span>
                            <span className="ckc">{tick}</span>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sec">
          <h2>Les examens</h2>
          <p className="hint">Cinq sujets corrigés. La barre montre le barème de chaque exercice.</p>
          <div className="rail" id="em">
            {papers.map((p) => {
              const pts = p.exercises.map((e) => Number(/\((\d+)\s*pts/.exec(e.title)?.[1] ?? 0))
              const total = Number(p.total.split(' ')[0])
              return (
                <Link className="card" key={`${p.year}-${p.session}`} to="/examens">
                  <div className="face">
                    <div className="hxh">
                      <span className="kick">{p.year}</span>
                      <span className={`pill${p.session === 'Normale' ? '' : ' r'}`}>{p.session}</span>
                    </div>
                    <div className="tot">
                      {total}
                      <small>points</small>
                    </div>
                    <div className="sg">
                      {pts.map((n, i) => (
                        <div key={i} style={{ flex: n }}>
                          <b>{n}</b>
                          <i />
                          <span>Ex {i + 1}</span>
                        </div>
                      ))}
                    </div>
                    <div className="hxf">
                      <span>
                        {pts.length} exercice{pts.length > 1 ? 's' : ''}
                      </span>
                      <span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 12l5 5L20 6" />
                        </svg>
                        Corrigé
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="hdots" id="d2">
            {papers.map((p) => (
              <i key={`${p.year}-${p.session}`} className={p === papers[0] ? 'on' : undefined} />
            ))}
          </div>
        </div>
      </div>

      <div className="end" />

      <div className="bd" onClick={() => setPanel(null)} />
      <div className="sht" ref={sheet}>
        <div className="grip" onClick={() => setPanel(null)}>
          <i />
        </div>
        {panel !== null && (
          <>
            <header>
              <button className="xb" onClick={() => setPanel(null)} aria-label="Fermer">
                ✕
              </button>
              <div className="kick">CHAPITRE 0{chapters[panel].n}</div>
              <h3>{chapters[panel].title}</h3>
            </header>
            <ol>
              {chapters[panel].sections.map((s) => {
                const n = countFor(s.num)
                return (
                  <li key={s.num}>
                    <Link
                      to={`/chapitre/${chapters[panel].n}/${s.num.replace('.', '-')}`}
                      onClick={() => setPanel(null)}
                    >
                      <span className="n">{s.num}</span>
                      <div>
                        <strong>{s.title}</strong>
                        {s.covers && <small>{s.covers}</small>}
                        {n > 0 && (
                          <span className="tag">
                            {n} exercice{n > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </>
        )}
      </div>
    </div>
  )
}
