import type { ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'

/* The eight revision exercises of the course, transcribed from Cours
   ProbStat.pdf p. 69 à 71. Statements are the course's; the worked answers are
   ours, in the method of the corrected sheets. */

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>

export const revisionExercises: ExerciseData[] = [
  {
    n: 28,
    chapter: 4,
    section: '4.7',
    level: 'Moyen',
    title: 'Les salaires et la règle de Sturge',
    statement: (
      <p className="m-0">
        Trente salaires annuels, en dirhams, vont de 1860 à 9590. Quel est le type de la variable, et quelle est sa
        médiane ? Construire les classes selon la règle de Sturge, puis l’histogramme, la classe modale et les centres,
        et en déduire la moyenne, la variance et l’écart type.
      </p>
    ),
    find: String.raw`\bar{x} = \;?`,
    hint: (
      <p className="m-0">
        Sturge donne le nombre de classes par un logarithme décimal de la taille. L’amplitude est l’étendue divisée par
        ce nombre, arrondie. Ensuite, tout se calcule sur les centres, comme au chapitre 2.
      </p>
    ),
    answer: (
      <>
        <P>
          Le salaire est une variable quantitative continue : il se mesure, et l’ensemble de ses valeurs possibles est un
          intervalle. L’effectif est pair, trente, donc la médiane est la moyenne des quinzième et seizième valeurs
          classées, qui valent trois mille trois cent soixante et quatre mille trois cent dix.
        </P>
        <Formula>{String.raw`Me = \frac{3360 + 4310}{2} = 3835.`}</Formula>
        <P>
          La moitié des personnes étudiées gagne donc moins de trois mille huit cent trente-cinq dirhams par an. La règle
          de Sturge donne le nombre de classes :
        </P>
        <Formula>{String.raw`k = 1 + 3{,}322\log_{10}(30) = 5{,}9 \ \Rightarrow\ 6 \text{ classes}.`}</Formula>
        <P>
          L’étendue vaut sept mille sept cent trente, donc l’amplitude vaut environ mille deux cent quatre-vingt-dix, et
          les six classes se suivent à partir de mille huit cent soixante :
        </P>
        <Formula>{String.raw`a = \frac{9590 - 1860}{6} = 1288 \ \Rightarrow\ 1290.`}</Formula>
        <P>
          Les effectifs des six classes sont dix, sept, quatre, quatre, deux et trois, et la classe modale est la
          première. Les centres valent deux mille cinq cent cinq, trois mille sept cent quatre-vingt-quinze, cinq mille
          quatre-vingt-cinq, six mille trois cent soixante-quinze, sept mille six cent soixante-cinq et huit mille neuf
          cent cinquante-cinq. La moyenne se calcule sur ces centres :
        </P>
        <Formula>{String.raw`\bar{x} = \frac{139650}{30} = 4655.`}</Formula>
        <P>La variance se calcule de la même façon, sur les carrés des centres :</P>
        <Formula>{String.raw`\sigma^2 = \frac{787636350}{30} - 4655^2 = 4585520.`}</Formula>
        <P>L’écart type est la racine de cette variance, soit environ deux mille cent quarante et un dirhams.</P>
        <Formula>{String.raw`\sigma = \sqrt{4585520} = 2141{,}4.`}</Formula>
      </>
    ),
    result: { value: String.raw`\bar{x} = 4655`, sentence: 'Six classes de 1290 dirhams, une médiane de 3835, une moyenne de 4655 et un écart type de 2141 dirhams.' },
  },
  {
    n: 29,
    chapter: 4,
    section: '4.7',
    level: 'Moyen',
    title: 'La régression sur cinq couples',
    statement: (
      <p className="m-0">
        Cinq couples de valeurs : (2 ; 4), (3 ; 9), (5 ; 11), (1 ; 3) et (4 ; 8). Décrire les deux variables, calculer
        médianes, moyennes, variances, covariance et corrélation, puis la droite de régression, la valeur prévue pour
        3,5, la variance résiduelle et le coefficient de détermination.
      </p>
    ),
    find: String.raw`y = a + bx \;?`,
    hint: (
      <p className="m-0">
        Les deux variables sont quantitatives. La pente de la droite est la covariance divisée par la variance de X ;
        l’ordonnée à l’origine s’obtient en écrivant que la droite passe par le point des deux moyennes.
      </p>
    ),
    answer: (
      <>
        <P>
          Les deux variables sont quantitatives : on peut les additionner, en faire des moyennes et des variances. Les
          moyennes valent trois et sept, et les médianes, les valeurs du milieu des séries classées, valent trois et
          huit.
        </P>
        <Formula>{String.raw`\bar{x} = 3, \quad \bar{y} = 7, \qquad Me_x = 3, \quad Me_y = 8.`}</Formula>
        <P>Les variances, divisées par la taille, valent deux et neuf virgule deux :</P>
        <Formula>{String.raw`\sigma_X^2 = \frac{10}{5} = 2, \qquad \sigma_Y^2 = \frac{46}{5} = 9{,}2.`}</Formula>
        <P>
          La covariance se calcule sur les produits, moins le produit des moyennes. La somme des produits vaut cent
          vingt-cinq :
        </P>
        <Formula>{String.raw`\sigma_{XY} = \frac{125}{5} - 3 \times 7 = 25 - 21 = 4.`}</Formula>
        <P>Le coefficient de corrélation rapporte cette covariance aux deux écarts types :</P>
        <Formula>{String.raw`r = \frac{4}{\sqrt{2} \times \sqrt{9{,}2}} = \frac{4}{4{,}289} = 0{,}933.`}</Formula>
        <P>
          La corrélation est forte et positive : les deux variables évoluent dans le même sens, presque le long d’une
          droite. Cette droite a pour pente la covariance divisée par la variance de X :
        </P>
        <Formula>{String.raw`b = \frac{\sigma_{XY}}{\sigma_X^2} = \frac{4}{2} = 2.`}</Formula>
        <P>et pour ordonnée à l’origine la valeur qui fait passer la droite par le point des deux moyennes :</P>
        <Formula>{String.raw`a = \bar{y} - b\bar{x} = 7 - 2 \times 3 = 1.`}</Formula>
        <Formula>{String.raw`y = 1 + 2x.`}</Formula>
        <P>
          Le point des deux moyennes est bien sur la droite : pour trois, elle donne sept. Pour une valeur de trois
          virgule cinq, la prévision vaut huit.
        </P>
        <Formula>{String.raw`y^{*} = 1 + 2 \times 3{,}5 = 8.`}</Formula>
        <P>
          La variance résiduelle est la part de la variance de Y que la droite ne capte pas, et le coefficient de
          détermination la part qu’elle capte :
        </P>
        <Formula>{String.raw`\sigma_e^2 = 9{,}2 \times (1 - 0{,}933^2) = 1{,}19, \qquad R^2 = 0{,}933^2 = 0{,}871.`}</Formula>
        <P>Quatre-vingt-sept pour cent de la variance de Y est donc expliquée par la droite.</P>
      </>
    ),
    result: { value: String.raw`y = 1 + 2x`, sentence: 'Corrélation 0,933, droite y = 1 + 2x, prévision 8 pour 3,5 et 87 % de la variance expliquée.' },
  },
  {
    n: 30,
    chapter: 4,
    section: '4.7',
    level: 'Moyen',
    title: 'Le plus grand des deux trièdres',
    statement: (
      <p className="m-0">
        On lance deux trièdres équilibrés numérotés de un à quatre, et on note X le plus grand des deux numéros obtenus.
        Donner la loi de X, puis la probabilité que X soit au plus égale à deux, son espérance, sa variance et son écart
        type.
      </p>
    ),
    find: String.raw`E(X) = \;?`,
    hint: (
      <p className="m-0">
        Les deux trièdres donnent seize couples équiprobables. Le plus grand vaut k exactement quand les deux numéros
        sont au plus k sans être tous les deux au plus k moins un.
      </p>
    ),
    answer: (
      <>
        <P>
          Chaque trièdre donne quatre résultats, donc l’expérience compte seize couples équiprobables. Le plus grand des
          deux numéros vaut k quand les deux numéros sont inférieurs ou égaux à k, sans être tous les deux inférieurs ou
          égaux à k moins un : il y a k carrés moins le carré précédent, soit deux k moins un cas.
        </P>
        <Formula>{String.raw`P(X = k) = \frac{k^2 - (k-1)^2}{16} = \frac{2k-1}{16}.`}</Formula>
        <P>La loi de X se lit donc sur quatre valeurs, et la somme des probabilités vaut bien un :</P>
        <Formula>{String.raw`P(X=1) = \frac{1}{16}, \quad P(X=2) = \frac{3}{16}, \quad P(X=3) = \frac{5}{16}, \quad P(X=4) = \frac{7}{16}.`}</Formula>
        <P>La probabilité que X soit au plus égale à deux additionne les deux premières :</P>
        <Formula>{String.raw`P(X \le 2) = \frac{1+3}{16} = 0{,}25.`}</Formula>
        <P>L’espérance pondère les quatre valeurs par leurs probabilités :</P>
        <Formula>{String.raw`E(X) = \frac{1 + 6 + 15 + 28}{16} = \frac{50}{16} = 3{,}125.`}</Formula>
        <P>
          La variance se calcule par la seconde formule, la moyenne des carrés moins le carré de la moyenne :
        </P>
        <Formula>{String.raw`E(X^2) = \frac{1 + 12 + 45 + 112}{16} = 10{,}625,`}</Formula>
        <Formula>{String.raw`V(X) = 10{,}625 - 3{,}125^2 = 0{,}859.`}</Formula>
        <P>L’écart type est la racine de cette variance, soit environ zéro virgule quatre-vingt-treize.</P>
        <Formula>{String.raw`\sigma(X) = \sqrt{0{,}859} = 0{,}927.`}</Formula>
      </>
    ),
    result: { value: String.raw`E(X) = 3{,}125`, sentence: 'Le plus grand des deux numéros vaut 3,125 en moyenne, avec une variance de 0,859.' },
  },
  {
    n: 31,
    chapter: 4,
    section: '4.7',
    level: 'Moyen',
    title: 'La loi de Pareto',
    statement: (
      <p className="m-0">
        Soit X une variable aléatoire continue de densité f(x) = 1/x² pour x supérieur à un. Vérifier que l’intégrale de
        la densité sur la droite réelle vaut un, puis calculer l’espérance.
      </p>
    ),
    find: String.raw`E(X) = \;?`,
    hint: (
      <p className="m-0">
        La densité est nulle en dessous de un, donc l’intégrale part de un. Pour l’espérance, c’est l’intégrale de x
        fois la densité, et la primitive obtenue ne s’annule pas à l’infini.
      </p>
    ),
    answer: (
      <>
        <P>
          La densité est nulle pour x inférieur ou égal à un, donc l’intégrale sur la droite réelle se réduit à
          l’intégrale de un à l’infini :
        </P>
        <Formula>{String.raw`\int_{-\infty}^{+\infty} f(x)\,dx = \int_{1}^{+\infty} \frac{dx}{x^2} = \left[-\frac{1}{x}\right]_{1}^{+\infty} = 1.`}</Formula>
        <P>L’intégrale vaut bien un : la fonction est une densité de probabilité.</P>
        <P>
          L’espérance est l’intégrale de x fois la densité. Ici x fois un sur x carré se simplifie en un sur x, dont la
          primitive est le logarithme :
        </P>
        <Formula>{String.raw`E(X) = \int_{1}^{+\infty} x \cdot \frac{1}{x^2}\,dx = \int_{1}^{+\infty} \frac{dx}{x} = \left[\ln x\right]_{1}^{+\infty}.`}</Formula>
        <P>
          Le logarithme tend vers l’infini, donc l’intégrale diverge : cette loi n’a pas d’espérance finie. C’est la
          propriété qui rend la loi de Pareto célèbre, une moyenne peut ne pas exister alors que la loi est parfaitement
          définie.
        </P>
      </>
    ),
    result: { value: String.raw`E(X) = +\infty`, sentence: 'La densité est bien une densité, mais l’espérance de cette loi de Pareto est infinie.' },
  },
  {
    n: 32,
    chapter: 4,
    section: '4.7',
    level: 'Difficile',
    title: 'Deux schémas thérapeutiques, en détail',
    statement: (
      <p className="m-0">
        Sur quarante malades traités avec le schéma A, six décès ; sur soixante malades traités avec le schéma B, quinze
        décès. Estimer les deux proportions, donner un intervalle de confiance de la première au risque de 1 %, tester au
        risque de 1 % si la seconde vaut 20 %, puis comparer les deux au risque de 5 %.
      </p>
    ),
    find: String.raw`p_1 = p_2 \;?`,
    hint: (
      <p className="m-0">
        Trois calculs séparés : un intervalle, un test de conformité, un test de comparaison. Le test de conformité
        utilise la variance sous l’hypothèse nulle, la comparaison la proportion regroupée.
      </p>
    ),
    answer: (
      <>
        <P>Les deux proportions observées valent quinze et vingt-cinq pour cent :</P>
        <Formula>{String.raw`\bar{p}_1 = \frac{6}{40} = 0{,}15, \qquad \bar{p}_2 = \frac{15}{60} = 0{,}25.`}</Formula>
        <P>L’intervalle de confiance de la première, au seuil de 1 %, utilise le quantile deux virgule cinq cent soixante-seize :</P>
        <Formula>{String.raw`IC_{99\%} = 0{,}15 \pm 2{,}576\sqrt{\frac{0{,}15 \times 0{,}85}{40}}`}</Formula>
        <Formula>{String.raw`IC_{99\%} = [0{,}005\ ;\ 0{,}295].`}</Formula>
        <P>
          Pour tester si la seconde proportion vaut vingt pour cent, on prend la variance sous cette hypothèse :
        </P>
        <Formula>{String.raw`u = \frac{0{,}25 - 0{,}20}{\sqrt{\dfrac{0{,}20 \times 0{,}80}{60}}} = \frac{0{,}05}{0{,}0516} = 0{,}968.`}</Formula>
        <P>
          La statistique reste sous la valeur critique de deux virgule cinq cent soixante-seize : on ne peut pas rejeter
          l’hypothèse d’une proportion de vingt pour cent au seuil de 1 %.
        </P>
        <P>
          Pour comparer les deux schémas, on regroupe les deux échantillons : vingt et un décès sur cent malades, soit
          vingt et un pour cent.
        </P>
        <Formula>{String.raw`\bar{p} = \frac{6 + 15}{40 + 60} = 0{,}21.`}</Formula>
        <Formula>{String.raw`u = \frac{0{,}15 - 0{,}25}{\sqrt{\left(\dfrac{1}{40} + \dfrac{1}{60}\right) \times 0{,}21 \times 0{,}79}} = -1{,}203.`}</Formula>
        <P>
          La statistique tombe entre les deux bornes opposées de un virgule quatre-vingt-seize : les deux schémas ne
          diffèrent pas significativement au risque de 5 %.
        </P>
      </>
    ),
    result: { value: String.raw`u = -1{,}203`, sentence: 'Quinze et vingt-cinq pour cent, un intervalle de [0,005 ; 0,295], et aucune différence significative entre les deux schémas au seuil de 5 %.' },
  },
  {
    n: 33,
    chapter: 4,
    section: '4.7',
    level: 'Difficile',
    title: 'Deux groupes de neuf malades',
    statement: (
      <p className="m-0">
        Deux groupes de neuf malades : le premier donne 15, 18, 17, 20, 21, 18, 17, 15 et 19 ; le second 12, 16, 17,
        18, 17, 15, 18, 14 et 16. Estimer moyennes et variances, donner pour le premier un intervalle de la moyenne et un
        de la variance, tester pour le second si la moyenne vaut seize puis si la variance vaut quatre, et comparer
        enfin variances et moyennes.
      </p>
    ),
    find: String.raw`\mu_1 = \mu_2 \;?`,
    hint: (
      <p className="m-0">
        Neuf individus, donc huit degrés de liberté partout : Student pour les moyennes, khi-deux pour les variances,
        Fisher pour la comparaison des variances.
      </p>
    ),
    answer: (
      <>
        <P>Les deux moyennes valent dix-sept virgule sept cent soixante-dix-huit et quinze virgule huit cent quatre-vingt-neuf :</P>
        <Formula>{String.raw`\bar{x}_1 = \frac{160}{9} = 17{,}778, \qquad \bar{x}_2 = \frac{143}{9} = 15{,}889.`}</Formula>
        <P>Les sommes des carrés des écarts donnent les deux variances estimées :</P>
        <Formula>{String.raw`s_1^2 = \frac{33{,}556}{8} = 4{,}194, \qquad s_2^2 = \frac{30{,}889}{8} = 3{,}861.`}</Formula>
        <P>
          L’intervalle de confiance de la première moyenne utilise la loi de Student à huit degrés de liberté, dont le
          quantile vaut deux virgule trois cent six :
        </P>
        <Formula>{String.raw`IC_{95\%}(\mu_1) = 17{,}778 \pm 2{,}306 \times \frac{2{,}048}{3}`}</Formula>
        <Formula>{String.raw`IC_{95\%}(\mu_1) = [16{,}20\ ;\ 19{,}35].`}</Formula>
        <P>Celui de la variance utilise les deux valeurs du khi-deux à huit degrés de liberté :</P>
        <Formula>{String.raw`IC_{95\%}(\sigma_1^2) = \left[\frac{8 \times 4{,}194}{17{,}535}\ ;\ \frac{8 \times 4{,}194}{2{,}180}\right] = [1{,}91\ ;\ 15{,}39].`}</Formula>
        <P>
          Pour le second groupe, la moyenne se teste avec la statistique de Student, qui vaut zéro virgule dix-sept en
          valeur absolue : on ne rejette pas l’hypothèse d’une moyenne de seize.
        </P>
        <Formula>{String.raw`t = \frac{15{,}889 - 16}{\dfrac{1{,}965}{3}} = -0{,}169.`}</Formula>
        <P>
          La variance se teste avec le khi-deux : la statistique vaut sept virgule sept cent vingt-deux, entre les deux
          bornes de la table, donc on ne rejette pas l’hypothèse d’une variance de quatre.
        </P>
        <Formula>{String.raw`y^2 = \frac{8 \times 3{,}861}{4} = 7{,}722.`}</Formula>
        <P>
          La comparaison des variances donne un rapport de un virgule zéro neuf, très loin de la valeur de Fisher à huit
          et huit degrés de liberté : les variances sont compatibles.
        </P>
        <Formula>{String.raw`f = \frac{4{,}194}{3{,}861} = 1{,}086.`}</Formula>
        <P>
          Les deux variances peuvent donc être regroupées, et la comparaison des moyennes se fait avec cette variance
          commune :
        </P>
        <Formula>{String.raw`s^2 = \frac{33{,}556 + 30{,}889}{16} = 4{,}028, \qquad s = 2{,}007.`}</Formula>
        <Formula>{String.raw`t = \frac{17{,}778 - 15{,}889}{2{,}007\sqrt{\dfrac{2}{9}}} = 1{,}997.`}</Formula>
        <P>
          La table de Student à seize degrés de liberté donne deux virgule cent vingt au seuil de 5 % : la statistique
          reste en dessous, et les deux moyennes ne diffèrent pas significativement.
        </P>
      </>
    ),
    result: { value: String.raw`t = 1{,}997 < 2{,}120`, sentence: 'Moyennes de 17,78 et 15,89, variances compatibles, et aucune différence significative entre les deux groupes au seuil de 5 %.' },
  },
  {
    n: 34,
    chapter: 4,
    section: '4.7',
    level: 'Difficile',
    title: 'La caféine et les neuf scores',
    statement: (
      <p className="m-0">
        Trois groupes de trois étudiants boivent une, deux ou trois tasses de café avant un examen, et obtiennent 50, 42,
        53 pour le premier, 48, 47, 65 pour le second, 57, 59, 48 pour le troisième. Utiliser le test de Shapiro et Wilk
        pour tester la normalité des neuf données.
      </p>
    ),
    find: String.raw`W = \;?`,
    hint: (
      <p className="m-0">
        Le test porte sur les neuf valeurs mises ensemble, pas groupe par groupe : on les classe toutes, puis on forme
        quatre différences symétriques.
      </p>
    ),
    answer: (
      <>
        <P>
          Les neuf valeurs classées sont quarante-deux, quarante-sept, quarante-huit, quarante-huit, cinquante,
          cinquante-trois, cinquante-sept, cinquante-neuf et soixante-cinq. La moyenne vaut cinquante-deux virgule onze.
        </P>
        <Formula>{String.raw`\bar{x} = \frac{469}{9} = 52{,}111.`}</Formula>
        <P>La somme des carrés des écarts à cette moyenne vaut quatre cent quatre virgule quatre-vingt-neuf :</P>
        <Formula>{String.raw`T^2 = \sum_{i=1}^{9}(x_i - \bar{x})^2 = 404{,}889.`}</Formula>
        <P>Les quatre différences entre valeurs symétriques valent vingt-trois, douze, neuf et cinq :</P>
        <Formula>{String.raw`d_1 = 23, \qquad d_2 = 12, \qquad d_3 = 9, \qquad d_4 = 5.`}</Formula>
        <P>Avec les coefficients du cours pour neuf observations, la quantité b vaut dix-neuf virgule six cent quatre-vingt-sept :</P>
        <Formula>{String.raw`b = 23 \times 0{,}5888 + 12 \times 0{,}3244 + 9 \times 0{,}1976 + 5 \times 0{,}0947 = 19{,}687.`}</Formula>
        <P>La statistique est le carré de cette quantité rapporté à la somme des carrés des écarts :</P>
        <Formula>{String.raw`W = \frac{19{,}687^2}{404{,}889} = 0{,}957.`}</Formula>
        <P>
          La table donne zéro virgule huit cent vingt-neuf pour neuf observations au seuil de 5 %. La statistique la
          dépasse : l’hypothèse de normalité est acceptée.
        </P>
      </>
    ),
    result: { value: String.raw`W = 0{,}957 > 0{,}829`, sentence: 'Les neuf scores peuvent être considérés comme normalement distribués au seuil de 5 %.' },
  },
  {
    n: 35,
    chapter: 4,
    section: '4.7',
    level: 'Moyen',
    title: 'Le cancer de la gorge, en révision',
    statement: (
      <p className="m-0">
        Mille personnes : trois cent quarante-quatre fumeurs atteints du cancer de la gorge, deux cent cinquante-huit
        fumeurs non atteints, cent soixante non-fumeurs atteints et deux cent trente-huit non-fumeurs non atteints.
        Rejeter ou non l’indépendance au risque de 5 %, et vérifier la validité du test.
      </p>
    ),
    find: String.raw`Q = \;?`,
    hint: (
      <p className="m-0">
        C’est le même calcul que l’exercice 5 du chapitre : quatre effectifs attendus, un degré de liberté, une valeur
        critique de trois virgule quatre-vingt-un.
      </p>
    ),
    answer: (
      <>
        <P>
          Les marges valent six cent deux et trois cent quatre-vingt-dix-huit pour les lignes, cinq cent quatre et quatre
          cent quatre-vingt-seize pour les colonnes. Les quatre effectifs attendus sont les produits divisés par mille :
          trois cent trois virgule quatre, deux cent quatre-vingt-dix-huit virgule six, deux cents virgule six et cent
          quatre-vingt-dix-sept virgule quatre.
        </P>
        <Formula>{String.raw`\frac{602 \times 504}{1000} = 303{,}4, \qquad \frac{398 \times 496}{1000} = 197{,}4.`}</Formula>
        <P>
          Tous dépassent cinq, donc le test est valide. La statistique additionne les écarts au carré rapportés aux
          attendus :
        </P>
        <Formula>{String.raw`Q = 5{,}43 + 5{,}52 + 8{,}22 + 8{,}35 = 27{,}52.`}</Formula>
        <P>
          Avec un degré de liberté, la valeur critique au seuil de 5 % vaut trois virgule quatre-vingt-un. La statistique
          la dépasse de loin : on rejette l’indépendance entre le fait de fumer et le cancer de la gorge.
        </P>
      </>
    ),
    result: { value: String.raw`Q = 27{,}52 > 3{,}841`, sentence: 'Indépendance rejetée au seuil de 5 %, et un test valide puisque les quatre effectifs attendus dépassent cinq.' },
  },
]
