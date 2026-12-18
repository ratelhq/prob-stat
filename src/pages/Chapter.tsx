import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Sources } from '../components/Sources'
import { chapters, chapterBySlug } from '../data/course'
import { NotFound } from './NotFound'

export function ChapterPage({ slug: fixed }: { slug?: string } = {}) {
  const params = useParams()
  const chapter = chapterBySlug(fixed ?? params.chapter)
  if (!chapter) return <NotFound />

  const index = chapters.findIndex((c) => c.slug === chapter.slug)
  const prev = chapters[index - 1]
  const next = chapters[index + 1]

  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <header className="max-w-prose border-b border-line pb-10 pt-12 md:pt-16">
        <p className="eyebrow m-0">Chapitre {chapter.n}</p>
        <h1 className="mt-3 font-serif text-[1.72rem] leading-[1.16] tracking-tight md:text-[2.5rem]">{chapter.title}</h1>
        <p className="course mt-5 text-soft">{chapter.goal}</p>
      </header>

      <section className="py-10">
        <div className="flex items-baseline justify-between">
          <h2 className="m-0 font-serif text-[1.2rem]">Dans ce chapitre</h2>
          <span className="eyebrow">{chapter.sections.length} sections</span>
        </div>

        <ol className="mt-5 list-none border-t border-line p-0">
          {chapter.sections.map((s) => {
            const written = s.status === 'written' && s.slug
            const body = (
              <div className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-line py-5">
                <span className={`font-serif text-[0.95rem] ${written ? 'text-accent' : 'text-faint'}`}>{s.num}</span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className={`font-serif text-[1.12rem] leading-snug ${written ? '' : 'text-faint'}`}>
                      {s.title}
                    </span>
                    {written ? null : <span className="eyebrow">pas encore rédigée</span>}
                  </div>
                  <p className={`m-0 mt-1.5 max-w-prose text-[0.88rem] leading-relaxed ${written ? 'text-soft' : 'text-faint'}`}>
                    {s.covers}
                  </p>
                </div>
              </div>
            )

            return (
              <li key={s.num} className="m-0 p-0">
                {written ? (
                  <Link to={`/chapitre/${chapter.slug}/${s.slug}`} className="block no-underline transition-colors hover:bg-line/10">
                    {body}
                  </Link>
                ) : (
                  <div aria-disabled="true">{body}</div>
                )}
              </li>
            )
          })}
        </ol>

        <Sources items={chapter.sources} title="Sources du chapitre" />

        <p className="mt-8 max-w-prose text-[0.82rem] leading-relaxed text-faint">
          Le site s’écrit section par section. Une section grisée n’a pas encore de page : elle sera rédigée dans
          l’ordre du cours, et cette page se remplira au fur et à mesure.
        </p>
      </section>

      <nav className="flex items-baseline justify-between border-t border-line py-6 text-[0.85rem]">
        {prev ? (
          <Link to={`/chapitre/${prev.slug}`} className="no-underline transition-colors hover:text-accent">
            <span className="inline-flex items-baseline gap-1.5"><ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />Chapitre {prev.n} · {prev.title}</span>
          </Link>
        ) : (
          <Link to="/" className="no-underline transition-colors hover:text-accent">
            <span className="inline-flex items-baseline gap-1.5"><ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />Le cours</span>
          </Link>
        )}
        {next ? (
          <Link to={`/chapitre/${next.slug}`} className="text-right no-underline transition-colors hover:text-accent">
            <span className="inline-flex items-baseline gap-1.5">Chapitre {next.n} · {next.title}<ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" /></span>
          </Link>
        ) : (
          <Link to="/examens" className="text-right no-underline transition-colors hover:text-accent">
            <span className="inline-flex items-baseline gap-1.5">Les examens<ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" /></span>
          </Link>
        )}
      </nav>
    </div>
  )
}
