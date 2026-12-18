import type { ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'

/* The seven exercises of chapter 3, transcribed from Cours ProbStat.pdf p. 55
   et 56. The statements are the course's, with its own numbers; the hints and
   the worked answers are written here, in the method of the corrected sheets:
   the reasoning, then the calculation, then the result on its own line. */

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>

export const chapter3Exercises: ExerciseData[] = [
  {
    n: 13,
    chapter: 3,
    section: '3.3',
    level: 'Facile',
    title: 'L’âge moyen des employés',
    statement: (
      <p className="m-0">
        Pour estimer l’âge moyen d’une population de 4000 employés, un échantillon aléatoire de 40 employés est
        sélectionné. Quelle est la probabilité que l’âge moyen des employés de l’échantillon soit compris entre l’âge
        moyen de la population plus ou moins 2 ans, si l’on sait que l’écart type de la population est de 8,2 ans ?
      </p>
    ),
    find: String.raw`P\big(|\bar{X} - \mu| < 2\big) \;?`,
    hint: (
      <p className="m-0">
        L’échantillon compte quarante individus : la moyenne suit une loi normale dont l’écart type est celui de la
        population divisé par la racine de la taille. Ramène ensuite l’encadrement à un encadrement de la variable
        centrée réduite.
      </p>
    ),
    answer: (
      <>
        <P>
          La taille de l’échantillon est de quarante, donc au-delà du seuil de trente, et l’écart type de la population
          est connu : la moyenne de l’échantillon suit une loi normale de moyenne celle de la population et de variance
          l’écart type au carré divisé par la taille.
        </P>
        <Formula>{String.raw`\bar{X} \sim \mathcal{N}\left(\mu,\ \frac{\sigma^2}{n}\right), \qquad \frac{\sigma}{\sqrt{n}} = \frac{8{,}2}{\sqrt{40}} = 1{,}2965.`}</Formula>
        <P>
          On centre et on réduit l’encadrement : l’écart de deux ans devient un écart de deux divisé par cet écart type,
          soit un virgule cinq quatre.
        </P>
        <Formula>{String.raw`P\big(|\bar{X} - \mu| < 2\big) = P\left(|Z| < \frac{2}{1{,}2965}\right)`}</Formula>

        <Formula>{String.raw`P\big(|\bar{X} - \mu| < 2\big) = P(|Z| < 1{,}5426).`}</Formula>
        <P>
          La table de la loi normale centrée réduite donne alors la probabilité de l’intervalle, qui est le double de la
          probabilité de l’intervalle à une queue moins un.
        </P>
        <Formula>{String.raw`P = 2\Phi(1{,}5426) - 1 = 2 \times 0{,}9385 - 1 = 0{,}877.`}</Formula>
      </>
    ),
    result: { value: String.raw`P \approx 0{,}877`, sentence: 'Il y a environ 88 chances sur 100 que la moyenne de l’échantillon tombe à deux ans de celle de la population.' },
  },
  {
    n: 14,
    chapter: 3,
    section: '3.3',
    level: 'Facile',
    title: 'Le candidat à quarante pour cent',
    statement: (
      <p className="m-0">
        Une élection a eu lieu et un candidat a obtenu une proportion de 40 % des voix. On prélève un échantillon de
        100 bulletins de vote. Quelle est la probabilité que, dans l’échantillon, le candidat ait entre 35 % et 45 % des
        voix ?
      </p>
    ),
    find: String.raw`P(0{,}35 \le \bar{p} \le 0{,}45) \;?`,
    hint: (
      <p className="m-0">
        La proportion d’échantillon suit une loi normale dont la variance est le produit de la proportion par son
        complément, divisé par la taille. L’écart de cinq points se ramène donc à un écart réduit.
      </p>
    ),
    answer: (
      <>
        <P>
          La taille de l’échantillon vaut cent, donc elle est grande, et la proportion de la population vaut zéro
          virgule quatre. La proportion d’échantillon suit une loi normale, et son écart type se calcule :
        </P>
        <Formula>{String.raw`\sigma_{\bar{p}} = \sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0{,}4 \times 0{,}6}{100}} = 0{,}04899.`}</Formula>
        <P>
          L’encadrement demandé s’écarte de la proportion de la population de cinq points, vers le bas et vers le haut.
          On ramène cet écart à l’écart type :
        </P>
        <Formula>{String.raw`P(0{,}35 \le \bar{p} \le 0{,}45) = P\left(|Z| \le \frac{0{,}05}{0{,}04899}\right)`}</Formula>

        <Formula>{String.raw`P(0{,}35 \le \bar{p} \le 0{,}45) = P(|Z| \le 1{,}0206).`}</Formula>
        <P>La table de la loi normale donne alors la probabilité cherchée.</P>
        <Formula>{String.raw`P = 2\Phi(1{,}0206) - 1 = 2 \times 0{,}8461 - 1 = 0{,}692.`}</Formula>
      </>
    ),
    result: { value: String.raw`P \approx 0{,}692`, sentence: 'La probabilité que l’échantillon donne entre 35 et 45 % au candidat est d’environ 69 sur 100.' },
  },
  {
    n: 15,
    chapter: 3,
    section: '3.3',
    level: 'Moyen',
    title: 'La violence verbale au travail',
    statement: (
      <p className="m-0">
        Dans le cadre d’une étude sur la violence verbale au travail, on a interrogé au hasard 500 salariés de
        différents secteurs. 145 d’entre eux déclarent avoir déjà subi une violence verbale au travail. Identifier la
        population, la variable et son type ; donner une estimation ponctuelle de la proportion ; donner un intervalle
        de confiance à 90 % et à 99 % ; et dire si l’intervalle à 99 % est plus grand ou plus petit.
      </p>
    ),
    find: String.raw`\bar{p} = \frac{145}{500} \;?`,
    hint: (
      <p className="m-0">
        La variable est le fait d’avoir subi ou non une violence verbale : deux modalités, donc qualitative. Pour les
        intervalles, la formule de la proportion s’applique, avec un quantile différent selon le seuil.
      </p>
    ),
    answer: (
      <>
        <P>
          La population est l’ensemble des salariés des différents secteurs étudiés. La variable vaut « avoir déjà subi
          une violence verbale au travail », qui prend deux modalités : c’est une variable qualitative nominale.
        </P>
        <P>
          L’estimation ponctuelle est la proportion observée sur l’échantillon, soit le rapport des cas favorables à la
          taille :
        </P>
        <Formula>{String.raw`\bar{p} = \frac{145}{500} = 0{,}29.`}</Formula>
        <P>
          L’écart type de cette proportion se calcule une fois pour les deux intervalles, et l’intervalle a pour
          demi-largeur le quantile multiplié par cet écart type :
        </P>
        <Formula>{String.raw`\sqrt{\frac{\bar{p}(1-\bar{p})}{n}} = \sqrt{\frac{0{,}29 \times 0{,}71}{500}} = 0{,}02029.`}</Formula>
        <P>
          Au seuil de 90 %, le risque vaut dix pour cent et le quantile vaut un virgule six cent quarante-cinq :
        </P>
        <Formula>{String.raw`IC_{90\%} = \bar{p} \pm 1{,}645 \times 0{,}02029`}</Formula>

        <Formula>{String.raw`IC_{90\%} = [0{,}257\ ;\ 0{,}323].`}</Formula>
        <P>
          Au seuil de 99 %, le quantile vaut deux virgule cinq cent soixante-seize, et l’intervalle s’élargit :
        </P>
        <Formula>{String.raw`IC_{99\%} = \bar{p} \pm 2{,}576 \times 0{,}02029`}</Formula>

        <Formula>{String.raw`IC_{99\%} = [0{,}238\ ;\ 0{,}342].`}</Formula>
        <P>
          L’intervalle à 99 % est plus grand que celui à 90 %. C’est la contrepartie du seuil : pour se tromper moins
          souvent, il faut accepter une fourchette plus large.
        </P>
      </>
    ),
    result: { value: String.raw`\bar{p} = 0{,}29`, sentence: 'La proportion estimée est 0,29 ; elle est encadrée par [0,257 ; 0,323] à 90 % et par [0,238 ; 0,342] à 99 %.' },
  },
  {
    n: 16,
    chapter: 3,
    section: '3.3',
    level: 'Moyen',
    title: 'Le taux de cholestérol',
    statement: (
      <p className="m-0">
        On admet que le taux de cholestérol chez une femme suit une loi normale. Sur un échantillon de 10 femmes, on a
        obtenu les taux suivants, en grammes par litre : 3 ; 1,8 ; 2,1 ; 2,7 ; 1,4 ; 1,9 ; 2,2 ; 2,5 ; 1,7 ; 2.
      </p>
    ),
    find: String.raw`\bar{x} = \;? \qquad IC_{95\%}(\mu) = \;?`,
    hint: (
      <p className="m-0">
        Dix femmes, donc un petit échantillon : la variance de la population est inconnue, l’intervalle se lit dans la
        table de Student à neuf degrés de liberté. La variance à utiliser est celle divisée par neuf, pas par dix.
      </p>
    ),
    answer: (
      <>
        <P>
          La moyenne de l’échantillon est la somme des dix taux divisée par dix. La somme des dix valeurs vaut vingt et
          un virgule trois, donc la moyenne vaut deux virgule treize.
        </P>
        <Formula>{String.raw`\bar{x} = \frac{21{,}3}{10} = 2{,}13.`}</Formula>
        <P>
          La variance estimée se calcule sur les écarts à cette moyenne, divisés par neuf. La somme des carrés des
          écarts vaut deux virgule cent vingt et un :
        </P>
        <Formula>{String.raw`s^2 = \frac{1}{10-1}\sum_{i=1}^{10}(x_i - \bar{x})^2 = \frac{2{,}121}{9} = 0{,}2357,`}</Formula>
        <P>et l’écart type estimé est la racine de cette variance, soit zéro virgule quatre-vingt-cinq environ.</P>
        <Formula>{String.raw`s = \sqrt{0{,}2357} = 0{,}4855.`}</Formula>
        <P>
          L’échantillon compte dix individus, donc moins de trente, et la loi est normale : on utilise la loi de Student
          à neuf degrés de liberté. Au seuil de 95 %, le risque vaut 5 % et le quantile vaut deux virgule deux cent
          soixante-deux.
        </P>
        <Formula>{String.raw`t_{0{,}025}(9) = 2{,}262.`}</Formula>
        <P>L’intervalle a pour demi-largeur ce quantile multiplié par l’écart type divisé par la racine de dix.</P>
        <Formula>{String.raw`IC_{95\%} = \bar{x} \pm t_\alpha \frac{s}{\sqrt{n}} = 2{,}13 \pm 2{,}262 \times \frac{0{,}4855}{\sqrt{10}}`}</Formula>

        <Formula>{String.raw`IC_{95\%} = [1{,}783\ ;\ 2{,}477].`}</Formula>
      </>
    ),
    result: { value: String.raw`[1{,}783\ ;\ 2{,}477]`, sentence: 'La moyenne estimée est 2,13 g/l, et le vrai taux moyen est encadré par ces deux bornes au seuil de 95 %.' },
  },
  {
    n: 17,
    chapter: 3,
    section: '3.3',
    level: 'Difficile',
    title: 'La masse des pièces',
    statement: (
      <p className="m-0">
        Une machine produit des pièces dont la masse, en grammes, suit une loi normale. On tire un échantillon de 17
        pièces : 250 ; 254 ; 254 ; 253 ; 256 ; 250 ; 257 ; 251 ; 253 ; 255 ; 250 ; 255 ; 252 ; 261 ; 252 ; 251 ; 255.
        Donner une estimation ponctuelle de la moyenne et de la variance ; un intervalle de confiance à 99 % de la masse
        moyenne ; puis, en supposant la variance connue et égale à 8,51, la loi de la moyenne et la taille minimale pour
        un intervalle à 95 % d’amplitude inférieure à 2.
      </p>
    ),
    find: String.raw`n_{\min} = \;?`,
    hint: (
      <p className="m-0">
        Dix-sept pièces : petit échantillon, donc Student à seize degrés de liberté pour la moyenne. Pour la dernière
        question, l’amplitude d’un intervalle est le double de sa demi-largeur, et il faut la rendre inférieure à deux.
      </p>
    ),
    answer: (
      <>
        <P>
          La somme des dix-sept masses vaut quatre mille trois cent neuf, donc la moyenne de l’échantillon vaut deux
          cent cinquante-trois virgule quarante-sept.
        </P>
        <Formula>{String.raw`\bar{x} = \frac{4309}{17} = 253{,}47.`}</Formula>
        <P>
          La variance estimée se calcule sur seize degrés de liberté ; la somme des carrés des écarts vaut cent
          trente-six virgule deux :
        </P>
        <Formula>{String.raw`s^2 = \frac{136{,}2}{16} = 8{,}51, \qquad s = 2{,}917.`}</Formula>
        <P>
          L’échantillon est petit et la loi normale : la table de Student à seize degrés de liberté donne, au seuil de
          99 %, un quantile de deux virgule neuf cent vingt et un.
        </P>
        <Formula>{String.raw`t_{0{,}005}(16) = 2{,}921.`}</Formula>
        <Formula>{String.raw`IC_{99\%} = \bar{x} \pm t_\alpha \frac{s}{\sqrt{n}} = 253{,}47 \pm 2{,}921 \times \frac{2{,}917}{\sqrt{17}}`}</Formula>

        <Formula>{String.raw`IC_{99\%} = [251{,}40\ ;\ 255{,}54].`}</Formula>
        <P>
          Quand la variance de la population est connue, la moyenne de l’échantillon suit une loi normale dont la
          variance est cette variance divisée par la taille :
        </P>
        <Formula>{String.raw`\bar{X} \sim \mathcal{N}\left(\mu,\ \frac{8{,}51}{n}\right).`}</Formula>
        <P>
          L’amplitude de l’intervalle à 95 % vaut deux fois le quantile multiplié par l’écart type divisé par la racine
          de la taille. On écrit qu’elle est inférieure à deux et on isole la taille :
        </P>
        <Formula>{String.raw`2 \times 1{,}96 \times \frac{2{,}917}{\sqrt{n}} < 2`}</Formula>

        <Formula>{String.raw`\sqrt{n} > 5{,}717 \ \Rightarrow\ n > 32{,}68.`}</Formula>
        <P>La taille doit donc être un entier au moins égal à trente-trois.</P>
      </>
    ),
    result: { value: String.raw`n \ge 33`, sentence: 'La moyenne vaut 253,47 g avec une variance estimée de 8,51, et il faut au moins trente-trois pièces pour une amplitude inférieure à deux grammes.' },
  },
  {
    n: 18,
    chapter: 3,
    section: '3.3',
    level: 'Moyen',
    title: 'Le bicarbonate des comprimés',
    statement: (
      <p className="m-0">
        Chaque comprimé doit contenir 1625 mg de bicarbonate de sodium. On prélève 150 comprimés et on mesure la
        quantité de bicarbonate, regroupée en classes : [1610 ; 1615[ 7 comprimés, [1615 ; 1620[ 8, [1620 ; 1625[ 42,
        [1625 ; 1630[ 75, [1630 ; 1635[ 18. En convenant que les valeurs mesurées sont regroupées au centre de chaque
        classe, donner une estimation ponctuelle de la moyenne et de la variance ; puis un intervalle de confiance à
        95 % de la quantité moyenne.
      </p>
    ),
    find: String.raw`\bar{x} = \;? \qquad IC_{95\%} = \;?`,
    hint: (
      <p className="m-0">
        Une variable continue découpée en classes se traite par les centres : chaque classe est remplacée par son
        centre, avec son effectif. La population est supposée très grande, donc l’écart type de la moyenne se calcule
        avec la taille de l’échantillon.
      </p>
    ),
    answer: (
      <>
        <P>
          Les centres des cinq classes sont mille six cent douze virgule cinq, mille six cent dix-sept virgule cinq,
          mille six cent vingt-deux virgule cinq, mille six cent vingt-sept virgule cinq et mille six cent trente-deux
          virgule cinq. La moyenne se calcule en pondérant ces centres par les effectifs :
        </P>
        <Formula>{String.raw`\bar{x} = \frac{\sum_{i=1}^{5} n_i c_i}{150}`}</Formula>

        <Formula>{String.raw`\bar{x} = \frac{243820}{150} = 1625{,}47.`}</Formula>
        <P>
          La variance se calcule de la même façon, sur les carrés des centres, puis en retirant le carré de la moyenne :
        </P>
        <Formula>{String.raw`\frac{1}{150}\sum_{i=1}^{5} n_i c_i^2 - \bar{x}^2 = 22{,}33.`}</Formula>
        <P>La variance estimée, divisée par cent quarante-neuf, vaut vingt-deux virgule quarante-huit, et l’écart type quatre virgule soixante-quatorze.</P>
        <Formula>{String.raw`s^2 = 22{,}48, \qquad s = 4{,}74.`}</Formula>
        <P>
          La population est supposée très grande et l’échantillon de cent cinquante est grand : l’intervalle de la
          moyenne se construit avec le quantile de la loi normale au seuil de 95 %.
        </P>
        <Formula>{String.raw`IC_{95\%} = \bar{x} \pm 1{,}96 \times \frac{4{,}74}{\sqrt{150}}`}</Formula>

        <Formula>{String.raw`IC_{95\%} = [1624{,}71\ ;\ 1626{,}23].`}</Formula>
      </>
    ),
    result: { value: String.raw`[1624{,}71\ ;\ 1626{,}23]`, sentence: 'La quantité moyenne estimée est 1625,47 mg, et l’intervalle contient la valeur visée de 1625 mg.' },
  },
  {
    n: 19,
    chapter: 3,
    section: '3.3',
    level: 'Difficile',
    title: 'Le poids de raisin de la vigne',
    statement: (
      <p className="m-0">
        On a mesuré le poids de raisin produit par mètre carré sur 10 m² pris au hasard dans une vigne, et on suppose
        que ce poids suit une loi normale. Les résultats, en kilogrammes, sont 24 ; 34 ; 36 ; 41 ; 43 ; 47 ; 54 ; 59 ;
        65 ; 69. Donner une estimation ponctuelle de la moyenne et de la variance ; un intervalle de confiance à 95 % de
        la moyenne ; un intervalle de confiance à 95 % de la variance.
      </p>
    ),
    find: String.raw`IC_{95\%}(\sigma^2) = \;?`,
    hint: (
      <p className="m-0">
        La moyenne se lit directement, la variance se divise par neuf. Pour la variance elle-même, l’intervalle n’est
        pas symétrique : il se lit dans la table du khi-deux, avec deux valeurs qui laissent 2,5 % de chaque côté.
      </p>
    ),
    answer: (
      <>
        <P>
          La somme des dix poids vaut quatre cent soixante-douze, donc la moyenne vaut quarante-sept virgule deux.
        </P>
        <Formula>{String.raw`\bar{x} = \frac{472}{10} = 47{,}2.`}</Formula>
        <P>
          La somme des carrés des écarts à cette moyenne vaut mille huit cent soixante et onze virgule six, et la
          variance estimée se divise par neuf :
        </P>
        <Formula>{String.raw`s^2 = \frac{1871{,}6}{9} = 207{,}96, \qquad s = 14{,}42.`}</Formula>
        <P>
          L’échantillon compte dix individus et la loi est normale : l’intervalle de la moyenne se lit dans la table de
          Student à neuf degrés de liberté, où le quantile au seuil de 95 % vaut deux virgule deux cent soixante-deux.
        </P>
        <Formula>{String.raw`IC_{95\%}(\mu) = \bar{x} \pm t_\alpha \frac{s}{\sqrt{n}} = 47{,}2 \pm 2{,}262 \times \frac{14{,}42}{\sqrt{10}}`}</Formula>

        <Formula>{String.raw`IC_{95\%}(\mu) = [36{,}88\ ;\ 57{,}52].`}</Formula>
        <P>
          Pour la variance, on cherche les deux valeurs du khi-deux à neuf degrés de liberté qui laissent deux virgule
          cinq pour cent de chaque côté :
        </P>
        <Formula>{String.raw`a = \chi^2_{0{,}025}(9) = 19{,}023, \qquad b = \chi^2_{0{,}975}(9) = 2{,}700.`}</Formula>
        <P>L’intervalle s’écrit avec ces deux valeurs, et il n’est pas centré sur la variance observée.</P>
        <Formula>{String.raw`IC_{95\%}(\sigma^2) = \left[\frac{1871{,}6}{19{,}023}\ ;\ \frac{1871{,}6}{2{,}700}\right]`}</Formula>

        <Formula>{String.raw`IC_{95\%}(\sigma^2) = [98{,}4\ ;\ 693{,}2].`}</Formula>
      </>
    ),
    result: { value: String.raw`[98{,}4\ ;\ 693{,}2]`, sentence: 'La moyenne vaut 47,2 kg avec un intervalle de [36,88 ; 57,52], et la variance est encadrée par ces deux bornes.' },
  },
]
