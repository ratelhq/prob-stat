import type { ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'

/* The eight exercises of chapter 4, transcribed from Cours ProbStat.pdf p. 66
   à 68. The statements are the course's; the worked answers are ours, written
   in the method of the corrected sheets: the reasoning, the calculation, the
   result on its own line. */

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>

export const chapter4Exercises: ExerciseData[] = [
  {
    n: 20,
    chapter: 4,
    section: '4.6',
    level: 'Facile',
    title: 'Le taux de cholestérol, testé',
    statement: (
      <p className="m-0">
        On admet que le taux de cholestérol chez une femme suit une loi normale. Sur un échantillon de dix femmes, la
        somme des taux vaut 21,3 et la somme de leurs carrés vaut 47,49. Estimer la moyenne et la variance, donner un
        intervalle de confiance de la moyenne au seuil de 5 %, puis tester au même seuil l’hypothèse que la moyenne vaut
        deux.
      </p>
    ),
    find: String.raw`H_0 : \mu = 2 \;?`,
    hint: (
      <p className="m-0">
        La variance se calcule à partir des deux sommes, sans repasser par les dix valeurs. Dix femmes, donc Student à
        neuf degrés de liberté.
      </p>
    ),
    answer: (
      <>
        <P>
          La moyenne est la somme divisée par dix. La variance estimée se déduit de la somme des carrés, en retirant le
          carré de la moyenne multiplié par la taille, puis en divisant par neuf.
        </P>
        <Formula>{String.raw`\bar{x} = \frac{21{,}3}{10} = 2{,}13.`}</Formula>
        <Formula>{String.raw`s^2 = \frac{1}{9}\left(47{,}49 - 10 \times 2{,}13^2\right) = \frac{2{,}121}{9} = 0{,}2357.`}</Formula>
        <P>
          L’écart type estimé vaut zéro virgule quatre-vingt-cinq environ, et la table de Student à neuf degrés de
          liberté donne deux virgule deux cent soixante-deux au seuil de 5 %.
        </P>
        <Formula>{String.raw`s = 0{,}4855, \qquad t_{0{,}025}(9) = 2{,}262.`}</Formula>
        <Formula>{String.raw`IC_{95\%} = \bar{x} \pm t_\alpha \frac{s}{\sqrt{n}} = 2{,}13 \pm 2{,}262 \times \frac{0{,}4855}{\sqrt{10}}`}</Formula>
        <Formula>{String.raw`IC_{95\%} = [1{,}783\ ;\ 2{,}477].`}</Formula>
        <P>
          Pour le test, l’hypothèse nulle est que la moyenne vaut deux. La statistique rapporte l’écart de la moyenne
          observée à cette valeur à l’écart type de la moyenne :
        </P>
        <Formula>{String.raw`H_0 : \mu = 2 \quad \text{contre} \quad H_1 : \mu \neq 2, \qquad t = \frac{2{,}13 - 2}{\dfrac{0{,}4855}{\sqrt{10}}} = 0{,}847.`}</Formula>
        <P>
          La statistique tombe entre les deux bornes opposées de la valeur critique : on ne peut pas rejeter
          l’hypothèse nulle au seuil de 5 %.
        </P>
      </>
    ),
    result: { value: String.raw`t = 0{,}847 < 2{,}262`, sentence: 'La moyenne estimée est 2,13 avec un écart type de 0,49 ; l’hypothèse d’une moyenne de deux n’est pas rejetée.' },
  },
  {
    n: 21,
    chapter: 4,
    section: '4.6',
    level: 'Facile',
    title: 'La machine à embouteiller',
    statement: (
      <p className="m-0">
        Sur cent bouteilles, on a mesuré un volume moyen de 1,495 litre et un écart type corrigé de 0,01. Donner un
        intervalle de confiance de la moyenne au seuil de 1 %, puis tester au même seuil si la moyenne vaut 1,5 litre.
      </p>
    ),
    find: String.raw`H_0 : \mu = 1{,}5 \;?`,
    hint: (
      <p className="m-0">
        Cent bouteilles : grand échantillon, donc la loi normale et son quantile à 1 %, qui vaut deux virgule cinq cent
        soixante-seize. L’écart type de la moyenne est celui de l’échantillon divisé par la racine de cent, c’est-à-dire
        par dix.
      </p>
    ),
    answer: (
      <>
        <P>
          L’échantillon compte cent bouteilles, donc la moyenne suit une loi normale dont l’écart type est l’écart type
          observé divisé par la racine de la taille :
        </P>
        <Formula>{String.raw`\frac{s}{\sqrt{n}} = \frac{0{,}01}{10} = 0{,}001.`}</Formula>
        <P>Au seuil de 1 %, le quantile de la loi normale vaut deux virgule cinq cent soixante-seize.</P>
        <Formula>{String.raw`IC_{99\%} = 1{,}495 \pm 2{,}576 \times 0{,}001`}</Formula>
        <Formula>{String.raw`IC_{99\%} = [1{,}4924\ ;\ 1{,}4976].`}</Formula>
        <P>Pour le test, la statistique rapporte l’écart à la valeur de référence à ce même écart type :</P>
        <Formula>{String.raw`u = \frac{1{,}495 - 1{,}5}{0{,}001} = -5.`}</Formula>
        <P>
          La statistique dépasse largement la valeur critique en valeur absolue : on rejette l’hypothèse d’une moyenne de
          un virgule cinq litre, avec un risque de 1 % de se tromper.
        </P>
      </>
    ),
    result: { value: String.raw`|u| = 5 > 2{,}576`, sentence: 'La machine ne remplit pas 1,5 litre en moyenne : l’écart est significatif au seuil de 1 %.' },
  },
  {
    n: 22,
    chapter: 4,
    section: '4.6',
    level: 'Difficile',
    title: 'L’efficacité d’un traitement',
    statement: (
      <p className="m-0">
        Une maladie atteint 10 % d’une population. Un chercheur expérimente un traitement sur un échantillon de n
        individus et recense 5 % de malades. Quelle est la taille d’échantillon à partir de laquelle il peut conclure à
        l’efficacité du traitement au risque de 5 % ? Donner un intervalle de confiance de la proportion à ce même
        seuil.
      </p>
    ),
    find: String.raw`n_{\min} = \;?`,
    hint: (
      <p className="m-0">
        Écris la statistique du test de conformité d’une proportion avec la valeur de référence dix pour cent, puis
        demande-lui de dépasser le quantile de la loi normale. La taille apparaît sous la racine.
      </p>
    ),
    answer: (
      <>
        <P>
          L’hypothèse nulle est que la proportion reste celle de la population, dix pour cent. La statistique compare la
          proportion observée à cette valeur :
        </P>
        <Formula>{String.raw`u = \frac{0{,}05 - 0{,}10}{\sqrt{\dfrac{0{,}10 \times 0{,}90}{n}}} = \frac{-0{,}05\sqrt{n}}{0{,}3} = -0{,}1667\sqrt{n}.`}</Formula>
        <P>
          Pour conclure à l’efficacité, il faut que la statistique sorte de l’intervalle des valeurs critiques, dont la
          borne vaut un virgule quatre-vingt-seize au seuil de 5 % :
        </P>
        <Formula>{String.raw`0{,}1667\sqrt{n} > 1{,}96 \ \Rightarrow\ \sqrt{n} > 11{,}76 \ \Rightarrow\ n > 138{,}3.`}</Formula>
        <P>
          La conclusion tient donc à partir de cent trente-neuf individus, et pour toute taille supérieure : plus
          l’échantillon est grand, plus l’écart de cinq points devient significatif.
        </P>
        <P>
          L’intervalle de confiance de la proportion observée, à cette taille, se construit avec l’écart type estimé sur
          l’échantillon :
        </P>
        <Formula>{String.raw`IC_{95\%} = 0{,}05 \pm 1{,}96\sqrt{\frac{0{,}05 \times 0{,}95}{139}} = [0{,}014\ ;\ 0{,}086].`}</Formula>
      </>
    ),
    result: { value: String.raw`n \ge 139`, sentence: 'À partir de cent trente-neuf individus, la baisse de dix à cinq pour cent est significative au seuil de 5 %.' },
  },
  {
    n: 23,
    chapter: 4,
    section: '4.6',
    level: 'Moyen',
    title: 'La pipette et son écart type',
    statement: (
      <p className="m-0">
        Le volume d’une pipette suit une loi normale et le fabricant annonce un écart type de 0,2 microlitre. Sur vingt
        pipetages, on observe une moyenne de 10 microlitres et un écart type de 0,4 microlitre. Donner un intervalle de
        confiance de la variance au seuil de 5 %, puis tester au même seuil si l’écart type vaut 0,2.
      </p>
    ),
    find: String.raw`\sigma = 0{,}2 \;?`,
    hint: (
      <p className="m-0">
        Vingt pipetages, donc dix-neuf degrés de liberté. La statistique du test est le rapport de la variance observée
        à la variance annoncée, multiplié par dix-neuf.
      </p>
    ),
    answer: (
      <>
        <P>
          La variance observée est le carré de l’écart type, soit zéro virgule seize. Les deux valeurs du khi-deux à
          dix-neuf degrés de liberté qui laissent 2,5 % de chaque côté valent trente-deux virgule huit cent cinquante-deux
          et huit virgule neuf cent sept.
        </P>
        <Formula>{String.raw`s^2 = 0{,}4^2 = 0{,}16, \qquad a = 32{,}852, \qquad b = 8{,}907.`}</Formula>
        <Formula>{String.raw`IC_{95\%}(\sigma^2) = \left[\frac{19 \times 0{,}16}{32{,}852}\ ;\ \frac{19 \times 0{,}16}{8{,}907}\right]`}</Formula>
        <Formula>{String.raw`IC_{95\%}(\sigma^2) = [0{,}0925\ ;\ 0{,}3413].`}</Formula>
        <P>
          Pour le test, l’hypothèse nulle est que la variance vaut le carré de l’écart type annoncé, soit zéro virgule
          zéro quatre. La statistique se calcule avec dix-neuf degrés de liberté :
        </P>
        <Formula>{String.raw`y^2 = \frac{19 \times 0{,}16}{0{,}04} = 76.`}</Formula>
        <P>
          Soixante-seize dépasse la borne haute de trente-deux virgule huit cent cinquante-deux : on rejette l’hypothèse
          nulle. La pipette est significativement moins précise que ce que le fabricant annonce.
        </P>
      </>
    ),
    result: { value: String.raw`y^2 = 76 > 32{,}852`, sentence: 'L’écart type annoncé de 0,2 est rejeté au seuil de 5 % : l’échantillon donne 0,4.' },
  },
  {
    n: 24,
    chapter: 4,
    section: '4.6',
    level: 'Moyen',
    title: 'Fumeurs et cancer de la gorge',
    statement: (
      <p className="m-0">
        Mille personnes ont été interrogées : trois cent quarante-quatre fumeurs atteints du cancer de la gorge, deux
        cent cinquante-huit fumeurs non atteints, cent soixante non-fumeurs atteints et deux cent trente-huit
        non-fumeurs non atteints. Peut-on rejeter au risque de 5 % l’indépendance entre être fumeur et être atteint ?
        Vérifier la validité du test.
      </p>
    ),
    find: String.raw`Q = \;?`,
    hint: (
      <p className="m-0">
        Deux lignes et deux colonnes : un seul degré de liberté, et une valeur critique de trois virgule quatre-vingt-un.
        Chaque effectif attendu est le produit de sa ligne par sa colonne, divisé par mille.
      </p>
    ),
    answer: (
      <>
        <P>
          Les marges donnent six cent deux fumeurs et trois cent quatre-vingt-dix-huit non-fumeurs, cinq cent quatre
          atteints et quatre cent quatre-vingt-seize non atteints. Les effectifs attendus sont les produits des marges
          divisés par mille :
        </P>
        <Formula>{String.raw`\frac{602 \times 504}{1000} = 303{,}4, \qquad \frac{602 \times 496}{1000} = 298{,}6,`}</Formula>
        <Formula>{String.raw`\frac{398 \times 504}{1000} = 200{,}6, \qquad \frac{398 \times 496}{1000} = 197{,}4.`}</Formula>
        <P>
          Les quatre effectifs attendus dépassent cinq : le test est valide. La statistique additionne les écarts au
          carré rapportés aux attendus :
        </P>
        <Formula>{String.raw`Q = \frac{(344-303{,}4)^2}{303{,}4} + \frac{(258-298{,}6)^2}{298{,}6} + \frac{(160-200{,}6)^2}{200{,}6} + \frac{(238-197{,}4)^2}{197{,}4}`}</Formula>
        <Formula>{String.raw`Q = 5{,}43 + 5{,}52 + 8{,}22 + 8{,}35 = 27{,}52.`}</Formula>
        <P>
          Avec un degré de liberté, la table du khi-deux donne trois virgule quatre-vingt-un au seuil de 5 %. La
          statistique la dépasse largement : on rejette l’indépendance, et le cancer de la gorge est lié au fait de
          fumer dans cet échantillon.
        </P>
      </>
    ),
    result: { value: String.raw`Q = 27{,}52 > 3{,}841`, sentence: 'L’indépendance est rejetée au seuil de 5 %, et les quatre effectifs attendus valident le test.' },
  },
  {
    n: 25,
    chapter: 4,
    section: '4.6',
    level: 'Difficile',
    title: 'Dix dosages, testés pour leur normalité',
    statement: (
      <p className="m-0">
        Dix dosages ont donné 60, 80, 55, 45, 60, 65, 65, 60, 70 et 40. Utiliser le test de Shapiro et Wilk pour tester
        la normalité de ces données.
      </p>
    ),
    find: String.raw`W = \;?`,
    hint: (
      <p className="m-0">
        Range les dix valeurs, calcule la moyenne et la somme des carrés des écarts, puis forme les cinq différences
        entre valeurs symétriques et multiplie-les par les coefficients du cours pour dix observations.
      </p>
    ),
    answer: (
      <>
        <P>
          Le classement donne quarante, quarante-cinq, cinquante-cinq, soixante, soixante, soixante, soixante-cinq,
          soixante-cinq, soixante-dix et quatre-vingts. La moyenne vaut soixante, et la somme des carrés des écarts vaut
          mille deux cents.
        </P>
        <Formula>{String.raw`\bar{x} = \frac{600}{10} = 60, \qquad T^2 = \sum_{i=1}^{10}(x_i - \bar{x})^2 = 1200.`}</Formula>
        <P>Les cinq différences entre valeurs symétriques valent quarante, vingt-cinq, dix, cinq et zéro :</P>
        <Formula>{String.raw`d_1 = 40, \quad d_2 = 25, \quad d_3 = 10, \quad d_4 = 5, \quad d_5 = 0.`}</Formula>
        <P>Avec les coefficients du cours pour dix observations, la quantité b vaut trente-trois virgule quatre-vingt-seize :</P>
        <Formula>{String.raw`b = 40 \times 0{,}5739 + 25 \times 0{,}3291 + 10 \times 0{,}2141 + 5 \times 0{,}1224 = 33{,}94.`}</Formula>
        <P>La statistique est le carré de cette quantité rapporté à la somme des carrés des écarts :</P>
        <Formula>{String.raw`W = \frac{33{,}94^2}{1200} = 0{,}9597.`}</Formula>
        <P>
          La table de Shapiro et Wilk donne zéro virgule huit cent quarante-deux pour dix observations au seuil de 5 %.
          La statistique la dépasse : l’hypothèse de normalité est acceptée.
        </P>
      </>
    ),
    result: { value: String.raw`W = 0{,}9597 > 0{,}842`, sentence: 'Rien ne s’oppose à la normalité de ces dix dosages au seuil de 5 %.' },
  },
  {
    n: 26,
    chapter: 4,
    section: '4.6',
    level: 'Moyen',
    title: 'Deux hôpitaux, deux taux de guérison',
    statement: (
      <p className="m-0">
        Dans un premier hôpital, soixante-dix des cent malades traités guérissent ; dans un second, cent des cent
        cinquante malades traités guérissent. Que peut-on conclure au risque de 5 % en comparant les deux proportions ?
      </p>
    ),
    find: String.raw`u = \;?`,
    hint: (
      <p className="m-0">
        Deux proportions à comparer : la proportion regroupée sert à calculer l’écart type de la différence, et la
        statistique suit une loi normale.
      </p>
    ),
    answer: (
      <>
        <P>Les deux proportions observées valent soixante-dix pour cent et deux tiers :</P>
        <Formula>{String.raw`\bar{p}_1 = \frac{70}{100} = 0{,}70, \qquad \bar{p}_2 = \frac{100}{150} = 0{,}667.`}</Formula>
        <P>La proportion regroupée, qui sert sous l’hypothèse d’égalité, vaut :</P>
        <Formula>{String.raw`\bar{p} = \frac{70 + 100}{250} = 0{,}68.`}</Formula>
        <P>La statistique rapporte l’écart des deux proportions à son écart type :</P>
        <Formula>{String.raw`u = \frac{0{,}70 - 0{,}667}{\sqrt{\left(\dfrac{1}{100} + \dfrac{1}{150}\right) \times 0{,}68 \times 0{,}32}} = 0{,}553.`}</Formula>
        <P>
          La statistique tombe entre les deux bornes opposées de un virgule quatre-vingt-seize : on ne peut pas rejeter
          l’hypothèse d’égalité. Les deux hôpitaux ne diffèrent pas significativement au seuil de 5 %.
        </P>
      </>
    ),
    result: { value: String.raw`u = 0{,}553 < 1{,}96`, sentence: 'Aucune différence significative entre les deux taux de guérison au seuil de 5 %.' },
  },
  {
    n: 27,
    chapter: 4,
    section: '4.6',
    level: 'Difficile',
    title: 'La pression artérielle de deux groupes',
    statement: (
      <p className="m-0">
        Sur deux groupes de dix malades, on expérimente un traitement destiné à diminuer la pression artérielle. Le
        premier groupe donne 15, 18, 17, 20, 21, 18, 17, 15, 19 et 16 ; le second donne 12, 16, 17, 18, 17, 15, 18, 14,
        16 et 18. Les populations sont supposées gaussiennes. Le traitement a-t-il une action significative au risque de
        5 % ?
      </p>
    ),
    find: String.raw`\mu_1 = \mu_2 \;?`,
    hint: (
      <p className="m-0">
        Deux étapes : d’abord le rapport des deux variances contre la loi de Fisher, puis, si les variances ne diffèrent
        pas, la comparaison des moyennes avec une variance commune.
      </p>
    ),
    answer: (
      <>
        <P>Les deux moyennes valent dix-sept virgule six et seize virgule un :</P>
        <Formula>{String.raw`\bar{x}_1 = 17{,}6, \qquad \bar{x}_2 = 16{,}1.`}</Formula>
        <P>Les sommes des carrés des écarts donnent les deux variances estimées, sur neuf degrés de liberté chacune :</P>
        <Formula>{String.raw`s_1^2 = \frac{36{,}4}{9} = 4{,}044, \qquad s_2^2 = \frac{34{,}9}{9} = 3{,}878.`}</Formula>
        <P>
          Le rapport des deux variances vaut un virgule zéro quatre, très loin de la valeur de la table de Fisher à neuf
          et neuf degrés de liberté, qui dépasse quatre : on ne rejette pas l’égalité des variances.
        </P>
        <Formula>{String.raw`f = \frac{4{,}044}{3{,}878} = 1{,}043.`}</Formula>
        <P>
          Les variances peuvent donc être considérées comme égales, et la variance commune se calcule en regroupant les
          deux sommes :
        </P>
        <Formula>{String.raw`s^2 = \frac{36{,}4 + 34{,}9}{18} = 3{,}961, \qquad s = 1{,}990.`}</Formula>
        <P>La statistique de comparaison des moyennes utilise cette variance commune :</P>
        <Formula>{String.raw`t = \frac{17{,}6 - 16{,}1}{1{,}990\sqrt{\dfrac{1}{10} + \dfrac{1}{10}}} = 1{,}685.`}</Formula>
        <P>
          La table de Student à dix-huit degrés de liberté donne deux virgule cent un au seuil de 5 %. La statistique
          reste en dessous : le traitement n’a pas d’action significative sur la pression artérielle au risque demandé.
        </P>
      </>
    ),
    result: { value: String.raw`t = 1{,}685 < 2{,}101`, sentence: 'Les variances sont égales et les moyennes ne diffèrent pas significativement : le traitement ne se distingue pas au seuil de 5 %.' },
  },
]
