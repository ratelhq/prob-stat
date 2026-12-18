import { Link, useParams } from 'react-router-dom'
import { PageHead } from '../components/PageHead'
import { Sources } from '../components/Sources'
import { chapterBySlug } from '../data/course'
import { NotFound } from './NotFound'

export function ChapterPage({ slug: fixed }: { slug?: string } = {}) {
  const params = useParams()
  const chapter = chapterBySlug(fixed ?? params.chapter)
  if (!chapter) return <NotFound />

  return (
    <div className="mx-auto w-full max-w-page px-6 md:px-8">
      <PageHead className="pb-10" title={chapter.title} sub={chapter.goal} />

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
                <span className={`font-serif text-[0.95rem] ${written ? 'text-ink' : 'text-faint'}`}>{s.num}</span>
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

        <Sources items={chapter.sources} />
      </section>

    </div>
  )
}
