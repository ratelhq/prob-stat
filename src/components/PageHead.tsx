/**
 * One header on every page: his rule, two elements. The title in Instrument
 * Serif 400 at line-height 1, -0.02em, clamp(1.8rem, 7.4vw, 3.6rem), then the
 * subtitle 12px under it in sans at .95rem, muted. The meta line (page range,
 * reading time) is data, so it sits below at 12px and faint.
 * `rule` draws the hairline under the header; a page that already carries one
 * on its own section turns it off.
 */
export function PageHead({
  title,
  sub,
  meta,
  rule = true,
  className = '',
}: {
  title: React.ReactNode
  sub?: React.ReactNode
  meta?: React.ReactNode
  rule?: boolean
  className?: string
}) {
  return (
    <header className={`max-w-prose ${rule ? 'border-b border-line pb-8' : ''} ${className}`}>
      <h1 className="page-title">{title}</h1>
      {sub ? <p className="page-sub">{sub}</p> : null}
      {meta ? <p className="page-meta">{meta}</p> : null}
    </header>
  )
}
