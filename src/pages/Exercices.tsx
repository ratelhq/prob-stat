import { useEffect, useMemo, useRef, useState } from 'react'
import { ScreenHeader } from '../components/ScreenHeader'
import { chapters } from '../data/course'
import { chapterExercises } from '../data/chapterExercises'
import { exercises as section11 } from './Section11Exercises'
import { chapter2Exercises } from '../data/chapter2Exercises'
import { chapter3Exercises } from '../data/chapter3Exercises'
import { chapter4Exercises } from '../data/chapter4Exercises'
import { revisionExercises } from '../data/revisionExercises'
import type { ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'
import { Children, isValidElement, type ReactNode } from 'react'

/* Exercices, ported from his file: the counters, the sticky strip of section
   chips, the section page with its progress bar, and the cards that fold open
   on the statement, a hint and the worked answer step by step. The data is
   ours: twelve exercises, three in 1.1 and nine in 1.6. */

const all: ExerciseData[] = [
  ...section11,
  ...chapterExercises,
  ...chapter2Exercises,
  ...chapter3Exercises,
  ...chapter4Exercises,
  ...revisionExercises,
]
const LEVELS = ['Facile', 'Moyen', 'Difficile']
const PLURAL = ['faciles', 'moyens', 'difficiles']
const SINGLE = ['facile', 'moyen', 'difficile']
const KEY = 'exo-v1'

type State = { done: Record<string, boolean>; hint: Record<string, boolean>; ans: Record<string, boolean> }

const empty: State = { done: {}, hint: {}, ans: {} }

const read = (): State => {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Partial<State>
    return { done: parsed.done ?? {}, hint: parsed.hint ?? {}, ans: parsed.ans ?? {} }
  } catch {
    return empty
  }
}

/** One answer, cut into his steps: a paragraph is a step, and the display
    formula that follows it is that step's formula. A step can carry none, one
    or two. */
type Step = { text: ReactNode | null; fm: ReactNode[] }

function toSteps(answer: ReactNode): Step[] {
  const steps: Step[] = []
  const walk = (node: ReactNode) => {
    Children.toArray(node).forEach((child) => {
      if (!isValidElement(child)) return
      if (child.type === Formula) {
        const last = steps[steps.length - 1]
        if (last) last.fm.push(child)
        else steps.push({ text: null, fm: [child] })
        return
      }
      if (child.type === 'p' || (child.props as { children?: ReactNode }).children) {
        const { children } = child.props as { children?: ReactNode }
        if (child.type === 'p') {
          steps.push({ text: children, fm: [] })
        } else if (child.type === 'ul' || child.type === 'ol') {
          steps.push({ text: child, fm: [] })
        } else {
          walk(children)
        }
      }
    })
  }
  walk(answer)
  return steps
}

const bulb = (
  <svg
    viewBox="0 0 24 24"
    width={18}
    height={18}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
)

const levelIndex = (level: string) => Math.max(0, LEVELS.indexOf(level))

export function Exercices() {
  const [state, setState] = useState<State>(read)
  const [cur, setCur] = useState('1.1')
  const [open, setOpen] = useState<number | null>(null)
  const strip = useRef<HTMLElement>(null)
  const chips = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* a private window that refuses storage still gets the screen */
    }
  }, [state])

  const groups = useMemo(
    () =>
      chapters.map((c) => ({
        c: c.n,
        name: c.title,
        ids: c.sections.map((s) => s.num),
      })),
    [],
  )
  const order = useMemo(() => groups.flatMap((g) => g.ids), [groups])
  const titles = useMemo(() => {
    const map: Record<string, string> = {}
    chapters.forEach((c) => c.sections.forEach((s) => (map[s.num] = s.title)))
    return map
  }, [])

  const ofSection = (id: string) => all.filter((x) => x.section === id)
  const worked = all.filter((x) => state.done[String(x.n)]).length
  const sectionsWith = new Set(all.map((x) => x.section)).size

  const list = ofSection(cur)
  const chapterOf = (id: string) => chapters[Number(id.split('.')[0]) - 1]
  const ix = order.indexOf(cur)

  const go = (id: string) => {
    setCur(id)
    setOpen(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const chip = chips.current[id]
    if (chip && strip.current) {
      strip.current.scrollTo({
        left: chip.offsetLeft - strip.current.clientWidth / 2 + chip.offsetWidth / 2,
        behavior: 'smooth',
      })
    }
  }

  const toggle = (n: number) => setOpen((v) => (v === n ? null : n))

  const setFlag = (kind: 'hint' | 'ans', n: number, on: boolean) =>
    setState((s) => {
      const next: State = { ...s, [kind]: { ...s[kind], [n]: on } }
      if (kind === 'ans' && on) next.done = { ...s.done, [n]: true }
      return next
    })

  const counts = (xs: ExerciseData[]) => {
    const c = [0, 0, 0]
    xs.forEach((x) => c[levelIndex(x.level)]++)
    return c
      .map((n, k) => (n ? `${n} ${n > 1 ? PLURAL[k] : SINGLE[k]}` : ''))
      .filter(Boolean)
      .join(' · ')
  }

  return (
    <main className="accueil a-page ex-page">
      <ScreenHeader>Exercices</ScreenHeader>

      <p className="ex-lead">
        Entraîne-toi section par section : lis l’énoncé, demande un indice si tu bloques, puis ouvre la correction pour
        te vérifier.
      </p>

      <div className="ex-stats">
        <div>
          <b>{all.length}</b>
          <span>exercices</span>
        </div>
        <div>
          <b>{sectionsWith}</b>
          <span>sections</span>
        </div>
        <div>
          <b>{worked}</b>
          <span>travaillés</span>
        </div>
      </div>

      <nav className="ex-strip" aria-label="Sections" ref={strip}>
        {groups.map((g) => (
          <div className={chapterOf(cur).n === g.c ? 'ex-grp on' : 'ex-grp'} key={g.c}>
            <span className="ex-gl">
              Ch. {g.c} · {g.name}
            </span>
            <div className="ex-track">
              {g.ids.map((id) => {
                const has = ofSection(id).length > 0
                const on = id === cur
                return (
                  <button
                    type="button"
                    key={id}
                    ref={(el) => {
                      chips.current[id] = el
                    }}
                    className={`ex-chip${has ? ' has' : ''}${on ? ' on' : ''}`}
                    aria-label={`Section ${id}`}
                    aria-current={on ? 'true' : undefined}
                    onClick={() => go(id)}
                  >
                    {id}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <header className="ex-sec">
        <div className="ex-big">{cur}</div>
        <div>
          <small>
            Chapitre {chapterOf(cur).n} · {chapterOf(cur).title}
          </small>
          <h2>{titles[cur] ?? `Section ${cur}`}</h2>
        </div>
      </header>

      <div className="ex-subrow">
        <p className="ex-sub">
          {list.length
            ? `${list.length} exercice${list.length > 1 ? 's' : ''} · ${counts(list)}`
            : 'Aucun exercice pour l’instant'}
        </p>
        <div className="ex-nvs">
          <button
            type="button"
            className="ex-nv"
            aria-label="Section précédente"
            disabled={ix <= 0}
            onClick={() => ix > 0 && go(order[ix - 1])}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.5 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="ex-nv"
            aria-label="Section suivante"
            disabled={ix < 0 || ix >= order.length - 1}
            onClick={() => ix >= 0 && ix < order.length - 1 && go(order[ix + 1])}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {list.length ? (
        <>
          <div className="ex-prog">
            <div className="ex-seg">
              {list.map((x) => (
                <i key={x.n} className={state.done[String(x.n)] ? 'on' : undefined} />
              ))}
            </div>
            <span className="ex-pc">
              {list.filter((x) => state.done[String(x.n)]).length} / {list.length}
            </span>
          </div>

          <div className="ex-list">
            {list.map((x, i) => {
              const n = String(x.n)
              const isOpen = open === x.n
              const done = !!state.done[n]
              const steps = toSteps(x.answer)
              return (
                <article
                  key={x.n}
                  className={`ex-card${isOpen ? ' open' : ''}${done ? ' done' : ''}`}
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className="ex-chead"
                    aria-expanded={isOpen}
                    aria-controls={`exb-${x.n}`}
                    onClick={() => toggle(x.n)}
                  >
                    <span className="ex-badge">
                      <b>{x.n}</b>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path pathLength="1" d="M5.5 12.5l4.2 4.2 8.8-9.4" />
                      </svg>
                    </span>
                    <span className="ex-tt">
                      <strong>{x.title}</strong>
                      <span className="ex-meta">
                        Exercice {x.n}
                        <span className="ex-dots">
                          {[0, 1, 2].map((k) => (
                            <i key={k} className={k <= levelIndex(x.level) ? 'f' : undefined} />
                          ))}
                        </span>
                        {x.level}
                      </span>
                    </span>
                    <svg className="ex-chev" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9.5l6 6 6-6" />
                    </svg>
                  </button>

                  <div className={isOpen ? 'ex-fold on' : 'ex-fold'} id={`exb-${x.n}`}>
                    <div>
                      <div className="ex-body">
                        <span className="ex-lab">Énoncé</span>
                        <div className="ex-stm">{x.statement}</div>

                        <div className="ex-acts">
                          <button
                            type="button"
                            className="ex-pill"
                            aria-expanded={!!state.hint[n]}
                            onClick={() => setFlag('hint', x.n, !state.hint[n])}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path className={state.hint[n] ? 'ex-v off' : 'ex-v'} d="M12 5v14" />
                            </svg>
                            Indice
                          </button>
                          <button
                            type="button"
                            className="ex-pill ink"
                            aria-expanded={!!state.ans[n]}
                            onClick={() => setFlag('ans', x.n, !state.ans[n])}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path className={state.ans[n] ? 'ex-v off' : 'ex-v'} d="M12 5v14" />
                            </svg>
                            Correction
                          </button>
                        </div>

                        <div className={state.hint[n] ? 'ex-fold on' : 'ex-fold'}>
                          <div>
                            <div
                              className="ex-hint-panel"
                              data-open={state.hint[n] ? '' : undefined}
                            >
                              <div className="ex-hint">
                                <span className="ex-hint-icon">{bulb}</span>
                                <div className="course">{x.hint}</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className={state.ans[n] ? 'ex-fold on' : 'ex-fold'}>
                          <div>
                            <div
                              className="ex-answer-panel ex-ab"
                              data-open={state.ans[n] ? '' : undefined}
                            >
                              <div
                                className="ex-answer"
                                style={{ '--n': steps.length } as React.CSSProperties}
                              >
                                {steps.map((step, k) => (
                                  <div className="ex-step" key={k} style={{ '--i': k } as React.CSSProperties}>
                                    {step.text}
                                    {step.fm}
                                  </div>
                                ))}
                                {x.result ? (
                                  <div className="ex-final">
                                    <span className="ex-label">Réponse</span>
                                    <Formula>{x.result.value}</Formula>
                                    <p
                                      className="ex-step ex-final-sentence"
                                      style={{ '--i': steps.length } as React.CSSProperties}
                                    >
                                      {x.result.sentence}
                                    </p>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </>
      ) : (
        <div className="ex-empty">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <rect x="14" y="8" width="36" height="48" rx="6" />
            <path d="M23 22h18M23 32h18M23 42h9" strokeDasharray="1 5" />
          </svg>
          <h3>Pas encore d’exercices ici</h3>
          <p>
            La section {cur} n’en propose pas pour le moment. Tu en trouveras en 1.1 et en 1.6.
          </p>
          <button type="button" className="ex-pill ink" onClick={() => go('1.6')}>
            Ouvrir la section 1.6
          </button>
        </div>
      )}
    </main>
  )
}
