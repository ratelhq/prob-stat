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

type SheetKind = 'course' | 'td' | 'exam' | 'slides'

function kindOf(kind?: string): SheetKind {
  const k = (kind ?? '').toLowerCase()
  if (k.includes('diapo') || k.includes('beamer')) return 'slides'
  if (k.includes('examen') || k.includes('sujet')) return 'exam'
  if (k.includes('td') || k.includes('corrig')) return 'td'
  return 'course'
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
        fontFamily="Inter, system-ui, sans-serif"
      >
        PDF
      </text>
    </>
  )
}

function Sheet({ kind, pages }: { kind?: string; pages: string }) {
  const t = kindOf(kind)
  const n = pageCount(pages)
  const body: React.ReactNode[] = []

  if (t === 'course') {
    body.push(<rect key="t" x={12} y={28} width={22} height={4} rx={2} style={INK} />)
    for (let i = 0; i < 5; i++) {
      const y = 38 + i * 7.5
      body.push(
        <rect
          key={`l${i}`}
          x={12}
          y={y}
          width={i === 4 ? 24 : 40}
          height={3.4}
          rx={1.7}
          style={TINT}
        />,
      )
      if (i < Math.min(n, 4)) body.push(<Hl key={`h${i}`} x={9} y={y - 2.6} w={46} h={8.4} k={i} />)
    }
    body.push(<Badge key="b" y={64} />)
  } else if (t === 'td') {
    body.push(
      <path
        key="tick"
        d="M12 29l3 3 5-6"
        stroke="rgb(var(--ink))"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />,
      <rect key="t" x={25} y={28} width={14} height={4} rx={2} style={INK} />,
    )
    for (let i = 0; i < 3; i++) {
      const y = 42 + i * 10
      body.push(
        <circle key={`c${i}`} cx={15} cy={y + 1.7} r={3.2} style={INK} />,
        <rect key={`a${i}`} x={22} y={y} width={32} height={3.4} rx={1.7} style={TINT} />,
        <rect key={`b${i}`} x={22} y={y + 5} width={20} height={3} rx={1.5} style={TINT} />,
      )
      if (i < Math.min(n, 3)) body.push(<Hl key={`h${i}`} x={9} y={y - 3} w={46} h={12} k={i} />)
    }
    body.push(<Badge key="b" y={66} />)
  } else if (t === 'exam') {
    body.push(<rect key="t" x={12} y={28} width={20} height={4} rx={2} style={INK} />)
    for (let i = 0; i < 3; i++) {
      const y = 41 + i * 10
      body.push(
        <rect key={`x${i}`} x={12} y={y - 1.3} width={6} height={6} rx={1.8} style={TINT} />,
        <rect key={`a${i}`} x={22} y={y} width={30} height={3.4} rx={1.7} style={TINT} />,
      )
      if (i < Math.min(n, 3)) body.push(<Hl key={`h${i}`} x={9} y={y - 3.5} w={46} h={10.6} k={i} />)
    }
    body.push(<Badge key="b" y={66} />)
  } else {
    const back = <rect key="back" x={10} y={12} width={56} height={42} rx={5} style={TINT} />
    body.push(
      back,
      <rect key="front" x={3} y={18} width={56} height={42} rx={5} fill="rgb(var(--plate))" />,
      <rect key="t" x={9} y={25} width={22} height={4} rx={2} style={INK} />,
      <path
        key="curve"
        d="M9 54c5 0 6-13 11-13s6 13 11 13"
        stroke="rgb(var(--ink))"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
      />,
      <rect key="a" x={38} y={37} width={14} height={3} rx={1.5} style={TINT} />,
      <rect key="b" x={38} y={43} width={14} height={3} rx={1.5} style={TINT} />,
      <rect key="c" x={38} y={49} width={10} height={3} rx={1.5} style={TINT} />,
      <Hl key="h0" x={6} y={22} w={50} h={10} k={0} />,
    )
    if (n > 1) body.push(<Hl key="h1" x={6} y={34} w={50} h={20} k={1} />)
    body.push(<Badge key="badge" y={54} />)
  }

  const page =
    t === 'slides' ? null : (
      <>
        <path d="M4 6a4 4 0 014-4h32l20 20v52a4 4 0 01-4 4H8a4 4 0 01-4-4z" fill="rgb(var(--plate))" />
        <path d="M40 2v14a6 6 0 006 6h14z" style={TINT} />
      </>
    )

  return (
    <svg viewBox="0 0 72 84" aria-hidden="true">
      {page}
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
                  <Sheet kind={source.kind} pages={source.pages} />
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
