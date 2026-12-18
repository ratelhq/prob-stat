import type { SourceItem } from '../components/Sources'

export type SectionStatus = 'written' | 'pending'

export type Section = {
  num: string
  title: string
  status: SectionStatus
  slug?: string
  /** One line saying what the section covers, taken from the course's own plan. */
  covers: string
  /** The documents this section is written from, with their page ranges. */
  sources?: SourceItem[]
}

export type Chapter = {
  n: number
  slug: string
  title: string
  /** What the chapter sets out to do, in one sentence. */
  goal: string
  /** The documents the chapter draws on, with the pages it covers. */
  sources: SourceItem[]
  sections: Section[]
}

export const chapters: Chapter[] = [
  {
    n: 1,
    slug: '1',
    title: 'Notions de probabilités et variables aléatoires',
    goal:
      "Poser un modèle mathématique qui décrit une situation aléatoire avec le langage des événements, puis quantifier la chance qu'un événement se réalise.",
    sources: [
      {
        kind: 'Support de cours',
        name: 'Cours ProbStat.pdf',
        pages: 'p. 4 à 23',
        covers: 'Tout le chapitre : dénombrement, vocabulaire des événements, probabilité sur un ensemble fini, variables aléatoires, puis les exercices du chapitre.',
      },
      {
        kind: 'Diapositives du cours',
        name: 'Beamer.pdf',
        pages: 'diapositives du chapitre 1',
        covers: 'Le même cours en diapositives, qui sert de contrôle quand une formule du polycopié est ambiguë.',
      },
    ],
    sections: [
      {
        num: '1.1',
        title: 'Rappels sur le dénombrement',
        status: 'written',
        slug: '1-1',
        covers: 'Compter les résultats possibles : principe de multiplication, arrangements, permutations, combinaisons.',
        sources: [
          {
            kind: 'Support de cours',
            name: 'Cours ProbStat.pdf',
            pages: 'p. 4 à 6',
            covers: 'Le principe de multiplication, les arrangements, les permutations et les combinaisons, puis l’exercice d’urne qui clôt la section.',
          },
          {
            kind: 'Diapositives du cours',
            name: 'Beamer.pdf',
            pages: 'diapositives 4 à 7',
            covers: 'Les mêmes notions dans l’ordre où le cours les énonce : p-listes, arrangements sans répétition, permutations, combinaisons.',
          },
        ],
      },
      {
        num: '1.2',
        title: 'Notions de probabilités : vocabulaire',
        status: 'written', slug: '1-2',
        covers: 'Expérience aléatoire, univers, événement, événement élémentaire.',
      },
      {
        num: '1.3',
        title: 'Opérations sur les événements',
        status: 'written', slug: '1-3',
        covers: 'Réunion, intersection, complémentaire, systèmes complets d’événements.',
      },
      {
        num: '1.4',
        title: 'Notion de probabilité sur un ensemble fini',
        status: 'written', slug: '1-4',
        covers: 'Définition et propriétés, équiprobabilité, indépendance, probabilité conditionnelle.',
      },
      {
        num: '1.5',
        title: 'Notion de variables aléatoires',
        status: 'written', slug: '1-5',
        covers: 'Variables discrètes et continues, loi, fonction de répartition, espérance, variance et écart-type.',
      },
      {
        num: '1.6',
        title: 'Exercices du chapitre 1',
        status: 'written', slug: '1-6',
        covers: 'Douze exercices, du dénombrement aux probabilités conditionnelles.',
      },
    ],
  },
  {
    n: 2,
    slug: '1-6',
    title: 'Statistique descriptive',
    goal:
      'Décrire une population à partir d’une ou de deux variables : tableaux, paramètres de position et de dispersion, puis statistique bivariée.',
        sources: [
      {
        kind: 'Support de cours',
        name: 'Cours ProbStat.pdf',
        pages: 'p. 24 à 45',
        covers: 'Tout le chapitre : séries brutes, effectifs et fréquences, représentations graphiques, paramètres de position et de dispersion, puis les exercices.',
      },
    ],
sections: [
      {
        num: '2.1',
        title: 'Introduction',
        status: 'written',
        slug: '2-1',
        covers: 'Statistique descriptive et statistique inférentielle.',
      },
      {
        num: '2.2',
        title: 'Statistique descriptive univariée',
        status: 'written',
        slug: '2-2',
        covers: 'Vocabulaire, tableaux, effectifs et fréquences, paramètres de position et de dispersion, calculatrice Casio.',
      },
      {
        num: '2.3',
        title: 'Statistique descriptive bivariée',
        status: 'written',
        slug: '2-3',
        covers: 'Tableau de contingence, boîte à moustaches, covariance, corrélation, droite de régression, coefficient de détermination.',
      },
      {
        num: '2.4',
        title: 'Exercices du chapitre 2',
        status: 'written',
        slug: '2-4',
        covers: 'Cinq exercices de statistique descriptive.',
      },
    ],
  },
  {
    n: 3,
    slug: '3',
    title: 'Échantillonnage et estimation',
    goal:
      'Passer de l’échantillon à la population : distribution d’échantillonnage de la moyenne, de la proportion et de la variance, estimation ponctuelle, intervalles de confiance.',
        sources: [
      {
        kind: 'Support de cours',
        name: 'Cours ProbStat.pdf',
        pages: 'p. 46 à 56',
        covers: 'Tout le chapitre : échantillon, distribution d’échantillonnage, estimation ponctuelle et par intervalle de confiance, puis les exercices.',
      },
    ],
sections: [
      {
        num: '3.1',
        title: 'Échantillonnage',
        status: 'written',
        slug: '3-1',
        covers: 'Méthodes de sondage, distribution d’échantillonnage de la moyenne, théorème central limite, Student, proportion, variance.',
      },
      {
        num: '3.2',
        title: 'Estimation',
        status: 'written',
        slug: '3-2',
        covers: 'Estimation ponctuelle, intervalles de confiance, taille de l’échantillon.',
      },
      {
        num: '3.3',
        title: 'Exercices du chapitre 3',
        status: 'written',
        slug: '3-3',
        covers: 'Sept exercices, la série « Échantillonnage et estimation ».',
      },
    ],
  },
  {
    n: 4,
    slug: '4',
    title: 'Tests d’hypothèses',
    goal:
      'Décider, à partir d’un échantillon et avec un risque fixé, si une hypothèse sur la population tient ou non.',
        sources: [
      {
        kind: 'Support de cours',
        name: 'Cours ProbStat.pdf',
        pages: 'p. 57 à 72',
        covers: 'Tout le chapitre : hypothèses nulle et alternative, risques, tests sur une moyenne et une proportion, puis les exercices.',
      },
    ],
sections: [
      {
        num: '4.1',
        title: 'Introduction',
        status: 'written',
        slug: '4-1',
        covers: 'Principe d’un test, hypothèses, risque de première espèce, règle de décision.',
      },
      {
        num: '4.2',
        title: 'Tests de conformité',
        status: 'written',
        slug: '4-2',
        covers: 'Conformité d’une proportion, d’une moyenne, d’une variance à une référence.',
      },
      {
        num: '4.3',
        title: 'Test d’indépendance du khi-deux',
        status: 'written',
        slug: '4-3',
        covers: 'Deux variables qualitatives, tableau de contingence, conditions de validité.',
      },
      {
        num: '4.4',
        title: 'Tests d’homogénéité',
        status: 'written',
        slug: '4-4',
        covers: 'Comparaison de deux proportions, de deux variances, de deux moyennes.',
      },
      {
        num: '4.5',
        title: 'Test de normalité de Shapiro et Wilk',
        status: 'written',
        slug: '4-5',
        covers: 'Petits échantillons, coefficients de la table, statistique W.',
      },
      {
        num: '4.6',
        title: 'Exercices du chapitre 4',
        status: 'written',
        slug: '4-6',
        covers: 'Huit exercices, la série « Tests d’hypothèse ».',
      },
      {
        num: '4.7',
        title: 'Exercices de révision',
        status: 'written',
        slug: '4-7',
        covers: 'Huit exercices de synthèse sur tout le programme.',
      },
    ],
  },
]

export const totalSections = chapters.reduce((n, c) => n + c.sections.length, 0)
export const writtenSections = chapters.reduce(
  (n, c) => n + c.sections.filter((s) => s.status === 'written').length,
  0,
)

export function chapterBySlug(slug?: string) {
  return chapters.find((c) => c.slug === slug)
}

export function sectionPath(chapter: Chapter, section: Section) {
  return `/chapitre/${chapter.slug}/${section.slug}`
}

/** Exercise sets that exist in the course material. */
export const exerciseSets = [
  { title: 'Section 1.1 — Dénombrement', detail: '3 exercices corrigés pas à pas, en ligne', href: '/chapitre/1/1-1#exercices', state: 'live' as const },
  { title: 'Chapitre 1 — Exercices', detail: '9 exercices : jeu de boules, pisciculture, jetons, probabilités, variables aléatoires', state: 'pending' as const },
  { title: 'Série « Échantillonnage et estimation » (TD 1)', detail: '7 exercices, corrigé rédigé disponible', state: 'pending' as const },
  { title: 'Série « Tests d’hypothèse » (TD 4)', detail: '8 exercices', state: 'pending' as const },
  { title: 'Série « Variables aléatoires » (TD 2)', detail: '9 exercices', state: 'pending' as const },
  { title: 'Chapitre 2 — Exercices', detail: '5 exercices de statistique descriptive', state: 'pending' as const },
  { title: 'Chapitre 4 — Exercices', detail: '8 exercices de tests', state: 'pending' as const },
  { title: 'Exercices de révision', detail: '8 exercices de synthèse sur tout le programme', state: 'pending' as const },
]

/** The five exam papers reproduced in the course slides, with their barème. */
export const exams = [
  { title: 'Session normale 2018-2019', detail: 'Loi normale : centrage et réduction, lecture de la table dans les deux sens. 20 points.' },
  { title: 'Session normale 2016-2017', detail: 'Statistique bivariée complète, proportions et homogénéité, Shapiro et Wilk. 20 points.' },
  { title: 'Session de rattrapage 2016-2017', detail: 'Loi continue, série double, estimation et tests enchaînés. 20 points.' },
  { title: 'Session normale 2017-2018', detail: 'Loi normale et échantillonnage, régression, proportions, Shapiro et Wilk. 20 points.' },
  { title: 'Session de rattrapage 2017-2018', detail: 'Série continue et médiane interpolée, khi-deux, intervalles et tests sur deux petits échantillons. 20 points.' },
]
