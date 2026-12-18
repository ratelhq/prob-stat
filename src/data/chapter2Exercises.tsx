import type { ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'

/* The exercises of chapter 2, transcribed from Cours ProbStat.pdf p. 44 et 45.
   Statements are the course's; the worked answers are ours, in the method of
   the corrected sheets. The fifth exercise of the course is only given as
   tables of sums in the document, so it is not reproduced here. */

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>

export const chapter2Exercises: ExerciseData[] = [
  {
    n: 36,
    chapter: 2,
    section: '2.4',
    level: 'Facile',
    title: 'La couleur de quinze plantes',
    statement: (
      <p className="m-0">
        On donne les couleurs de quinze plantes : V, V, R, N, R, R, V, R, R, R, J, N, N, N, N. De quel type est la
        variable couleur ? Construire le tableau statistique et en déduire le mode, puis le diagramme en secteurs.
      </p>
    ),
    find: String.raw`\text{mode} = \;?`,
    hint: (
      <p className="m-0">
        Une couleur ne se mesure pas : la variable est qualitative, et ses modalités ne s’ordonnent pas. Le mode est la
        modalité la plus fréquente. Pour les secteurs, un pour cent vaut trois virgule six degrés.
      </p>
    ),
    answer: (
      <>
        <P>
          La variable couleur est qualitative nominale : ses modalités ne sont pas mesurables et ne peuvent pas être
          ordonnées. On compte les apparitions de chaque modalité, et on divise par l’effectif total pour les fréquences.
        </P>
        <Formula>{String.raw`n_V = 3, \quad n_R = 6, \quad n_N = 5, \quad n_J = 1, \qquad \sum n_i = 15.`}</Formula>
        <P>Les fréquences et les pourcentages suivent, et les cumuls se calculent dans l’ordre du tableau :</P>
        <Formula>{String.raw`f_R = \frac{6}{15} = 0{,}40, \qquad p_R = 40\ \%, \qquad N_R = 3 + 6 = 9.`}</Formula>
        <P>
          Le mode est la modalité d’effectif le plus élevé : six plantes rouges, donc le rouge. Pour le diagramme en
          secteurs, chaque pourcentage se multiplie par trois virgule six degrés, ce qui donne soixante-douze degrés pour
          le vert, cent quarante-quatre pour le rouge, cent vingt pour le noir et vingt-quatre pour le jaune.
        </P>
      </>
    ),
    result: { value: String.raw`\text{mode} = R`, sentence: 'Variable qualitative nominale, mode le rouge avec 6 plantes sur 15, soit 40 %.' },
  },
  {
    n: 37,
    chapter: 2,
    section: '2.4',
    level: 'Moyen',
    title: 'La résistance de trente éprouvettes',
    statement: (
      <p className="m-0">
        Trente éprouvettes d’acier sont soumises à des essais de résistance, et on note le nombre de chocs nécessaires
        pour obtenir la rupture : 2, 2, 3, 1, 2, 1, 4, 2, 3, 2, 3, 2, 3, 3, 4, 1, 1, 4, 2, 3, 2, 3, 2, 2, 3, 4, 3, 2,
        3, 2. Décrire la variable, construire le tableau, en déduire le mode, puis la médiane, la moyenne, la variance et
        l’écart type.
      </p>
    ),
    find: String.raw`\bar{x} = \;?`,
    hint: (
      <p className="m-0">
        Le nombre de chocs est entier et fini : la variable est discrète. Trente observations, donc la médiane est la
        moyenne des deux valeurs centrales du classement.
      </p>
    ),
    answer: (
      <>
        <P>
          Le nombre de chocs prend un nombre fini de valeurs entières : la variable est quantitative discrète. Les
          effectifs se comptent valeur par valeur, et la somme redonne trente.
        </P>
        <Formula>{String.raw`n_1 = 4, \quad n_2 = 12, \quad n_3 = 10, \quad n_4 = 4, \qquad \sum n_i = 30.`}</Formula>
        <P>
          Le mode est la valeur la plus fréquente : deux chocs, avec douze éprouvettes. Les valeurs classées donnent
          quatre 1, douze 2, dix 3 et quatre 4, donc les quinzième et seizième valeurs sont toutes deux un 2 :
        </P>
        <Formula>{String.raw`Me = \frac{x_{15} + x_{16}}{2} = \frac{2+2}{2} = 2.`}</Formula>
        <P>La moyenne se calcule sur les valeurs distinctes pondérées par leurs effectifs :</P>
        <Formula>{String.raw`\bar{x} = \frac{4 \times 1 + 12 \times 2 + 10 \times 3 + 4 \times 4}{30} = \frac{74}{30} = 2{,}467.`}</Formula>
        <P>La variance se calcule sur les carrés, moins le carré de la moyenne :</P>
        <Formula>{String.raw`\sigma^2 = \frac{4 \times 1 + 12 \times 4 + 10 \times 9 + 4 \times 16}{30} - 2{,}467^2 = 0{,}782.`}</Formula>
        <P>L’écart type est la racine de cette variance :</P>
        <Formula>{String.raw`\sigma = \sqrt{0{,}782} = 0{,}884.`}</Formula>
      </>
    ),
    result: { value: String.raw`\bar{x} = 2{,}467`, sentence: 'Mode et médiane valent 2, la moyenne 2,467 chocs, pour un écart type de 0,884.' },
  },
  {
    n: 38,
    chapter: 2,
    section: '2.4',
    level: 'Difficile',
    title: 'Le poids de cinquante élèves',
    statement: (
      <p className="m-0">
        On pèse cinquante élèves : les poids vont de 43 à 93 kilogrammes. Décrire la variable, construire le tableau en
        quatre classes, déterminer la médiane directement puis par interpolation, la classe modale et les centres, et en
        déduire la moyenne, la variance et l’écart type.
      </p>
    ),
    find: String.raw`Me = \;?`,
    hint: (
      <p className="m-0">
        Quatre classes sur une étendue de cinquante donnent une amplitude de douze virgule cinq, qu’on arrondit à
        treize. La médiane directe se lit sur les valeurs classées, l’interpolée se calcule dans la classe qui contient
        le vingt-cinquième individu.
      </p>
    ),
    answer: (
      <>
        <P>
          Le poids est mesurable et ses valeurs forment un intervalle : la variable est quantitative continue. L’étendue
          vaut cinquante, donc l’amplitude des quatre classes vaut douze virgule cinq, arrondie à treize, et les classes
          se suivent à partir de quarante-trois.
        </P>
        <Formula>{String.raw`[43\,;\,56[, \quad [56\,;\,69[, \quad [69\,;\,82[, \quad [82\,;\,95[.`}</Formula>
        <P>Les effectifs valent vingt et un, seize, neuf et quatre, et la classe modale est la première.</P>
        <P>
          La médiane directe se lit sur les valeurs classées : les vingt et un premiers poids sont sous cinquante-six,
          donc les vingt-cinquième et vingt-sixième valeurs sont cinquante-sept et cinquante-neuf.
        </P>
        <Formula>{String.raw`Me = \frac{57 + 59}{2} = 58.`}</Formula>
        <P>
          Par interpolation linéaire dans la classe qui contient le vingt-cinquième individu, on ajoute à la borne basse
          la fraction de l’effectif manquant :
        </P>
        <Formula>{String.raw`Me = 56 + 13 \times \frac{25 - 21}{16} = 59{,}25.`}</Formula>
        <P>
          Les centres des classes valent quarante-neuf virgule cinq, soixante-deux virgule cinq, soixante-quinze virgule
          cinq et quatre-vingt-huit virgule cinq. La moyenne se calcule sur ces centres :
        </P>
        <Formula>{String.raw`\bar{x} = \frac{21 \times 49{,}5 + 16 \times 62{,}5 + 9 \times 75{,}5 + 4 \times 88{,}5}{50} = 61{,}46.`}</Formula>
        <P>La variance se calcule de la même façon, et l’écart type en est la racine :</P>
        <Formula>{String.raw`\sigma^2 = \frac{196586{,}5}{50} - 61{,}46^2 = 154{,}4, \qquad \sigma = 12{,}43.`}</Formula>
      </>
    ),
    result: { value: String.raw`\bar{x} = 61{,}46`, sentence: 'Médiane 58 en direct et 59,25 par interpolation, moyenne 61,46 kilogrammes pour un écart type de 12,43.' },
  },
  {
    n: 39,
    chapter: 2,
    section: '2.4',
    level: 'Difficile',
    title: 'Ancienneté et jours d’absence',
    statement: (
      <p className="m-0">
        Dix fonctionnaires : l’ancienneté X vaut 2, 14, 16, 8, 13, 20, 24, 7, 5 et 11 ans ; les jours d’absence Y valent
        3, 13, 17, 12, 10, 8, 20, 7, 2 et 8. Calculer les moyennes et la covariance, le coefficient de corrélation et son
        interprétation, la droite de régression, la prévision pour vingt-deux ans d’ancienneté, puis la variance
        résiduelle et le coefficient de détermination.
      </p>
    ),
    find: String.raw`r = \;?`,
    hint: (
      <p className="m-0">
        Les deux variables sont quantitatives. La pente est la covariance divisée par la variance de X, et l’ordonnée à
        l’origine vient du point des deux moyennes.
      </p>
    ),
    answer: (
      <>
        <P>Les deux sommes valent cent vingt et cent, donc les moyennes valent douze et dix :</P>
        <Formula>{String.raw`\bar{x} = \frac{120}{10} = 12, \qquad \bar{y} = \frac{100}{10} = 10.`}</Formula>
        <P>
          La somme des produits vaut mille quatre cent soixante-treize, ce qui donne la covariance, et les sommes des
          carrés donnent les deux variances :
        </P>
        <Formula>{String.raw`\sigma_{XY} = \frac{1473}{10} - 12 \times 10 = 27{,}3,`}</Formula>
        <Formula>{String.raw`\sigma_X^2 = \frac{1860}{10} - 144 = 42, \qquad \sigma_Y^2 = \frac{1292}{10} - 100 = 29{,}2.`}</Formula>
        <P>Le coefficient de corrélation rapporte la covariance aux deux écarts types :</P>
        <Formula>{String.raw`r = \frac{27{,}3}{6{,}481 \times 5{,}404} = 0{,}780.`}</Formula>
        <P>
          La corrélation est forte et positive : les deux variables évoluent dans le même sens, et une ancienneté plus
          grande va avec plus de jours d’absence. La droite de régression a pour pente la covariance divisée par la
          variance de X :
        </P>
        <Formula>{String.raw`b = \frac{27{,}3}{42} = 0{,}65, \qquad a = 10 - 0{,}65 \times 12 = 2{,}2.`}</Formula>
        <Formula>{String.raw`y = 2{,}2 + 0{,}65x.`}</Formula>
        <P>Pour vingt-deux ans d’ancienneté, la prévision est de seize jours et demi d’absence :</P>
        <Formula>{String.raw`y^{*} = 2{,}2 + 0{,}65 \times 22 = 16{,}5.`}</Formula>
        <P>La variance résiduelle et le coefficient de détermination se déduisent du coefficient de corrélation :</P>
        <Formula>{String.raw`\sigma_e^2 = 29{,}2 \times (1 - 0{,}780^2) = 11{,}46, \qquad R^2 = 0{,}780^2 = 0{,}608.`}</Formula>
        <P>Soixante et un pour cent de la variance des absences est expliquée par l’ancienneté.</P>
      </>
    ),
    result: { value: String.raw`y = 2{,}2 + 0{,}65x`, sentence: 'Corrélation 0,780, prévision de 16,5 jours pour 22 ans d’ancienneté, et 61 % de la variance expliquée.' },
  },
]
