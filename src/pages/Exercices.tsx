import { ExerciseList, type ExerciseData } from '../components/Exercise'
import { chapters } from '../data/course'
import { chapterExercises } from '../data/chapterExercises'
import { ScreenHeader } from '../components/ScreenHeader'
import { exercises } from './Section11Exercises'

const all: ExerciseData[] = [...exercises, ...chapterExercises]

/** Exercices: the chapters first, then each chapter's exercises under the
    section that owns them. */
export function Exercices() {
  return (
    <main className="accueil a-page">
      <ScreenHeader>Exercices</ScreenHeader>

      <h1 className="a-title-page">Les exercices</h1>
      <p className="a-sub">
        Douze exercices corrigés, tous au chapitre 1. Chaque réponse est écrite comme sur une copie : le raisonnement,
        puis le calcul, puis le résultat seul.
      </p>

      {chapters.map((chapter) => {
        const mine = all.filter((e) => e.chapter === chapter.n)
        const sections = chapter.sections.filter((s) => mine.some((e) => e.section === s.num))
        return (
          <section key={chapter.slug} className="ex-chapter">
            <div className="a-row a-chaprow">
              <span className="a-num" aria-hidden="true">
                {chapter.n}
              </span>
              <div>
                <h2 className="a-title">{chapter.title}</h2>
                <div className="a-foot">
                  <span>
                    {mine.length} exercice{mine.length > 1 ? 's' : ''}
                  </span>
                  <span>{mine.length ? 'corrigés' : 'bientôt'}</span>
                </div>
              </div>
            </div>

            {mine.length === 0 ? (
              <p className="a-empty">
                Les exercices de ce chapitre arrivent avec ses sections, corrigés de la même façon.
              </p>
            ) : (
              sections.map((section) => {
                const items = mine.filter((e) => e.section === section.num)
                return (
                  <div key={section.num} className="ex-group">
                    <div className="ex-grouphead">
                      <span>
                        {section.num} {section.title}
                      </span>
                      <span>{items.length}</span>
                    </div>
                    <ExerciseList items={items} />
                  </div>
                )
              })
            )}
          </section>
        )
      })}
    </main>
  )
}
