/* His section navigator, ported: the four chapters as square cells with their
   numerals, a ruler of section ticks under them, and the readout of the section
   on screen. Square edges, hairlines, one sliding ink bar per row. Colours come
   from the app's own tokens, so the switch drives it. The ruler scrolls
   sideways under the finger, a cell at a time, and the current cell comes back
   into view whenever the section changes. */

import { useEffect, useRef } from 'react'

export type NavChapter = { c: number; name: string; ids: string[] }

/* Where a chapter name may split when its cell is narrow. Soft hyphens only take
   effect when the word does not fit, and they put the hyphen on a syllable, so
   a long name wraps like French prose instead of breaking anywhere. */
const BREAKS: Record<string, string> = {
  'Notions de probabilités et variables aléatoires': 'Notions de probabi\u00ADlités et variables aléatoires',
  'Statistique descriptive': 'Statistique descrip\u00ADtive',
  'Échantillonnage et estimation': 'Échantillon\u00ADnage et estimation',
  'Tests d’hypothèses': 'Tests d’hy\u00ADpothèses',
}

const label = (name: string) => BREAKS[name] ?? name

export function SectionNav({
  chapters,
  current,
  count,
  title,
  onPick,
}: {
  chapters: NavChapter[]
  current: string
  /** How many exercises a section holds. */
  count: (id: string) => number
  title: (id: string) => string
  onPick: (id: string) => void
}) {
  const c = Number(current.split('.')[0])
  const chapter = chapters.find((x) => x.c === c) ?? chapters[0]
  const i = Math.max(0, chapter.ids.indexOf(current))
  const n = chapter.ids.length
  const here = count(current)

  const ruler = useRef<HTMLDivElement>(null)
  const cells = useRef<Record<string, HTMLButtonElement | null>>({})
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; dx: number; live: boolean } | null>(null)

  // One swipe on the ruler moves one section and the ruler slides to it. The
  // ruler follows the finger while it travels, then settles square on the cell
  // that is now current. The finger belongs to the ruler, so the page keeps
  // scrolling vertically under it (touch-action: pan-y).
  const down = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, dx: 0, live: true }
    if (track.current) track.current.style.transition = 'none'
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || !d.live) return
    const dx = e.clientX - d.x
    if (!d.dx && Math.abs(dx) < Math.abs(e.clientY - d.y) + 4) return
    d.dx = dx
    const at = (dx < 0 && i === n - 1) || (dx > 0 && i === 0)
    if (track.current) track.current.style.transform = `translate3d(${at ? dx * 0.3 : dx}px, 0, 0)`
  }
  const up = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (track.current) {
      track.current.style.transition = ''
      track.current.style.transform = ''
    }
    if (!d) return
    const dx = e.clientX - d.x || d.dx
    if (dx < -40 && i < n - 1) onPick(chapter.ids[i + 1])
    else if (dx > 40 && i > 0) onPick(chapter.ids[i - 1])
  }

  // The section changed by tap, by swipe or by the arrows: bring its cell back
  // to the middle of the ruler, without moving the page itself.
  useEffect(() => {
    const box = ruler.current
    const cell = cells.current[current]
    if (!box || !cell) return
    const left = cell.offsetLeft - (box.clientWidth - cell.offsetWidth) / 2
    box.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [current])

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
              <span>{label(ch.name)}</span>
            </button>
          ))}
        </div>

        <div
          className="sn-secs"
          ref={ruler}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <div className="sn-track" ref={track} style={{ '--n': n, '--i': i } as React.CSSProperties}>
            {chapter.ids.map((id) => {
              const on = id === current
              return (
                <button
                  type="button"
                  key={id}
                  ref={(el) => {
                    cells.current[id] = el
                  }}
                  className={on ? 'sn-sc on' : 'sn-sc'}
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
      </div>

      <div className="sn-read" key={current}>
        <span className="sn-num">{current}</span>
        <div>
          <h2>{title(current)}</h2>
          <p>{here > 0 ? `${here} exercice${here > 1 ? 's' : ''}` : 'Aucun exercice pour l’instant'}</p>
        </div>
      </div>
    </>
  )
}
