/** The thirty-nine exercises, listed for the home screen: number, chapter,
 *  section, level and title, in the order the exercise pages use. Kept apart
 *  from the exercise data itself so the home page never loads the statements. */

export type HomeExercise = {
  n: number
  chapter: number
  section: string
  level: 'Facile' | 'Moyen' | 'Difficile'
  title: string
}

/** How many exercises each section's own page holds, as that page states it.
 *  Section 1.1 carries the three urn questions; section 1.6 carries those same
 *  three plus the nine end-of-chapter exercises, so the chapter's twelve
 *  exercises appear on both pages. Every other section holds its own only. */
export const sectionExerciseCounts: Record<string, number> = {
  '1.1': 3,
  '1.6': 12,
  '2.4': 4,
  '3.3': 7,
  '4.6': 8,
  '4.7': 8,
}

export const homeExercises: HomeExercise[] = [
  { n: 1, chapter: 1, section: '1.1', level: 'Facile', title: 'Combien de tirages différents peut‑on obtenir ?' },
  { n: 2, chapter: 1, section: '1.1', level: 'Moyen', title: 'Combien de tirages avec exactement deux rouges ?' },
  { n: 3, chapter: 1, section: '1.1', level: 'Difficile', title: 'Combien de tirages avec au moins deux bleues ?' },
  { n: 4, chapter: 1, section: '1.6', level: 'Facile', title: 'Six personnes sur un banc' },
  { n: 5, chapter: 1, section: '1.6', level: 'Moyen', title: 'Trois prélèvements dans le bassin' },
  { n: 6, chapter: 1, section: '1.6', level: 'Difficile', title: 'Quatre jetons dans un sac' },
  { n: 7, chapter: 1, section: '1.6', level: 'Moyen', title: 'Trois pièces, deux événements' },
  { n: 8, chapter: 1, section: '1.6', level: 'Difficile', title: 'Deux parties consécutives sur trois' },
  { n: 9, chapter: 1, section: '1.6', level: 'Facile', title: 'Trois As sans remise' },
  { n: 10, chapter: 1, section: '1.6', level: 'Moyen', title: 'Fumeurs et maladie respiratoire' },
  { n: 11, chapter: 1, section: '1.6', level: 'Moyen', title: 'Sexe et groupe sanguin' },
  { n: 12, chapter: 1, section: '1.6', level: 'Difficile', title: 'Un test de dépistage' },
  { n: 13, chapter: 3, section: '3.3', level: 'Facile', title: 'L’âge moyen des employés' },
  { n: 14, chapter: 3, section: '3.3', level: 'Facile', title: 'Le candidat à quarante pour cent' },
  { n: 15, chapter: 3, section: '3.3', level: 'Moyen', title: 'La violence verbale au travail' },
  { n: 16, chapter: 3, section: '3.3', level: 'Moyen', title: 'Le taux de cholestérol' },
  { n: 17, chapter: 3, section: '3.3', level: 'Difficile', title: 'La masse des pièces' },
  { n: 18, chapter: 3, section: '3.3', level: 'Moyen', title: 'Le bicarbonate des comprimés' },
  { n: 19, chapter: 3, section: '3.3', level: 'Difficile', title: 'Le poids de raisin de la vigne' },
  { n: 20, chapter: 4, section: '4.6', level: 'Facile', title: 'Le taux de cholestérol, testé' },
  { n: 21, chapter: 4, section: '4.6', level: 'Facile', title: 'La machine à embouteiller' },
  { n: 22, chapter: 4, section: '4.6', level: 'Difficile', title: 'L’efficacité d’un traitement' },
  { n: 23, chapter: 4, section: '4.6', level: 'Moyen', title: 'La pipette et son écart type' },
  { n: 24, chapter: 4, section: '4.6', level: 'Moyen', title: 'Fumeurs et cancer de la gorge' },
  { n: 25, chapter: 4, section: '4.6', level: 'Difficile', title: 'Dix dosages, testés pour leur normalité' },
  { n: 26, chapter: 4, section: '4.6', level: 'Moyen', title: 'Deux hôpitaux, deux taux de guérison' },
  { n: 27, chapter: 4, section: '4.6', level: 'Difficile', title: 'La pression artérielle de deux groupes' },
  { n: 28, chapter: 4, section: '4.7', level: 'Moyen', title: 'Les salaires et la règle de Sturge' },
  { n: 29, chapter: 4, section: '4.7', level: 'Moyen', title: 'La régression sur cinq couples' },
  { n: 30, chapter: 4, section: '4.7', level: 'Moyen', title: 'Le plus grand des deux trièdres' },
  { n: 31, chapter: 4, section: '4.7', level: 'Moyen', title: 'La loi de Pareto' },
  { n: 32, chapter: 4, section: '4.7', level: 'Difficile', title: 'Deux schémas thérapeutiques, en détail' },
  { n: 33, chapter: 4, section: '4.7', level: 'Difficile', title: 'Deux groupes de neuf malades' },
  { n: 34, chapter: 4, section: '4.7', level: 'Difficile', title: 'La caféine et les neuf scores' },
  { n: 35, chapter: 4, section: '4.7', level: 'Moyen', title: 'Le cancer de la gorge, en révision' },
  { n: 36, chapter: 2, section: '2.4', level: 'Facile', title: 'La couleur de quinze plantes' },
  { n: 37, chapter: 2, section: '2.4', level: 'Moyen', title: 'La résistance de trente éprouvettes' },
  { n: 38, chapter: 2, section: '2.4', level: 'Difficile', title: 'Le poids de cinquante élèves' },
  { n: 39, chapter: 2, section: '2.4', level: 'Difficile', title: 'Ancienneté et jours d’absence' },
]
