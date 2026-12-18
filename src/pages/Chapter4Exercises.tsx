import { ExerciseList } from '../components/Exercise'
import { chapter4Exercises } from '../data/chapter4Exercises'
import { revisionExercises } from '../data/revisionExercises'
import { Page } from '../components/SectionPage'

/** 4.6, the exercises of chapter 4: the course's statements, our answers. */
export function Section46() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.6"
      title="Exercices du chapitre 4"
      lead="Les huit exercices du cours sur les tests : conformité d’une moyenne, d’une proportion et d’une variance, indépendance du khi-deux, normalité de Shapiro et Wilk, comparaison de deux proportions et de deux moyennes. Un indice si tu bloques, puis la réponse rédigée pas à pas."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 66 à 68',
          covers: 'Les huit énoncés du chapitre, repris avec leurs données et leurs questions.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 205 à 233',
          covers: 'Les mêmes exercices en diapositives.',
        },
      ]}
    >
      <ExerciseList items={chapter4Exercises} />
    </Page>
  )
}

/** 4.7, the revision exercises: the course's statements, our answers. */
export function Section47() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.7"
      title="Exercices de révision"
      lead="Les huit exercices de révision du cours, qui reprennent tout le programme : construction de classes, régression, lois discrètes et continues, comparaisons de proportions et de moyennes, normalité et indépendance."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 69 à 71',
          covers: 'Les huit énoncés de révision, repris avec leurs données et leurs questions.',
        },
      ]}
    >
      <ExerciseList items={revisionExercises} />
    </Page>
  )
}
