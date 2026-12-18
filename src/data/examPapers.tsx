/** The exam papers, transcribed from the course deck (Beamer.pdf, pages 259 to
 *  288), one paper per session. Nothing here is paraphrased and nothing is
 *  added: the header, the exercises with their points, the tables and the
 *  questions are the deck's own. The deck holds no correction for any paper, so
 *  no paper carries one. */

export type PaperQuestion = string
export type PaperTable = { head: string[]; rows: string[][] }
export type PaperExercise = {
  title: string
  intro?: string
  display?: string
  table?: PaperTable
  questions: PaperQuestion[]
}
export type ExamPaper = {
  year: string
  session: 'Normale' | 'Rattrapage'
  /** Every question the deck prints for this paper carries its correction. */
  ok: boolean
  /** What the deck is missing for this paper, said plainly on the sheet. */
  missing?: string
  total: string
  slides: string
  exercises: PaperExercise[]
}

export const papers: ExamPaper[] = [
  {
    year: '2018-2019',
    session: 'Normale',
    ok: true,
    total: '2 points',
    slides: 'page 259 du diaporama',
    missing:
      'Le diaporama du cours ne donne que l’exercice 1 de ce sujet : la suite de l’épreuve n’y figure pas.',
    exercises: [
      {
        title: 'Exercice 1 (2 pts=1+1)',
        intro: 'Soit $X \\sim \\mathcal{N}(\\mu = 170,\\ \\sigma^2 = 64)$ :',
        questions: [
          'Calculer $P(160 < X < 176)$ :',
          'Déterminer la valeur de $z$ tel que $P(170 - z < X < 170 + z) = 0{,}668$ :',
        ].map((q) => q.replace(' :', '.')),
      },
    ],
  },
  {
    year: '2016-2017',
    session: 'Normale',
    ok: true,
    total: '18 points',
    slides: 'pages 260 à 263 du diaporama',
    missing:
      'L’exercice 1 de ce sujet ne figure pas dans le diaporama du cours : la numérotation commence à l’exercice 2, et le total des points s’arrête à 18.',
    exercises: [
      {
        title: 'Exercice 2 (9 pts=2+2+1+1+1+2)',
        intro: 'On considère la série double statistique suivante :',
        table: {
          head: ['', '1', '2', '3', '4', '5'],
          rows: [
            ['$y_i$', '5', '1', '3', '2', '4'],
            ['$x_i$', '11', '3', '9', '4', '8'],
          ],
        },
        questions: [
          'Déterminer les médianes, les moyennes et les variances de $X$ et $Y$.',
          'Déterminer la covariance et le coefficient de corrélation entre $X$ et $Y$. Donner une interprétation.',
          'Déterminer la droite de régression linéaire de $Y$ en $X$.',
          'Tracer le nuage de points et la droite de régression linéaire de $Y$ en $X$.',
          'Établir, sur la base de ce modèle, la valeur $y^*$ correspond à la valeur $x^* = 4{,}5$.',
          'Déterminer la variance résiduelle et le coefficient de détermination. Donner une interprétation.',
        ],
      },
      {
        title: 'Exercice 3 (5 pts=1+1+2+1)',
        intro:
          'Dans une université, on veut comparer les proportions de réussite dans la filière STU S3 sur deux années différentes : pour l’année 2014, on note 80 succès pour 120 interrogés ; pour l’année 2015, on note 70 succès pour 110 interrogés.',
        questions: [
          'Pour l’année 2014, estimer par intervalle de confiance la proportion au risque 5 %.',
          'Pour l’année 2015, tester au risque 5 % si la proportion vaut 60 %.',
          'Comparer au risque 5 % les proportions des deux années. Peut-on dire que les deux années diffèrent significativement au risque 5 % ?',
          'Vérifier les conditions de validité de ce dernier test.',
        ],
      },
      {
        title: 'Exercice 4 (4 pts)',
        intro:
          'Le tableau suivant présente la production laitière en litres par jour de trois races de vaches :',
        table: {
          head: ['Race (1)', 'Race (2)', 'Race (3)'],
          rows: [
            ['147', '153', '142'],
            ['150', '148', '165'],
            ['148', '159', '157'],
          ],
        },
        questions: ['Tester au risque 5 % la normalité des données.'],
      },
    ],
  },
  {
    year: '2016-2017',
    session: 'Rattrapage',
    ok: true,
    total: '20 points',
    slides: 'pages 265 à 272 du diaporama',
    exercises: [
      {
        title: 'Exercice 1 (2 pts=1+1)',
        intro:
          'Soit $X$ une variable aléatoire de densité de probabilité : $f(x) = \\dfrac{1}{x^2}\\ (x > 1)$.',
        questions: [
          'Vérifier que $\\int_{-\\infty}^{+\\infty} f(x)\\,dx = 1$.',
          'Calculer l’espérance $E(X)$.',
        ],
      },
      {
        title: 'Exercice 2 (9 pts=1+2+2+1+1+1+1)',
        intro: 'On considère la série double statistique suivante :',
        table: {
          head: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['$x_i$', '16', '8', '7', '5', '11', '2', '14', '13', '20', '24'],
            ['$y_i$', '17', '12', '7', '2', '8', '3', '13', '10', '8', '20'],
          ],
        },
        questions: [
          'Déterminer les médianes de $X$ et $Y$. Donner une interprétation.',
          'Déterminer les moyennes et les variances de $X$ et $Y$.',
          'Déterminer la covariance et le coefficient de corrélation entre $X$ et $Y$. Donner une interprétation.',
          'Déterminer la droite de régression linéaire de $Y$ en $X$.',
          'Tracer le nuage de points et la droite de régression linéaire de $Y$ en $X$.',
          'Établir, sur la base de ce modèle, $y^*$ correspond à la valeur $x^* = 10$.',
          'Déterminer la variance résiduelle et le coefficient de détermination. Donner une interprétation.',
        ],
      },
      {
        title: 'Exercice 3 (9 pts=1+1+1+1+1+2+2)',
        intro:
          'Sur deux groupes de deux types de produits, on teste un nouveau processus. On observe les résultats suivants :',
        table: {
          head: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Produit A', '17', '18', '17', '15', '14', '16', '18', '12', '16', '18'],
            ['Produit B', '17', '15', '19', '16', '15', '18', '21', '18', '17', '20'],
          ],
        },
        questions: [
          'Donner une estimation ponctuelle des moyennes et variances dans les deux groupes.',
          'Pour le groupe B, estimer par intervalle de confiance la moyenne au risque 5 %.',
          'Pour le groupe A, estimer par intervalle de confiance la variance au risque 5 %.',
          'Pour le groupe B, tester au risque 5 % si la moyenne vaut 16.',
          'Pour le groupe B, tester au risque 5 % si la variance vaut 20.',
          'Comparer au risque 5 % les variances des deux groupes.',
          'Pour le groupe A, tester au risque 5 % la normalité des données.',
        ],
      },
    ],
  },
  {
    year: '2017-2018',
    session: 'Normale',
    ok: true,
    total: '20 points',
    slides: 'pages 273 à 278 du diaporama',
    exercises: [
      {
        title: 'Exercice 1 (3 pts=1+2)',
        intro:
          'Nous supposons que l’âge auquel un enfant commence à marcher est une variable aléatoire suivant la loi normale de moyenne 13 mois et une variance 2,25 mois. Le score obtenu sur la qualité d’un produit a pour moyenne 84 et un écart-type de 35.',
        questions: [
          'Quelle est la probabilité qu’un enfant commence à marcher entre 11 et 15 mois ?',
          'Quelle est la probabilité d’observer sur un échantillon de taille 75 un score moyen supérieur à 90 ?',
        ],
      },
      {
        title: 'Exercice 2 (7 pts=2+2+1+2)',
        intro:
          'Dans la série statistique suivante, $X$ représente le nombre de jours d’exposition au soleil d’une feuille et $Y$ le nombre de stomates aérifères au millimètre carré :',
        table: {
          head: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['$X$', '22', '26', '2', '4', '12', '18', '28', '30', '7', '10'],
            ['$Y$', '31', '36', '4', '10', '23', '28', '48', '53', '25', '20'],
          ],
        },
        questions: [
          'Déterminer l’équation de la droite de régression linéaire de $Y$ en $X$.',
          'Calculer les coefficients de corrélation et de détermination. Commenter les résultats.',
          'Quel nombre de stomates peut-on prévoir après 20 jours d’exposition au soleil ?',
          'Tracer le nuage de points et la droite de régression linéaire de $Y$ en $X$.',
        ],
      },
      {
        title: 'Exercice 3 (4 pts=1+1+1+1)',
        intro:
          'Pour traiter un certain type de tumeur, on a utilisé deux schémas thérapeutiques : sur 40 malades traités avec le schéma A, on a observé une mortalité de 6 malades ; sur 60 malades traités avec le schéma B, on a observé une mortalité de 15 malades.',
        questions: [
          'Pour le schéma A, estimer par intervalle de confiance la proportion au risque 5 %.',
          'Pour le schéma B, tester au risque 5 % si la proportion vaut 20 %.',
          'Comparer au risque 5 % les proportions pour les deux schémas.',
          'Vérifier la validité du test de la question (3).',
        ],
      },
      {
        title: 'Exercice 4 (6 pts)',
        intro:
          'Pour mesurer l’influence de nourriture sur la croissance du poids des bébés, on a mesuré le poids des bébés pour quatre types de nourriture.',
        table: {
          head: ['Type (1)', 'Type (2)', 'Type (3)', 'Type (4)'],
          rows: [
            ['4', '25', '17', '15'],
            ['19', '21', '10', '23'],
            ['20', '9', '13', '16'],
          ],
        },
        questions: ['Tester au risque 5 % la normalité des données.'],
      },
    ],
  },
  {
    year: '2017-2018',
    session: 'Rattrapage',
    ok: true,
    total: '20 points',
    slides: 'pages 280 à 288 du diaporama',
    exercises: [
      {
        title: 'Exercice 1 (8 pts=3+1+2+2)',
        intro:
          'Un échantillon de 48 poissons de la même espèce a fourni les poids suivants (en g) : 60, 82, 92, 97, 101, 104, 109, 118, 131, 155, 69, 82, 93, 97, 101, 104, 110, 120, 133, 165, 70, 85, 93, 99, 101, 105, 110, 121, 138, 166, 74, 85, 93, 99, 102, 106, 110, 125, 140, 128, 79, 87, 94, 99, 102, 107, 114, 180.',
        questions: [
          'Construire le tableau statistique en adoptant quatre classes.',
          'Tracer la fonction de répartition.',
          'Déterminer la médiane par interpolation linéaire.',
          'Utiliser les quatre classes pour calculer la moyenne, la variance et l’écart type.',
        ],
      },
      {
        title: 'Exercice 2 (4 pts=3+1)',
        intro:
          'Le tableau ci-dessus résume la présence ou l’absence d’une infection bactérienne en fonction de l’usage ou non d’une antibiothérapie ou d’un placebo :',
        table: {
          head: ['', 'Antibio', 'Placebo'],
          rows: [
            ['Absence', '74', '27'],
            ['Présence', '10', '29'],
          ],
        },
        questions: [
          'Doit-on rejeter au risque 5 % l’hypothèse d’indépendance des deux caractères.',
          'Vérifier la validité du test.',
        ],
      },
      {
        title: 'Exercice 3 (8 pts=1+1+1+1+2+2)',
        intro:
          'On a mesuré, dans deux classes différentes, après une course de 400 mètres, le pouls (en battements par minute) de sept étudiants suivant un cours d’éducation physique :',
        table: {
          head: ['', '1', '2', '3', '4', '5', '6', '7'],
          rows: [
            ['Classe 1', '74', '87', '77', '99', '103', '81', '60'],
            ['Classe 2', '83', '96', '99', '110', '130', '95', '74'],
          ],
        },
        questions: [
          'Pour la classe (1), estimer par intervalle de confiance la moyenne au risque 5 %.',
          'Pour la classe (1), tester au risque 5 % si la moyenne vaut 80.',
          'Pour la classe (2), estimer par intervalle de confiance la variance au risque 5 %.',
          'Pour la classe (2), tester au risque 5 % si la variance vaut 330.',
          'Comparer au risque 5 % les variances des deux classes.',
          'Comparer au risque 5 % les moyennes des deux classes.',
        ],
      },
    ],
  },
]

export const paperOf = (year: string, session: 'Normale' | 'Rattrapage') =>
  papers.find((p) => p.year === year && p.session === session)
