import { animate, motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SECTIONS, dock, dockColumn, sectionIndex } from '../lib/sections'
import { PageNav } from './PageNav'

/** The four sections laid side by side on one track. A horizontal swipe
    anywhere carries the track, the blob following the finger between the two
    tab positions; vertical scrolling is left alone and the axis is locked
    after eight pixels. */
export function SwipeTrack({ screens }: { screens: React.ReactNode[] }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const index = sectionIndex(pathname)
  const x = useMotionValue(0)
  const viewport = useRef<HTMLDivElement>(null)
  const screensRef = useRef<Array<HTMLDivElement | null>>([])
  const [height, setHeight] = useState<number | null>(null)
  const indexRef = useRef(index)
  indexRef.current = index
  const firstPaint = useRef(true)
  const shown = useRef(index)

  const width = () => viewport.current?.offsetWidth ?? window.innerWidth

  /* A link in the top bar moves the track the same way a swipe does: it slides,
     it does not jump. The first paint is placed, not animated. */
  useEffect(() => {
    const w = width()
    if (firstPaint.current) {
      firstPaint.current = false
      x.set(-index * w)
    } else if (shown.current !== index) {
      animate(x, -index * w, { duration: 0.45, ease: [0.22, 1, 0.36, 1] })
    } else {
      x.set(-index * w)
    }
    shown.current = index
  }, [index, x])

  useEffect(() => {
    const place = () => x.set(-indexRef.current * width())
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [x])

  // The box takes the height of the section on screen, so a short section
  // never leaves the empty body of a long one below it.
  useEffect(() => {
    const el = screensRef.current[index]
    if (!el) return
    const measure = () => setHeight(el.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [index])

  useEffect(() => {
    let live = false
    let lock: 'x' | 'y' | null = null
    let sx = 0
    let sy = 0
    let st = 0
    let dx = 0

    const ownsHorizontalScroll = (node: EventTarget | null) => {
      if (!(node instanceof Element)) return false
      let el: HTMLElement | null = node as HTMLElement
      while (el && el !== document.body) {
        const style = getComputedStyle(el)
        const scrolls = style.overflowX === 'auto' || style.overflowX === 'scroll'
        if (scrolls && el.scrollWidth > el.clientWidth + 4) return true
        el = el.parentElement
      }
      return false
    }

    const start = (x0: number, y0: number, target: EventTarget | null) => {
      if (dock.isSheetOpen()) return
      const el = target as HTMLElement | null
      if (el?.closest('.dock, .sheet, .sheet-scrim')) return
      if (ownsHorizontalScroll(target)) return
      live = true
      lock = null
      sx = x0
      sy = y0
      st = performance.now()
      dx = 0
    }

    const move = (x0: number, y0: number, event: Event) => {
      if (!live) return
      const mx = x0 - sx
      const my = y0 - sy
      if (lock === null && (Math.abs(mx) > 8 || Math.abs(my) > 8)) {
        lock = Math.abs(mx) > Math.abs(my) * 1.2 ? 'x' : 'y'
        document.body.classList.toggle('dragging', lock === 'x')
      }
      if (lock !== 'x') return
      if (event.cancelable) event.preventDefault()
      const w = width()
      const cur = indexRef.current
      let d = mx
      if ((cur === 0 && d > 0) || (cur === SECTIONS.length - 1 && d < 0)) d *= 0.35
      dx = d
      x.set(-cur * w + d)
      const p = Math.max(0, Math.min(SECTIONS.length - 1, cur - d / w))
      const a = Math.floor(p)
      const b = Math.min(SECTIONS.length - 1, a + 1)
      const f = p - a
      /* The active tab changes when the blob is nearer the incoming tab than
         the one it left: a hair past halfway, so a hold at the midpoint still
         shows the tab the blob is actually closest to. */
      dock.setActive(Math.min(SECTIONS.length - 1, Math.max(0, Math.floor(p + 0.42))))
      const ca = dock.columnCentre(dockColumn(a))
      const cb = dock.columnCentre(dockColumn(b))
      dock.setBlobAt(ca + (cb - ca) * f, 'drag')
      const ha = screensRef.current[a]?.offsetHeight ?? 0
      const hb = screensRef.current[b]?.offsetHeight ?? 0
      if (ha || hb) setHeight(Math.max(ha, hb))
    }

    const end = () => {
      if (!live) return
      live = false
      document.body.classList.remove('dragging')
      const cur = indexRef.current
      const w = width()
      if (lock === 'x') {
        const speed = Math.abs(dx) / Math.max(1, performance.now() - st)
        let next = cur
        if (Math.abs(dx) > w * 0.22 || speed > 0.45) {
          next = dx < 0 ? Math.min(SECTIONS.length - 1, cur + 1) : Math.max(0, cur - 1)
        }
        if (next !== cur) {
          /* A swipe has already carried part of the distance, so the settle is
             scaled to what is left: 220ms when the finger did nearly all of it,
             320ms when it did almost nothing, and the blob takes the same
             duration and curve so the two come to rest on the same frame. */
          const left = Math.min(1, Math.max(0, 1 - Math.abs(dx) / w))
          const dur = Math.round(220 + 100 * left)
          dock.setActive(next)
          dock.setCommit(dur)
          window.setTimeout(() => dock.setCommit(null), dur + 60)
          dock.setBlobAt(dock.columnCentre(dockColumn(next)), 'commit', dur)
          animate(x, -next * w, { duration: dur / 1000, ease: [0.22, 1, 0.36, 1] }).then(() => {
            navigate(SECTIONS[next].path)
          })
        } else {
          dock.setActive(null)
          animate(x, -cur * w, { duration: 0.35, ease: [0.22, 1, 0.36, 1] })
          dock.setBlobAt(dock.columnCentre(dockColumn(cur)), 'settle')
          setHeight(screensRef.current[cur]?.offsetHeight ?? null)
        }
      }
      lock = null
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY, e.target)
    }
    const onTouchMove = (e: TouchEvent) => move(e.touches[0].clientX, e.touches[0].clientY, e)
    /* The dock is the only navigation at every width, so the mouse drags the
       track at every width too, as in his file. */
    const onMouseDown = (e: MouseEvent) => start(e.clientX, e.clientY, e.target)
    const onMouseMove = (e: MouseEvent) => move(e.clientX, e.clientY, e)

    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('touchend', end)
    document.addEventListener('touchcancel', end)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', end)
    return () => {
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('touchend', end)
      document.removeEventListener('touchcancel', end)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', end)
    }
  }, [navigate, x])

  return (
    <div className="swipe-viewport" ref={viewport} style={height ? { height } : undefined}>
      <motion.div className="swipe-track" style={{ x }}>
        {screens.map((screen, i) => (
          <div
            key={i}
            className="swipe-screen"
            ref={(el) => {
              screensRef.current[i] = el
            }}
          >
            {screen}
            <div className="mx-auto w-full max-w-page px-6 md:px-8">
              <PageNav index={i} />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
