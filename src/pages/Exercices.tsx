import { ExerciseList } from '../components/Exercise'
import { PageHead } from '../components/PageHead'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'

/**
 * The exercises of chapter 1, in his row design. The series of the other
 * chapters will arrive the same way, one chapter at a time.
 */
export function Exercices() {
  return (
    <div className="mx-auto w-full max-w-page px-6 md:px-8">
      <PageHead
        rule={false}
        className="pb-12"
        eyebrow="Exercices · chapitre 1"
        title="Les exercices du chapitre 1"
        sub="Douze exercices, du plus simple au plus difficile. Ouvrez-en un, cherchez-le, puis regardez la réponse : elle est écrite comme sur une copie, avec le raisonnement avant le calcul et le résultat seul sur sa dernière ligne."
      />

      <section className="pb-6">
        <ExerciseList items={[...exercises, ...chapterExercises]} />
        <p className="mt-8 max-w-prose text-[0.82rem] leading-relaxed text-faint">
          Les séries des chapitres suivants seront publiées une par une, avec leurs corrigés.
        </p>
      </section>
    </div>
  )
}
