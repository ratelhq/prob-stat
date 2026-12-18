import { useLocation, useNavigate } from 'react-router-dom'
import { chapters } from '../data/course'
import { SECTIONS } from '../lib/sections'

const ARR_N = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13.5 6.5l5.5 5.5-5.5 5.5" />
  </svg>
)
const ARR_P = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 12H5M10.5 6.5L5 12l5.5 5.5" />
  </svg>
)

type Step = { label: string; full?: string; to: string }
type Dot = { label: string; to?: string; on: boolean }

/** His previous/next, third file: two pills and the dots between them. On a
    screen the labels are the tab names and the dots the four screens; inside a
    chapter they are the neighbouring sections and the dots are that chapter's
    sections, the one you are reading the long ink one. */
export function PageNav({ index }: { index: number }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const parts = pathname.split('/').filter(Boolean)
  const chapter = parts[0] === 'chapitre' ? chapters.find((c) => c.slug === parts[1]) : undefined
  const at = chapter ? chapter.sections.findIndex((s) => s.slug && s.slug === parts[2]) : -1
  const chapterPath = chapter ? `/chapitre/${chapter.slug}` : '/cours'

  let prev: Step | null = null
  let next: Step | null = null
  let dots: Dot[] = []

  if (chapter && at >= 0) {
    const sections = chapter.sections
    const before = sections[at - 1]
    const after = sections[at + 1]
    prev =
      before && before.slug
        ? { label: before.num, full: `${before.num} ${before.title}`, to: `/chapitre/${chapter.slug}/${before.slug}` }
        : { label: 'Le cours', to: '/cours' }
    next =
      after && after.slug
        ? { label: after.num, full: `${after.num} ${after.title}`, to: `/chapitre/${chapter.slug}/${after.slug}` }
        : { label: 'Exercices', to: '/exercices' }
    dots = sections.map((s, i) => ({
      label: s.num,
      to: s.slug ? `/chapitre/${chapter.slug}/${s.slug}` : chapterPath,
      on: i === at,
    }))
  } else if (chapter) {
    const first = chapter.sections.find((s) => s.slug)
    prev = { label: 'Le cours', to: '/cours' }
    next = first
      ? { label: first.num, full: `${first.num} ${first.title}`, to: `/chapitre/${chapter.slug}/${first.slug}` }
      : null
    dots = chapter.sections.map((s) => ({
      label: s.num,
      to: s.slug ? `/chapitre/${chapter.slug}/${s.slug}` : chapterPath,
      on: false,
    }))
  } else {
    prev = index > 0 ? { label: SECTIONS[index - 1].label, to: SECTIONS[index - 1].path } : null
    next = index < SECTIONS.length - 1 ? { label: SECTIONS[index + 1].label, to: SECTIONS[index + 1].path } : null
    dots = SECTIONS.map((s, i) => ({ label: s.label, to: s.path, on: i === index }))
  }

  const jump = (to?: string) => {
    if (to) navigate(to)
  }

  return (
    <nav key={pathname} className="pn in" aria-label="Pages voisines">
      <div className="pl">
        {prev ? (
          <button
            type="button"
            className="pc pv"
            onClick={() => jump(prev?.to)}
            aria-label={`Précédent : ${prev.full ?? prev.label}`}
            title={prev.full ?? prev.label}
          >
            <span className="ic">{ARR_P}</span>
            <b>{prev.label}</b>
          </button>
        ) : (
          <span />
        )}

        <div className="dots">
          {dots.map((dot, i) => (
            <button
              key={`${dot.label}-${i}`}
              type="button"
              className={dot.on ? 'on' : undefined}
              onClick={() => jump(dot.to)}
              aria-label={dot.label}
              aria-current={dot.on ? 'true' : undefined}
            >
              <i />
            </button>
          ))}
        </div>

        {next ? (
          <button
            type="button"
            className="pc nx"
            onClick={() => jump(next?.to)}
            aria-label={`Suivant : ${next.full ?? next.label}`}
            title={next.full ?? next.label}
          >
            <b>{next.label}</b>
            <span className="ic">{ARR_N}</span>
          </button>
        ) : (
          <span />
        )}
      </div>
    </nav>
  )
}
