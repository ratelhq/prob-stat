import katex from 'katex'
import { useMemo } from 'react'

type Props = {
  /** TeX source, without the $ delimiters. */
  children: string
  /** Short label shown to the right of a display formula on a wide screen. */
  tag?: string
  className?: string
  /** `def` states an object, `calc` is a computation, `result` closes one. */
  kind?: 'def' | 'calc' | 'result'
}

function render(tex: string, displayMode: boolean) {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
    output: 'html',
  })
}

/**
 * Inline mathematics. Kept for symbols inside a label or a heading only:
 * the course text and every answer carry their mathematics in display blocks.
 */
export function M({ children }: { children: string }) {
  const html = useMemo(() => render(children, false), [children])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * Display mathematics: its own block, centred, larger than the text around it.
 * The three kinds share one rhythm, so the eye always finds the maths in the
 * same place and with the same air around it.
 */
export function Formula({ children, tag, className = '', kind = 'calc' }: Props) {
  const html = useMemo(() => render(children, true), [children])
  return (
    <div className={`formula formula--${kind} ${className}`}>
      <div className="formula-body" dangerouslySetInnerHTML={{ __html: html }} />
      {tag ? <div className="formula-tag">{tag}</div> : null}
    </div>
  )
}

/** Several short formulas in one band: a row on desktop, stacked on a phone. */
export function FormulaRow({ items }: { items: string[] }) {
  return (
    <div className="formula-row">
      {items.map((tex) => (
        <div key={tex}>
          <span dangerouslySetInnerHTML={{ __html: render(tex, true) }} />
        </div>
      ))}
    </div>
  )
}

/**
 * The line an answer ends on: the result alone, marked off by a short ochre
 * rule, then the sentence that names it. The number never shares a line with
 * a word.
 */
export function Result({ value, sentence }: { value: string; sentence: string }) {
  const html = useMemo(() => render(value, true), [value])
  return (
    <div className="result">
      <div className="result-body" dangerouslySetInnerHTML={{ __html: html }} />
      <p className="course result-sentence">{sentence}</p>
    </div>
  )
}
