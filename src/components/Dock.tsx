import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { chapters } from '../data/course'
import { SECTIONS, dock, dockColumn, sectionIndex } from '../lib/sections'

const BLOB = 60

/** The twenty sections of the course, flat, in the order the histogram shows
    them: the sheet counts them and the caption names the chapter. */
const sections = chapters.flatMap((chapter) =>
  chapter.sections.map((section) => {
    const written = section.status === 'written' && !!section.slug
    return {
      num: section.num,
      title: section.title,
      chapterN: chapter.n,
      chapterTitle: chapter.title,
      written,
      to: written ? `/chapitre/${chapter.slug}/${section.slug}` : `/chapitre/${chapter.slug}`,
      firstOfChapter: section.num === chapter.sections[0]?.num,
    }
  }),
)

/** His curve: one bar per section, heights on a bell. */
function barHeight(i: number, n: number) {
  const x = -2.1 + (i + 0.5) * (4.2 / n)
  return Math.round(24 + 96 * Math.exp(-x * x * 0.425))
}

const LIFT = [-10, -4, -1.5]

export function Dock({
  open,
  onOpen,
  onClose,
}: {
  open: boolean
  onOpen: () => void
  onClose: () => void
}) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [hidden, setHidden] = useState(false)
  const [sel, setSel] = useState(0)
  /* The tab the blob is nearest to while a finger is down; null when nothing
     is being dragged, and the route decides as usual. */
  const [liveActive, setLiveActive] = useState<number | null>(null)
  const [commitMs, setCommitMs] = useState<number | null>(null)
  const [capIn, setCapIn] = useState(0)
  const hist = useRef<HTMLDivElement>(null)
  const scrubbing = useRef(false)
  const blob = useRef<HTMLSpanElement>(null)
  const disc = useRef<HTMLSpanElement>(null)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const orb = useRef<HTMLButtonElement>(null)
  const cur = sectionIndex(pathname)
  const target = useRef(0)
  target.current = open ? 2 : dockColumn(cur)

  const centreOf = useCallback(
    (el: HTMLElement | null) => (el ? el.offsetLeft + el.offsetWidth / 2 - BLOB / 2 : 0),
    [],
  )

  /* Three motions, and the class is only touched when the motion changes, never
     inside the move handler: 'instant' for the first placement, 'drag' for the
     finger (a short linear transition, so the blob feels attached without
     lagging), 'settle' for the release, with the same easing a tap uses. */
  const mode = useRef<'instant' | 'drag' | 'settle'>('instant')
  /* The goo blob is the liquid: it travels with the finger. The tinted disc is
     the marker: it belongs to the active tab and only moves when the active
     tab changes, on a short ease of its own. */
  const setBlob = useCallback((x: number, next: 'instant' | 'drag' | 'settle' | 'commit', dur?: number) => {
    const b = blob.current
    if (!b) return
    if (next === 'commit') {
      b.classList.remove('no-anim', 'drag-anim')
      b.style.transitionDuration = `${dur ?? 280}ms`
      b.style.transitionTimingFunction = 'cubic-bezier(0.22, 1, 0.36, 1)'
      mode.current = 'settle'
    } else if (b.style.transitionDuration) {
      b.style.transitionDuration = ''
      b.style.transitionTimingFunction = ''
      mode.current = 'instant'
    }
    if (mode.current !== next && next !== 'commit') {
      b.classList.toggle('no-anim', next === 'instant')
      b.classList.toggle('drag-anim', next === 'drag')
      mode.current = next
    }
    b.style.transform = `translateX(${x}px)`
  }, [])

  const setDisc = useCallback((x: number, dur = 0) => {
    const d = disc.current
    if (!d) return
    if (dur) {
      d.classList.remove('no-anim')
      d.style.transitionDuration = `${dur}ms`
      d.style.transitionTimingFunction = 'cubic-bezier(0.3, 1.45, 0.5, 1)'
    } else {
      d.classList.add('no-anim')
      d.style.transitionDuration = ''
    }
    d.style.transform = `translateX(${x + 7}px)`
    if (!dur) {
      void d.offsetWidth
      d.classList.remove('no-anim')
    }
  }, [])

  const columnCentre = useCallback(
    (column: number) => {
      if (column === 2) return centreOf(orb.current)
      return centreOf(tabs.current[column < 2 ? column : column - 1] ?? null)
    },
    [centreOf],
  )

  useEffect(() => {
    dock.setBlobAt = setBlob
    dock.columnCentre = columnCentre
    dock.isSheetOpen = () => open
    dock.setActive = setLiveActive
    dock.setCommit = setCommitMs
  }, [setBlob, columnCentre, open])

  // The page changed: the blob re-seats on the tab that is now current.
  useEffect(() => {
    setBlob(columnCentre(open ? 2 : dockColumn(cur)), 'settle')
  }, [cur, open, setBlob, columnCentre])

  // The disc is the marker, not the liquid: it stays centred on the active tab
  // (the one whose icon is lit, including mid-drag) and only moves when that
  // tab changes, on a short ease of its own.
  const seated = useRef(false)
  useEffect(() => {
    const col = open ? 2 : dockColumn(liveActive ?? cur)
    setDisc(columnCentre(col), seated.current ? 200 : 0)
    seated.current = true
  }, [cur, open, liveActive, setDisc, columnCentre])

  // First paint, rotation and the fonts landing: placed, not animated.
  useEffect(() => {
    const place = () => {
      setBlob(columnCentre(open ? 2 : dockColumn(cur)), 'instant')
      setDisc(columnCentre(open ? 2 : dockColumn(cur)))
    }
    place()
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place).catch(() => {})
    return () => window.removeEventListener('resize', place)
  }, [setBlob, setDisc, columnCentre, open, cur])

  // The dock steps out of the way while you read down, and comes back up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      if (open) return
      const y = window.scrollY
      const d = y - last
      const max = document.documentElement.scrollHeight - window.innerHeight
      last = y
      if (y < 24 || y > max - 24 || d < -4) setHidden(false)
      else if (d > 6) setHidden(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    setHidden(false)
    setLiveActive(null)
  }, [pathname])

  /* Opening the sheet lands on the section on screen, and the caption replays
     its rise each time the selection changes. */
  useEffect(() => {
    if (!open) return
    const here = sections.findIndex((x) => pathname === x.to)
    setSel(here >= 0 ? here : 0)
    setCapIn((n) => n + 1)
  }, [open, pathname])

  const pick = (i: number) => {
    setSel((cur) => {
      if (i === cur) return cur
      try {
        navigator.vibrate?.(6)
      } catch {
        /* no haptics on this device */
      }
      setCapIn((n) => n + 1)
      return i
    })
  }

  const nearest = (clientX: number) => {
    const el = hist.current
    if (!el) return 0
    const cols = [...el.children]
    let best = 0
    let dist = Infinity
    cols.forEach((col, i) => {
      const r = col.getBoundingClientRect()
      const d = Math.abs(clientX - (r.left + r.width / 2))
      if (d < dist) {
        dist = d
        best = i
      }
    })
    return best
  }

  /* His commit: the sheet closes, then the course screen opens. */
  const commit = () => {
    const target = sections[sel]
    window.setTimeout(() => {
      onClose()
      navigate(target.to)
    }, 120)
  }

  const go = (index: number) => {
    onClose()
    const path = SECTIONS[index].path
    if (path === pathname) {
      setBlob(columnCentre(dockColumn(index)), 'settle')
      setDisc(columnCentre(dockColumn(index)), 200)
      return
    }
    try {
      navigator.vibrate?.(8)
    } catch {
      /* no haptics on this device: nothing to do */
    }
    navigate(path)
  }

  const active = (index: number) => !open && (liveActive ?? cur) === index

  return (
    <>
      <svg className="dock-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="dock-goo" x="-10%" y="-90%" width="120%" height="280%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
            <feColorMatrix
              in="b"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            />
          </filter>
        </defs>
      </svg>

      <div className="dock-fade" data-hide={hidden} aria-hidden="true" />

      <nav
        className="dock"
        data-hide={hidden}
        data-sheet={open}
        data-commit={commitMs !== null ? 'true' : undefined}
        style={commitMs !== null ? ({ '--commit': `${commitMs}ms` } as React.CSSProperties) : undefined}
        aria-label="Navigation principale"
      >
        <div className="dock-shape">
          <span className="dock-plate" />
          <span className="dock-blob no-anim" ref={blob} />
        </div>
        <span className="dock-disc no-anim" ref={disc} />

        <button
          type="button"
          className="dock-tab"
          data-active={active(0)}
          ref={(el) => {
            tabs.current[0] = el
          }}
          onClick={() => go(0)}
          aria-label="Accueil"
          aria-current={active(0) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <path className="dock-fill" d="M5 10.8L12 5l7 5.8v8.4a.8.8 0 01-.8.8H5.8a.8.8 0 01-.8-.8z" />
            <path className="dock-draw" pathLength={1} d="M10 20v-5h4v5" />
          </svg>
          <span className="dock-lbl">Accueil</span>
        </button>

        <button
          type="button"
          className="dock-tab"
          data-active={active(1)}
          ref={(el) => {
            tabs.current[1] = el
          }}
          onClick={() => go(1)}
          aria-label="Le cours"
          aria-current={active(1) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <path
              className="dock-fill"
              d="M12 7C10.3 5.6 8 5.2 4.5 5.2V18c3.5 0 5.8.4 7.5 1.8 1.7-1.4 4-1.8 7.5-1.8V5.2C16 5.2 13.7 5.6 12 7zM12 7v12.8"
            />
            <path className="dock-draw" pathLength={1} d="M7 9.5h2.5" />
            <path className="dock-draw d2" pathLength={1} d="M14.5 9.5H17" />
          </svg>
          <span className="dock-lbl">Le cours</span>
        </button>

        <button
          type="button"
          className="dock-tab dock-center"
          data-open={open}
          ref={orb}
          onClick={() => (open ? onClose() : onOpen())}
          aria-label="Sommaire"
          aria-expanded={open}
        >
          <span className="orb">
            <svg viewBox="0 0 24 24">
              <g className="sig">
                <path d="M6.5 7.5h.01M11 7.5h6.5" />
                <path d="M6.5 12h.01M11 12h6.5" />
                <path d="M6.5 16.5h.01M11 16.5h6.5" />
              </g>
              <path className="x1" d="M8 8l8 8" />
              <path className="x2" d="M16 8l-8 8" />
            </svg>
          </span>
        </button>

        <button
          type="button"
          className="dock-tab"
          data-active={active(2)}
          ref={(el) => {
            tabs.current[2] = el
          }}
          onClick={() => go(2)}
          aria-label="Exercices"
          aria-current={active(2) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <path className="dock-fill dock-pencil" d="M5 19l.8-3.6L16 5.2a2 2 0 012.8 2.8L8.6 18.2z" />
            <path d="M14.5 6.8l2.8 2.8" />
            <path d="M12.5 20h7" />
          </svg>
          <span className="dock-lbl">Exercices</span>
        </button>

        <button
          type="button"
          className="dock-tab"
          data-active={active(3)}
          ref={(el) => {
            tabs.current[3] = el
          }}
          onClick={() => go(3)}
          aria-label="Examens"
          aria-current={active(3) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <rect className="dock-fill" x="5.5" y="5" width="13" height="15" rx="2.5" />
            <path d="M9.5 5V3.8h5V5" />
            <path className="dock-draw" pathLength={1} d="M9 13l2.3 2.3L15.3 11" />
          </svg>
          <span className="dock-lbl">Examens</span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="sheet-scrim"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="sheet"
              role="dialog"
              aria-label="Sommaire"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.34, 1.35, 0.5, 1] }}
            >
              <div className="sheet-head">
                <h2>Sommaire</h2>
                <span className="sheet-count">
                  {sel + 1} / {sections.length}
                </span>
              </div>

              <div
                className="sheet-hist"
                ref={hist}
                role="slider"
                tabIndex={0}
                aria-label="Sections du cours"
                aria-valuemin={1}
                aria-valuemax={sections.length}
                aria-valuenow={sel + 1}
                aria-valuetext={`${sections[sel].num} ${sections[sel].title}`}
                onPointerDown={(e) => {
                  scrubbing.current = true
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId)
                  } catch {
                    /* no pointer capture on this device */
                  }
                  pick(nearest(e.clientX))
                }}
                onPointerMove={(e) => {
                  if (scrubbing.current) pick(nearest(e.clientX))
                }}
                onPointerUp={() => {
                  scrubbing.current = false
                }}
                onPointerCancel={() => {
                  scrubbing.current = false
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') pick(Math.max(0, sel - 1))
                  else if (e.key === 'ArrowRight' || e.key === 'ArrowUp')
                    pick(Math.min(sections.length - 1, sel + 1))
                  else if (e.key === 'Enter' || e.key === ' ') commit()
                  else return
                  e.preventDefault()
                }}
              >
                {sections.map((section, i) => {
                  const lift = LIFT[Math.abs(i - sel)] ?? 0
                  return (
                    <span
                      key={section.num}
                      className="sheet-col"
                      data-past={i < sel}
                      data-sel={i === sel}
                      data-chapter-start={section.firstOfChapter && i > 0}
                      style={{ '--lift': `${lift}px` } as React.CSSProperties}
                    >
                      <i className="sheet-bar" style={{ '--h': `${barHeight(i, sections.length)}px` } as React.CSSProperties} />
                      <em className="sheet-no">{section.firstOfChapter ? section.num : ''}</em>
                    </span>
                  )
                })}
              </div>

              <div className="sheet-cap" key={capIn} data-in="true">
                <div className="sheet-cap-text">
                  <small>
                    Chapitre {sections[sel].chapterN} · {sections[sel].chapterTitle}
                  </small>
                  <b>{sections[sel].title}</b>
                </div>
                <button type="button" className="sheet-go" onClick={commit} aria-label="Ouvrir la section">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>

              <p className="sheet-tip">Glissez pour choisir, puis touchez la flèche pour ouvrir</p>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
