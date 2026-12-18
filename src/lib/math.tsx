import katex from 'katex'
import { useMemo } from 'react'

type Props = {
  /** TeX source, without the $ delimiters. */
  children: string
  /** Display mode renders as its own block. */
  block?: boolean
  /** Short label shown to the right of a display formula, e.g. "définition". */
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

/** Inline mathematics, set in the flow of the sentence. */
export function M({ children }: { children: string }) {
  const html = useMemo(() => render(children, false), [children])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * A display formula laid out on the page: no box, no fill. A hairline runs
 * under it and an optional tag sits on the right, the way a printed course
 * numbers its formulas.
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
