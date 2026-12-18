import { ExerciseList } from '../components/Exercise'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'

/** 1.6 Exercices du chapitre 1, in the exercise row design. */
export function Section16() {
  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <header className="max-w-prose pb-12 pt-12 md:pt-16">
        <h1 className="ex-page-title">1.6 Exercices du chapitre 1</h1>
        <p className="ex-page-intro">Les exercices du chapitre, avec un indice et une réponse rédigée pas à pas : les trois questions de l’urne du cours, puis les neuf exercices de fin de chapitre.</p>
      </header>

      <section className="py-8">
        <ExerciseList items={[...exercises, ...chapterExercises]} />
      </section>
    </div>
  )
}
