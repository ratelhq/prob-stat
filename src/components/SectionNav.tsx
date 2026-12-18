/* His section navigator, ported: the four chapters as square cells with their
   numerals, a ruler of section ticks under them, and the readout of the section
   on screen. Square edges, hairlines, one sliding ink bar per row. Colours come
   from the app's own tokens, so the switch drives it. */

export type NavChapter = { c: number; name: string; ids: string[] }

export function SectionNav({
  chapters,
  current,
  count,
  title,
  onPick,
}: {
  chapters: NavChapter[]
  current: string
  /** How many exercises a section holds: zero leaves the green square off. */
  count: (id: string) => number
  title: (id: string) => string
  onPick: (id: string) => void
}) {
  const c = Number(current.split('.')[0])
  const chapter = chapters.find((x) => x.c === c) ?? chapters[0]
  const i = Math.max(0, chapter.ids.indexOf(current))
  const n = chapter.ids.length
  const here = count(current)

  return (
    <>
      <div className="sn-sticky">
      <div className="sn-chs">
        <i className="sn-bar" style={{ transform: `translateX(${(c - 1) * 100}%)` }} />
        {chapters.map((ch) => (
          <button
            type="button"
            key={ch.c}
            className={ch.c === c ? 'sn-ch on' : 'sn-ch'}
            onClick={() => onPick(`${ch.c}.1`)}
            aria-current={ch.c === c ? 'true' : undefined}
          >
            <b>{String(ch.c).padStart(2, '0')}</b>
            <span>{ch.name}</span>
          </button>
        ))}
      </div>

      <div
        className="sn-secs"
        style={{ '--n': n, '--i': i } as React.CSSProperties}
      >
        {chapter.ids.map((id) => {
          const has = count(id) > 0
          const on = id === current
          return (
            <button
              type="button"
              key={id}
              className={`sn-sc${has ? ' has' : ''}${on ? ' on' : ''}`}
              onClick={() => onPick(id)}
              aria-label={`Section ${id}`}
              aria-current={on ? 'true' : undefined}
            >
              {id}
            </button>
          )
        })}
      </div>
      </div>

      <div className="sn-read" key={current}>
        <span className="sn-num">{current}</span>
        <div>
          <h2>{title(current)}</h2>
          <p className={here > 0 ? 'has' : undefined}>
            {here > 0 ? `${here} exercice${here > 1 ? 's' : ''}` : 'Aucun exercice pour l’instant'}
          </p>
        </div>
      </div>
    </>
  )
}
