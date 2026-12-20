import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { chapters } from '../data/course'
import { SECTIONS, dock, dockColumn, sectionIndex } from '../lib/sections'
import { ThemeSwitch } from './ThemeSwitch'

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

/** True from the width where the dock leaves the bottom for the right rail. */
function useRail() {
  const [rail, setRail] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const on = () => setRail(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return rail
}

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
  const [capIn, setCapIn] = useState(0)
  const hist = useRef<HTMLDivElement>(null)
  /* On a phone the sheet has no X: it closes by being pulled down by its
     head, which is also the one part of it that never scrolls. */
  const sheetEl = useRef<HTMLDivElement>(null)
  const pull = useRef<{ y: number; last: number; live: boolean }>({ y: 0, last: 0, live: false })
  const scrubbing = useRef(false)
  /* When the X closed the drawer on release, the click that may follow the
     same gesture is ignored. */
  const tapped = useRef(0)
  const blob = useRef<HTMLSpanElement>(null)
  const disc = useRef<HTMLSpanElement>(null)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const orb = useRef<HTMLButtonElement>(null)
  const rail = useRail()
  const cur = sectionIndex(pathname)
  const target = useRef(0)
  target.current = open ? 2 : dockColumn(cur)

  /* The blob travels along the bar: sideways at the foot of the phone, down the
     rail on a desktop. */
  const centreOf = useCallback(
    (el: HTMLElement | null) =>
      el
        ? rail
          ? el.offsetTop + el.offsetHeight / 2 - BLOB / 2
          : el.offsetLeft + el.offsetWidth / 2 - BLOB / 2
        : 0,
    [rail],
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
    b.style.transform = rail ? `translateY(${x}px)` : `translateX(${x}px)`
    /* His tinted disc rides the same spot, seven pixels in: the soft circle
       under the icon that has been lifted out of the bar. */
    const d = disc.current
    if (d) {
      d.style.transform = rail ? `translateY(${x + 7}px)` : `translateX(${x + 7}px)`
      d.classList.toggle('no-anim', next === 'instant')
    }
  }, [rail])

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
  }, [setBlob, columnCentre, open])

  /* With the drawer open nothing in the bar is current, so the disc goes. */
  useEffect(() => {
    const d = disc.current
    if (!d) return
    d.style.opacity = open ? '0' : ''
  }, [open])

  // The page changed: the blob re-seats on the tab that is now current.
  useEffect(() => {
    setBlob(columnCentre(open ? 2 : dockColumn(cur)), 'settle')
  }, [cur, open, setBlob, columnCentre])

  // First paint, rotation and the fonts landing: placed, not animated.
  useEffect(() => {
    const place = () => {
      setBlob(columnCentre(open ? 2 : dockColumn(cur)), 'instant')
    }
    place()
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place).catch(() => {})
    return () => window.removeEventListener('resize', place)
  }, [setBlob, columnCentre, open, cur])

  // The dock steps out of the way while you read down, and comes back up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      if (open || rail) return
      const y = window.scrollY
      const d = y - last
      const max = document.documentElement.scrollHeight - window.innerHeight
      last = y
      if (y < 24 || y > max - 24 || d < -4) setHidden(false)
      else if (d > 6) setHidden(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open, rail])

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

  /* Escape closes the drawer, like any other layer. */
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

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
          <filter id="dock-goo" x="-120%" y="-120%" width="340%" height="340%" colorInterpolationFilters="sRGB">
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
        data-rail={rail ? '' : undefined}
        aria-label="Navigation principale"
      >
        <div className="shape">
          <span className="plate" />
          <span className="blob no-anim" ref={blob} />
        </div>
        {/* Outside the goo, exactly as in his file: the tinted disc is drawn
            over the blob, not merged into it. */}
        <span className="disc no-anim" ref={disc} />

        <button
          type="button"
          className={`tab${active(0) ? ' active' : ''}`}
          ref={(el) => {
            tabs.current[0] = el
          }}
          onClick={() => go(0)}
          aria-label="Accueil"
          aria-current={active(0) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <path className="fl" d="M4.5 10.6L12 4l7.5 6.6V19a1 1 0 01-1 1h-13a1 1 0 01-1-1z" />
            <path d="M4.5 10.6L12 4l7.5 6.6V19a1 1 0 01-1 1h-13a1 1 0 01-1-1z" />
            <path className="dr" pathLength={1} d="M10 20v-4.4a.8.8 0 01.8-.8h2.4a.8.8 0 01.8.8V20" />
          </svg>
          <span className="lbl">Accueil</span>
        </button>

        <button
          type="button"
          className={`tab${active(1) ? ' active' : ''}`}
          ref={(el) => {
            tabs.current[1] = el
          }}
          onClick={() => go(1)}
          aria-label="Le cours"
          aria-current={active(1) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <rect className="fl" x="5" y="3.5" width="14" height="17" rx="2" />
            <rect x="5" y="3.5" width="14" height="17" rx="2" />
            <path className="dr" pathLength={1} d="M9 3.5v17" />
            <path className="dr d2" pathLength={1} d="M12.5 8.5H16" />
          </svg>
          <span className="lbl">Le cours</span>
        </button>

        <button
          type="button"
          className={`tab center${open ? ' open' : ''}`}
          ref={orb}
          onClick={() => {
            /* The click that follows a release is the same gesture: it must
               not undo the close the release just did. */
            if (performance.now() - tapped.current < 500) return
            if (open) onClose()
            else onOpen()
          }}
          /* The X closes on the release itself: a tap on a phone can end
             without ever producing a click, and a layer that only hears
             clicks is a layer that sometimes does not close. */
          onPointerUp={() => {
            if (!open) return
            tapped.current = performance.now()
            onClose()
          }}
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
          className={`tab${active(2) ? ' active' : ''}`}
          ref={(el) => {
            tabs.current[2] = el
          }}
          onClick={() => go(2)}
          aria-label="Exercices"
          aria-current={active(2) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <g className="pencil">
              <path className="fl" d="M15.2 4.8l4 4L8.8 19.2 4 20l.8-4.8z" />
              <path d="M15.2 4.8l4 4L8.8 19.2 4 20l.8-4.8z" />
              <path className="dr" pathLength={1} d="M13 7l4 4" />
            </g>
            <path d="M13 20.5h7" />
          </svg>
          <span className="lbl">Exercices</span>
        </button>

        <button
          type="button"
          className={`tab${active(3) ? ' active' : ''}`}
          ref={(el) => {
            tabs.current[3] = el
          }}
          onClick={() => go(3)}
          aria-label="Examens"
          aria-current={active(3) ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24">
            <path className="fl" d="M7 3.5h7.6L19 7.9V19.5a1 1 0 01-1 1H7a1 1 0 01-1-1v-15a1 1 0 011-1z" />
            <path d="M7 3.5h7.6L19 7.9V19.5a1 1 0 01-1 1H7a1 1 0 01-1-1v-15a1 1 0 011-1z" />
            <path className="dr" pathLength={1} d="M14.6 3.5v4.4H19" />
            <path className="dr d2" pathLength={1} d="M9.5 14.3l2 2 3.8-4" />
          </svg>
          <span className="lbl">Examens</span>
        </button>

        {/* On a computer the switch comes down into the rail, at its foot. */}
        {rail ? (
          <div className="rail-theme">
            <ThemeSwitch />
          </div>
        ) : null}
      </nav>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="sheet-scrim"
              onClick={onClose}
              onPointerUp={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="sheet"
              ref={sheetEl}
              role="dialog"
              aria-label="Sommaire"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.34, 1.35, 0.5, 1] }}
            >
              <div
                className="sheet-head"
                onTouchStart={(e) => {
                  const t = e.touches[0]
                  if (!t) return
                  pull.current = { y: t.clientY, last: t.clientY, live: true }
                }}
                onTouchMove={(e) => {
                  const t = e.touches[0]
                  if (!pull.current.live || !t || !sheetEl.current) return
                  pull.current.last = t.clientY
                  const dy = Math.max(0, t.clientY - pull.current.y)
                  sheetEl.current.style.transition = 'none'
                  sheetEl.current.style.transform = `translateY(${dy}px)`
                }}
                onTouchEnd={() => {
                  if (!pull.current.live) return
                  pull.current.live = false
                  const el = sheetEl.current
                  if (!el) return
                  const dy = Math.max(0, pull.current.last - pull.current.y)
                  el.style.transition = ''
                  el.style.transform = ''
                  /* Past 80px, or past a third of the sheet: it closes.
                     Anything shorter springs back where it was. */
                  if (dy > Math.min(80, el.getBoundingClientRect().height / 3)) onClose()
                }}
                onTouchCancel={() => {
                  pull.current.live = false
                  const el = sheetEl.current
                  if (el) {
                    el.style.transition = ''
                    el.style.transform = ''
                  }
                }}
              >
                <h2>Sommaire</h2>
                <span className="sheet-count">
                  Ch. {sections[sel].chapterN} · {sel + 1} / {sections.length}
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
