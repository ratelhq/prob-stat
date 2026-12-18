import { Link } from 'react-router-dom'
import { ScreenHeader } from './ScreenHeader'
import { PageHead } from './PageHead'
import { Sources, type SourceItem } from './Sources'

/** One reading page of the course: the sticky header with its breadcrumb, the
    title, the prose, and the sources it was written from at the foot. Every
    chapter from 2 on uses this shell, so the pages read as one course. */
export function Page({
  chapter,
  chapterTitle,
  num,
  title,
  lead,
  sources,
  children,
}: {
  chapter: number
  chapterTitle: string
  num: string
  title: string
  lead: React.ReactNode
  sources: SourceItem[]
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-page px-6 md:px-8">
      <ScreenHeader>
        <nav className="a-crumb" aria-label="Fil d’Ariane">
          <Link to="/cours">Le cours</Link>
          <span aria-hidden="true">›</span>
          <Link to={`/chapitre/${chapter}`}>Chapitre {chapter}</Link>
        </nav>
      </ScreenHeader>

      <div className="pt-5">
        <article className="course max-w-prose">
          <PageHead title={`${num} ${title}`} sub={lead} meta={chapterTitle} />
          {children}
          <Sources items={sources} />
        </article>
      </div>
    </div>
  )
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-14 font-serif text-[19px] font-medium leading-[1.25] md:mt-16 md:text-[24px]">{children}</h2>
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-10 font-serif text-[17px] font-medium leading-[1.3] md:text-[19px]">{children}</h3>
}

export function Def({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 border-l-2 border-ink pl-4 text-[0.98rem] leading-relaxed">{children}</div>
}

/** A table of the course's own numbers. */
export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full max-w-lg border-collapse text-[0.95rem] tabular-nums">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th
                key={i}
                className="border border-line bg-[rgb(var(--tint))] px-3 py-2 text-left font-medium whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border border-line px-3 py-2 whitespace-nowrap">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
