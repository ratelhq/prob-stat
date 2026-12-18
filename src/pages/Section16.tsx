import { ExerciseList } from '../components/Exercise'
import { PageHead } from '../components/PageHead'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'

/** 1.6 Exercices du chapitre 1, in the exercise row design. */
export function Section16() {
  return (
    <div className="mx-auto w-full max-w-page px-6 pt-[76px] md:px-8">
      <PageHead
        rule={false}
        className="pb-12"
        title="1.6 Exercices du chapitre 1"
        sub="Les exercices du chapitre, avec un indice et une réponse rédigée pas à pas : les trois questions de l’urne du cours, puis les neuf exercices de fin de chapitre."
      />

      <section className="py-8">
        <ExerciseList items={[...exercises, ...chapterExercises]} />
      </section>
    </div>
  )
}
