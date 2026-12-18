/**
 * Where the page comes from. Each document is drawn as its own PDF sheet, and
 * the sheet is different for each kind of document: a course sheet with its
 * text lines, a TD corrigé with its tick and its bulleted list, an exam with
 * its numbered boxes, slides as two stacked cards. The pages this section
 * actually uses are swept by a highlighter.
 *
 * Ported from his Sources prototype: the structure, the 76 px sheet in a
 * two-column grid, the alternating tilt, the stagger, the pages pill and the
 * sentence underneath are his. Only the palette values are ours.
 */
export type SourceItem = {
  /** What kind of document this is: support de cours, TD corrigé, sujet. */
  kind?: string
  /** The file's real name, exactly as it was given to us. */
  name: string
  /** The page range it covers, e.g. « p. 4 à 6 ». */
  pages: string
  /** What those pages provide. */
  covers: string
}

/** How many pages the range covers: that is how many lines get highlighted. */
function pageCount(pages: string): number {
  const nums = pages.match(/\d+/g) ?? []
  if (nums.length < 2) return 1
  return Math.max(1, Number(nums[1]) - Number(nums[0]) + 1)
}

const INK = { fill: 'rgb(var(--ink))' } as const
const TINT = { fill: 'rgb(var(--tint))' } as const

function Hl({ x, y, w, h, k }: { x: number; y: number; w: number; h: number; k: number }) {
  return (
    <rect
      className="src-hl"
      style={{ '--k': k } as React.CSSProperties}
      x={x}
      y={y}
      width={w}
      height={h}
      rx={3}
    />
  )
}

function Badge({ y }: { y: number }) {
  return (
    <>
      <rect x={43} y={y} width={26} height={12} rx={4} style={INK} />
      <text
        x={56}
        y={y + 8.7}
        textAnchor="middle"
        fontSize={7}
        fontWeight={700}
        fill="rgb(var(--paper))"
        fontFamily="Inter"
      >
        PDF
      </text>
    </>
  )
}

function Sheet({ pages }: { pages: string }) {
  const n = pageCount(pages)
  /* One drawing for every row, whatever the document: his plain page, its grey
     lines, the highlighted range and the PDF badge. */
  const body: React.ReactNode[] = [
    <rect key="t" x={12} y={28} width={22} height={4} rx={2} style={INK} />,
  ]
  for (let i = 0; i < 5; i++) {
    const y = 38 + i * 7.5
    body.push(<rect key={`l${i}`} x={12} y={y} width={i === 4 ? 24 : 40} height={3.4} rx={1.7} style={TINT} />)
    if (i < Math.min(n, 4)) body.push(<Hl key={`h${i}`} x={9} y={y - 2.6} w={46} h={8.4} k={i} />)
  }
  body.push(<Badge key="b" y={64} />)

  return (
    <svg viewBox="0 0 72 84" aria-hidden="true">
      <path d="M4 6a4 4 0 014-4h32l20 20v52a4 4 0 01-4 4H8a4 4 0 01-4-4z" fill="rgb(var(--plate))" />
      <path d="M40 2v14a6 6 0 006 6h14z" style={TINT} />
      {body}
    </svg>
  )
}

const bookmark = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 1h7A1.5 1.5 0 0111 2.5V11L6 8 1 11V2.5A1.5 1.5 0 012.5 1z" />
  </svg>
)

export function Sources({ items, note }: { items: SourceItem[]; note?: string }) {
  return (
    <section className="mt-14">
      <div className="sources-head">
        <h2>Sources</h2>
        <span className="sources-count">
          {items.length > 1 ? `${items.length} documents` : '1 document'}
        </span>
      </div>

      <p className="sources-sub">Les documents d’où vient cette section, pour vérifier dans l’original.</p>

      <ol className="sources-list">
        {items.map((source, i) => {
          const ext = source.name.match(/\.[^.]+$/)?.[0] ?? ''
          const stem = ext ? source.name.slice(0, -ext.length) : source.name
          return (
            <li key={`${source.name}-${source.pages}`}>
              <div className="src" style={{ '--i': i } as React.CSSProperties}>
                <span className="src-sheet">
                  <Sheet pages={source.pages} />
                </span>
                <span className="src-body">
                  <span className="src-kind">{source.kind ?? 'Document'}</span>
                  <span className="src-file">
                    {stem}
                    <span className="src-ext">{ext}</span>
                  </span>
                  <span className="src-pages">
                    {bookmark}
                    {source.pages}
                  </span>
                  <span className="src-covers">{source.covers}</span>
                </span>
              </div>
            </li>
          )
        })}
      </ol>

      {note ? <p className="sources-tip">{note}</p> : null}
    </section>
  )
}
