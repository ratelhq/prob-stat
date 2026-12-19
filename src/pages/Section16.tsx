import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { ExerciseList } from '../components/Exercise'
import { PageHead } from '../components/PageHead'
import { Pager } from '../components/Pager'
import { PdfSource } from '../components/PdfSource'
import { VideoSource } from '../components/VideoSource'
import { exercises } from './Section11Exercises'
import { chapterExercises } from '../data/chapterExercises'

/** 1.6 Exercices du chapitre 1, in the exercise row design. */
export function Section16() {
  return (
    <div className="mx-auto w-full max-w-page px-6 md:px-8">
      <ScreenHeader>
        <nav className="a-crumb" aria-label="Fil d’Ariane">
          <Link to="/cours">Le cours</Link>
          <span aria-hidden="true">›</span>
          <Link to="/chapitre/1">Chapitre 1</Link>
        </nav>
      </ScreenHeader>
      <div className="pt-5">
      <PageHead
        rule={false}
        className="pb-12"
        title="1.6 Exercices du chapitre 1"
        sub="Les exercices du chapitre, avec un indice et une réponse rédigée pas à pas : les trois questions de l’urne du cours, puis les neuf exercices de fin de chapitre."
      />

        <section className="py-8">
          <ExerciseList items={[...exercises, ...chapterExercises]} />
        </section>

        <PdfSource name="Cours ProbStat.pdf" pages="p. 21 à 23" />
        <VideoSource num="1.6" />
      <Pager />
      </div>
    </div>
  )
}
