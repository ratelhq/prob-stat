import { Children, useId, useState } from 'react'
import { Formula } from '../lib/math'

export type ExerciseData = {
  n: number
  level: 'Facile' | 'Moyen' | 'Difficile'
  title: string
  statement: React.ReactNode
  /** What the exercise asks you to compute, as a display formula. */
  find?: string
  hint?: React.ReactNode
  /** The written answer: prose, blocks of mathematics, then the result last. */
  answer: React.ReactNode
}

/** A remark beside the reasoning: the trap, a control, a reminder. */
export function Note({ children }: { children: React.ReactNode }) {
  return <div className="mt-4 border-l border-line pl-4 text-[0.9rem] text-soft">{children}</div>
}

const LEVEL: Record<ExerciseData['level'], number> = { Facile: 1, Moyen: 2, Difficile: 3 }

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

/**
 * One exercise, ported from his exercises file: a row that opens. The number is
 * outlined until the row opens, the panel collapses with a grid track, the
 * formula boxes are his, and the answer arrives step by step and ends with the
 * result sweeping in from the left.
 */
export function Exercise({ data }: { data: ExerciseData }) {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const id = useId()

  /* The last block of the answer is the result: it gets the sweep. */
  const parts = Children.toArray(data.answer)
  const steps = parts.slice(0, -1)
  const result = parts[parts.length - 1]

  const closed = { inert: '' } as Record<string, string>

  return (
    <section className="ex">
      <button
        type="button"
        className="ex-head"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ex-num">{data.n}</span>
        <span className="ex-title">{data.title}</span>
        <span className="ex-tag" data-level={LEVEL[data.level]}>
          <i />
          <i />
          <i />
          <span>{data.level}</span>
        </span>
        <span className="ex-icon" aria-hidden="true" />
      </button>

      <div className="ex-panel" id={id} data-open={open ? '' : undefined} {...(open ? {} : closed)}>
        <div className="ex-inner">
          <div className="ex-body">
            <span className="ex-label">Question</span>
            <div className="ex-question">{data.statement}</div>

            {data.find ? (
              <div className="ex-find">
                <span className="ex-label">À trouver</span>
                <Formula>{data.find}</Formula>
              </div>
            ) : null}

            <div className="ex-actions">
              {data.hint ? (
                <button
                  type="button"
                  className="ex-btn ex-hint-btn"
                  aria-expanded={hint}
                  onClick={() => setHint((v) => !v)}
                >
                  {bulb}
                  <span>Indice</span>
                </button>
              ) : null}
              <button
                type="button"
                className="ex-btn ex-reveal"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? 'Masquer la réponse' : 'Montrer la réponse'}
              </button>
            </div>

            {data.hint ? (
              <div
                className="ex-panel ex-hint-panel"
                data-open={hint ? '' : undefined}
                {...(hint ? {} : closed)}
              >
                <div className="ex-inner">
                  <div className="ex-hint">
                    <span className="ex-hint-icon">{bulb}</span>
                    <div className="course">{data.hint}</div>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="ex-panel ex-answer-panel" data-open={open ? '' : undefined}>
              <div className="ex-inner">
                <div className="ex-answer" style={{ '--n': steps.length } as React.CSSProperties}>
                  {steps.map((step, i) => (
                    <div className="ex-step" key={i} style={{ '--i': i } as React.CSSProperties}>
                      {step}
                    </div>
                  ))}
                  <div className="ex-final">
                    <span className="ex-label">Réponse</span>
                    {result}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** A series of exercises in one list: a hairline above each row and one below. */
export function ExerciseList({ items }: { items: ExerciseData[] }) {
  return (
    <div className="exercise-list">
      {items.map((item) => (
        <Exercise key={item.n} data={item} />
      ))}
    </div>
  )
}
