import katex from 'katex'
import { useMemo } from 'react'

type Props = {
  /** TeX source, without the $ delimiters. */
  children: string
  /** Short label shown to the right of a display formula on a wide screen. */
  tag?: string
  className?: string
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
 * Inline mathematics, set in the flow of the sentence. Fractions inside a
 * sentence are written with \dfrac so they stay stacked and readable.
 */
export function M({ children }: { children: string }) {
  const html = useMemo(() => render(children, false), [children])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * Display mathematics: its own block, centred, larger than the text around it.
 * No box, no fill, nothing around it but space.
 */
export function Formula({ children, tag, className = '' }: Props) {
  const html = useMemo(() => render(children, true), [children])
  return (
    <div className={`formula ${className}`}>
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
