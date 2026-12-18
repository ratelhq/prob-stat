import { Link, useParams } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { Sources } from '../components/Sources'
import { chapterBySlug } from '../data/course'
import { NotFound } from './NotFound'

/** A chapter page in his language: where you are, the title, then its sections
    with the number in the margin and one line saying what each one covers. */
export function ChapterPage({ slug: fixed }: { slug?: string } = {}) {
  const params = useParams()
  const chapter = chapterBySlug(fixed ?? params.chapter)
  if (!chapter) return <NotFound />

  return (
    <div className="accueil a-page">
      <ScreenHeader>
        <nav className="a-crumb" aria-label="Fil d’Ariane">
          <Link to="/cours">Le cours</Link>
          <span aria-hidden="true">›</span>
          <b>Chapitre {chapter.n}</b>
        </nav>
      </ScreenHeader>

      <h1 className="a-title-page">{chapter.title}</h1>
      <p className="a-sub">{chapter.goal}</p>

      <ol className="a-list">
        {chapter.sections.map((section) => {
          const written = section.status === 'written' && !!section.slug
          const body = (
            <>
              <span className="a-secnum" aria-hidden="true">
                {section.num}
              </span>
              <div>
                <h2 className="a-sectitle">
                  {section.title}
                  {written ? null : <span className="a-tag">à rédiger</span>}
                </h2>
                <p className="a-covers">{section.covers}</p>
              </div>
            </>
          )
          return (
            <li key={section.num}>
              {written ? (
                <Link to={`/chapitre/${chapter.slug}/${section.slug}`} className="a-row a-secrow">
                  {body}
                </Link>
              ) : (
                <div className="a-row a-secrow todo">{body}</div>
              )}
            </li>
          )
        })}
      </ol>

      <Sources items={chapter.sources} />
    </div>
  )
}
