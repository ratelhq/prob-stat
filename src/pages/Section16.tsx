import { Link } from 'react-router-dom'
import { ExerciseList } from '../components/Exercise'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'

/** 1.6 Exercices du chapitre 1, in the exercise row design. */
export function Section16() {
  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <header className="max-w-prose border-b border-line pb-8 pt-12 md:pt-16">
        <p className="eyebrow m-0">
          <Link to="/chapitre/1" className="no-underline hover:underline">
            Chapitre 1
          </Link>{' '}
          · Notions de probabilités et variables aléatoires
        </p>
        <h1 className="mt-3 font-serif text-[1.82rem] leading-[1.14] tracking-tight md:text-[2.7rem]">
          1.6 Exercices du chapitre 1
        </h1>
        <p className="course mt-5 text-soft">
          Les exercices du chapitre, avec un indice et une réponse rédigée pas à pas : les trois questions de l’urne du
          cours, puis les neuf exercices de fin de chapitre.
        </p>
      </header>

      <section className="py-8">
        <ExerciseList items={[...exercises, ...chapterExercises]} />
      </section>
    </div>
  )
}
