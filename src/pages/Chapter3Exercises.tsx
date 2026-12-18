import { ExerciseList } from '../components/Exercise'
import { chapter3Exercises } from '../data/chapter3Exercises'
import { Page } from '../components/SectionPage'

/** 3.3, the exercises of chapter 3, in the exercise row design. */
export function Section33() {
  return (
    <Page
      chapter={3}
      chapterTitle="Échantillonnage et estimation"
      num="3.3"
      title="Exercices du chapitre 3"
      lead="Les sept exercices du cours sur l’échantillonnage et l’estimation : un indice si tu bloques, puis la réponse rédigée pas à pas."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 55 à 56',
          covers: 'Les sept énoncés du chapitre, repris avec leurs données et leurs questions.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 197 à 203',
          covers: 'Les mêmes exercices en diapositives.',
        },
        {
          kind: 'Table',
          name: 'Loi-de-Student.pdf',
          pages: 'table de Student',
          covers: 'Les quantiles qui servent aux petits échantillons.',
        },
      ]}
    >
      <ExerciseList items={chapter3Exercises} />
    </Page>
  )
}
