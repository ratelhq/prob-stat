import { ExerciseList } from '../components/Exercise'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'

/**
 * The exercises of chapter 1, in his row design. The series of the other
 * chapters will arrive the same way, one chapter at a time.
 */
export function Exercices() {
  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <header className="max-w-prose pb-10 pt-12 md:pt-16">
        <p className="eyebrow m-0">Exercices</p>
        <h1 className="mt-3 font-serif text-[1.72rem] leading-[1.16] tracking-tight md:text-[2.5rem]">
          Les exercices du chapitre 1
        </h1>
        <p className="course mt-5 text-soft">
          Douze exercices, du plus simple au plus difficile. Ouvrez-en un, cherchez-le, puis regardez la réponse : elle
          est écrite comme sur une copie, avec le raisonnement avant le calcul et le résultat seul sur sa dernière
          ligne.
        </p>
      </header>

      <section className="pb-6">
        <ExerciseList items={[...exercises, ...chapterExercises]} />
        <p className="mt-8 max-w-prose text-[0.82rem] leading-relaxed text-faint">
          Les séries des chapitres suivants seront publiées une par une, avec leurs corrigés.
        </p>
      </section>
    </div>
  )
}
