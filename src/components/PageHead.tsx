/**
 * One header on every page: the small caps label, the title, the subtitle,
 * and an optional meta line. The title is one size everywhere, from his rule:
 * Instrument Serif 400, line-height 1, -0.02em, clamp(1.8rem, 7.4vw, 3.6rem).
 * `rule` draws the hairline under the header; a page that already carries one
 * on its own section turns it off.
 */
export function PageHead({
  eyebrow,
  title,
  sub,
  meta,
  rule = true,
  className = '',
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  sub?: React.ReactNode
  meta?: React.ReactNode
  rule?: boolean
  className?: string
}) {
  return (
    <header className={`max-w-prose ${rule ? 'border-b border-line pb-8' : ''} ${className}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="page-title">{title}</h1>
      {sub ? <p className="page-sub">{sub}</p> : null}
      {meta ? <p className="page-meta">{meta}</p> : null}
    </header>
  )
}
