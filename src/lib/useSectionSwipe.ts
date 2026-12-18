import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { chapters } from '../data/course'

/** Every section of the course, in reading order, so a swipe can cross a
    chapter boundary without knowing where the chapters end. */
const flat = chapters.flatMap((chapter) => chapter.sections.map((section) => ({ chapter, section })))

/** Where a section lives. Sections not written yet have no page of their own,
    so the swipe lands on their chapter's overview. */
function hrefFor(entry: { chapter: { slug: string }; section: { slug?: string; status: string } }) {
  const written = entry.section.status === 'written' && entry.section.slug
  return written ? `/chapitre/${entry.chapter.slug}/${entry.section.slug}` : `/chapitre/${entry.chapter.slug}`
}

/**
 * Horizontal swipe between sections on a section page: left goes to the next
 * section, right to the previous, crossing chapters at the ends.
 *
 * The gesture gives way to anything that owns a horizontal one of its own
 * (a formula that scrolls sideways), to controls, and to a text selection.
 * Listeners are passive and never preventDefault, so vertical scrolling is
 * untouched.
 */
export function useSectionSwipe() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const index = flat.findIndex(
      ({ chapter, section }) =>
        section.status === 'written' && pathname === `/chapitre/${chapter.slug}/${section.slug}`,
    )
    if (index < 0) return

    const go = (target: number) => {
      const entry = flat[target]
      if (entry) navigate(hrefFor(entry))
    }

    let startX = 0
    let startY = 0
    let startT = 0
    let tracking = false

    const ownsHorizontalScroll = (node: HTMLElement | null) => {
      let el: HTMLElement | null = node
      while (el && el !== document.body) {
        const style = getComputedStyle(el)
        const scrolls = style.overflowX === 'auto' || style.overflowX === 'scroll'
        if (scrolls && el.scrollWidth > el.clientWidth + 4) return true
        el = el.parentElement
      }
      return false
    }

    const onStart = (event: TouchEvent) => {
      tracking = false
      if (event.touches.length !== 1) return
      const target = event.target as HTMLElement | null
      if (!target) return
      if (target.closest('a, button, input, select, textarea, [role="dialog"], [data-no-swipe]')) return
      if (ownsHorizontalScroll(target)) return
      const touch = event.touches[0]
      startX = touch.clientX
      startY = touch.clientY
      startT = Date.now()
      tracking = true
    }

    const onEnd = (event: TouchEvent) => {
      if (!tracking) return
      tracking = false
      const touch = event.changedTouches[0]
      if (!touch) return
      if (Date.now() - startT > 900) return
      if (window.getSelection()?.toString()) return
      const dx = touch.clientX - startX
      const dy = touch.clientY - startY
      if (Math.abs(dx) < 70) return
      if (Math.abs(dx) < Math.abs(dy) * 1.6) return
      go(dx < 0 ? index + 1 : index - 1)
    }

    const onCancel = () => {
      tracking = false
    }

    document.addEventListener('touchstart', onStart, { passive: true })
    document.addEventListener('touchend', onEnd, { passive: true })
    document.addEventListener('touchcancel', onCancel, { passive: true })
    return () => {
      document.removeEventListener('touchstart', onStart)
      document.removeEventListener('touchend', onEnd)
      document.removeEventListener('touchcancel', onCancel)
    }
  }, [pathname, navigate])
}
