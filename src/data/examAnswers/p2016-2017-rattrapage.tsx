import { AnsTable, F, P, T } from './ui'
import type { PaperAnswers } from './ui'

/** 2016-2017, session de rattrapage : la densité, la série double, les deux
    échantillons de produits. */
export const p2016_2017_rattrapage: PaperAnswers = [
  [
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`La densité est nulle en dehors de l’intervalle $]1\ ;\ +\infty[$, donc l’intégrale sur la droite réelle se réduit à l’intégrale de 1 à l’infini.`}
            </T>
          </P>
          <F>{String.raw`\int_{-\infty}^{+\infty} f(x)\,dx = \int_{1}^{+\infty} \frac{1}{x^2}\,dx = \left[-\frac{1}{x}\right]_{1}^{+\infty} = 0 - (-1) = 1.`}</F>
          <P>
            <T>
              {'L’intégrale vaut 1 et la fonction est positive : c’est bien une densité de probabilité.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`\int_{-\infty}^{+\infty} f(x)\,dx = 1`,
        sentence: 'La fonction proposée est une densité de probabilité.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'L’espérance se calcule en intégrant $x$ fois la densité sur son support, ce qui donne une intégrale impropre.'}
            </T>
          </P>
          <F>{String.raw`E(X) = \int_{1}^{+\infty} x \cdot \frac{1}{x^2}\,dx = \int_{1}^{+\infty} \frac{dx}{x} = \left[\ln x\right]_{1}^{+\infty} = +\infty.`}</F>
          <P>
            <T>
              {'L’intégrale diverge : l’espérance n’existe pas, et la loi n’a pas de moyenne.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`E(X) = +\infty`,
        sentence: 'L’espérance n’existe pas : l’intégrale qui la définit diverge.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'Les deux séries comptent dix valeurs. On les classe, et la médiane est la moyenne des cinquième et sixième valeurs.'}
            </T>
          </P>
          <F>{String.raw`X : 2 \ ;\ 5 \ ;\ 7 \ ;\ 8 \ ;\ 11 \ ;\ 13 \ ;\ 14 \ ;\ 16 \ ;\ 20 \ ;\ 24.`}</F>
          <F>{String.raw`Me_X = \frac{11 + 13}{2} = 12.`}</F>
          <F>{String.raw`Y : 2 \ ;\ 3 \ ;\ 7 \ ;\ 8 \ ;\ 8 \ ;\ 10 \ ;\ 12 \ ;\ 13 \ ;\ 17 \ ;\ 20 \ \Rightarrow\ Me_Y = \frac{8 + 10}{2} = 9.`}</F>
          <P>
            <T>
              {'La moitié des individus a une ancienneté inférieure à 12 ans et des absences inférieures à 9 jours, l’autre moitié se situe au-dessus.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`Me_X = 12, \qquad Me_Y = 9`,
        sentence: 'Le centre de la série se lit à 12 ans d’ancienneté et à 9 jours d’absence.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>{'Les sommes valent 120 pour $X$ et 100 pour $Y$, ce qui donne les deux moyennes.'}</T>
          </P>
          <F>{String.raw`\bar{x} = \frac{120}{10} = 12, \qquad \bar{y} = \frac{100}{10} = 10.`}</F>
          <P>
            <T>{'Les sommes des carrés valent 1860 et 1292, d’où les deux variances.'}</T>
          </P>
          <F>{String.raw`\sigma_X^2 = \frac{1860}{10} - 12^2 = 186 - 144 = 42,`}</F>
          <F>{String.raw`\sigma_Y^2 = \frac{1292}{10} - 10^2 = 129{,}2 - 100 = 29{,}2.`}</F>
        </>
      ),
      result: {
        value: String.raw`\bar{x} = 12, \quad \bar{y} = 10, \quad \sigma_X^2 = 42, \quad \sigma_Y^2 = 29{,}2`,
        sentence: 'Les deux moyennes valent 12 et 10, et X est la plus dispersée des deux séries.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>{'La somme des produits $x_i y_i$ vaut 1473, ce qui donne la covariance.'}</T>
          </P>
          <F>{String.raw`\sigma_{XY} = \frac{1473}{10} - 12 \times 10 = 147{,}3 - 120 = 27{,}3.`}</F>
          <P>
            <T>
              {'Le coefficient de corrélation rapporte la covariance aux deux écarts types, 6,481 pour $X$ et 5,404 pour $Y$.'}
            </T>
          </P>
          <F>{String.raw`r = \frac{27{,}3}{6{,}481 \times 5{,}404} = \frac{27{,}3}{35{,}02} = 0{,}780.`}</F>
          <P>
            <T>
              {'La corrélation est forte et positive : plus l’ancienneté augmente, plus les jours d’absence augmentent en moyenne.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`\sigma_{XY} = 27{,}3, \qquad r = 0{,}780`,
        sentence: 'La liaison entre ancienneté et absences est forte et croissante.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`La pente est la covariance divisée par la variance de $X$, et la droite passe par le point moyen $(12\ ;\ 10)$.`}
            </T>
          </P>
          <F>{String.raw`b = \frac{27{,}3}{42} = 0{,}65, \qquad a = 10 - 0{,}65 \times 12 = 2{,}2.`}</F>
          <F>{String.raw`y = 2{,}2 + 0{,}65\,x.`}</F>
        </>
      ),
      result: {
        value: String.raw`y = 2{,}2 + 0{,}65\,x`,
        sentence: 'Chaque année d’ancienneté en plus ajoute 0,65 jour d’absence en moyenne.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`Le nuage compte dix points, de $(2\ ;\ 3)$ à $(24\ ;\ 20)$. La droite passe par le point moyen, et on la trace entre les deux extrémités du nuage.`}
            </T>
          </P>
          <F>{String.raw`x = 2 \ \Rightarrow\ y = 3{,}5, \qquad x = 24 \ \Rightarrow\ y = 17{,}8.`}</F>
        </>
      ),
      figure: {
        kind: 'scatter',
        points: [
          [16, 17],
          [8, 12],
          [7, 7],
          [5, 2],
          [11, 8],
          [2, 3],
          [14, 13],
          [13, 10],
          [20, 8],
          [24, 20],
        ],
        line: [
          [2, 3.5],
          [24, 17.8],
        ],
        xLabel: 'x',
        yLabel: 'y',
      },
      result: {
        value: String.raw`y = 2{,}2 + 0{,}65\,x`,
        sentence: 'Le nuage et sa droite sont tracés : les dix points montent avec X, deux d’entre eux passant sous la droite.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>{'La valeur $x^{*} = 10$ se lit sur la droite, en remplaçant $x$ par 10 dans l’équation.'}</T>
          </P>
          <F>{String.raw`y^{*} = 2{,}2 + 0{,}65 \times 10 = 8{,}7.`}</F>
        </>
      ),
      result: {
        value: String.raw`y^{*} = 8{,}7`,
        sentence: 'À 10 ans d’ancienneté correspond une prévision de 8,7 jours d’absence.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'Le coefficient de détermination est le carré du coefficient de corrélation, et la variance résiduelle la part non expliquée de la variance de $Y$.'}
            </T>
          </P>
          <F>{String.raw`R^2 = 0{,}780^2 = 0{,}608.`}</F>
          <F>{String.raw`\sigma_e^2 = \sigma_Y^2\,(1 - R^2) = 29{,}2 \times (1 - 0{,}608) = 11{,}46.`}</F>
          <P>
            <T>
              {'Soixante et un pour cent de la variance des absences est expliquée par l’ancienneté : la liaison est réelle mais laisse une bonne part inexpliquée.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`R^2 = 0{,}608, \qquad \sigma_e^2 = 11{,}46`,
        sentence: 'La droite explique 61 % de la dispersion des absences.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'Il s’agit d’une estimation : la variance se divise par $n-1$ et non par $n$. Les sommes valent 161 pour $A$ et 176 pour $B$, les sommes des carrés des écarts 34,9 et 36,4.'}
            </T>
          </P>
          <F>{String.raw`\bar{x}_A = \frac{161}{10} = 16{,}1, \qquad \bar{x}_B = \frac{176}{10} = 17{,}6.`}</F>
          <F>{String.raw`S_A^2 = \frac{34{,}9}{9} = 3{,}878, \qquad S_B^2 = \frac{36{,}4}{9} = 4{,}044.`}</F>
        </>
      ),
      result: {
        value: String.raw`\bar{x}_A = 16{,}1,\ S_A^2 = 3{,}878 \qquad \bar{x}_B = 17{,}6,\ S_B^2 = 4{,}044`,
        sentence: 'Le produit B a une moyenne plus élevée et une dispersion presque identique.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La variance de la population est inconnue et l’échantillon compte dix individus : on utilise la loi de Student à 9 degrés de liberté, dont le quantile au risque de 5 % vaut 2,262.'}
            </T>
          </P>
          <F>{String.raw`2{,}262 \times \frac{2{,}011}{\sqrt{10}} = 1{,}439.`}</F>
          <F>{String.raw`IC_{95\%} = \left[17{,}6 - 1{,}439\ ;\ 17{,}6 + 1{,}439\right].`}</F>
          <F>{String.raw`IC_{95\%} = [16{,}16\ ;\ 19{,}04].`}</F>
        </>
      ),
      result: {
        value: String.raw`IC_{95\%} = [16{,}16\ ;\ 19{,}04]`,
        sentence: 'La moyenne du groupe B est comprise entre 16,16 et 19,04, avec une confiance de 95 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'Pour une variance, on utilise la loi du khi-deux à 9 degrés de liberté. Au risque de 5 %, les deux valeurs qui laissent 2,5 % dans chaque queue sont 19,02 et 2,70.'}
            </T>
          </P>
          <F>{String.raw`IC_{95\%} = \left[\frac{34{,}9}{19{,}02}\ ;\ \frac{34{,}9}{2{,}70}\right] = [1{,}83\ ;\ 12{,}93].`}</F>
        </>
      ),
      result: {
        value: String.raw`IC_{95\%} = [1{,}83\ ;\ 12{,}93]`,
        sentence: 'La variance du groupe A est comprise entre 1,83 et 12,93, avec une confiance de 95 %.',
      },
    },
    {
      body: (
        <>
          <F>{String.raw`H_0 : \mu_B = 16 \qquad \text{contre} \qquad H_1 : \mu_B \neq 16.`}</F>
          <F>{String.raw`t = \frac{17{,}6 - 16}{\dfrac{2{,}011}{\sqrt{10}}} = \frac{1{,}6}{0{,}636} = 2{,}516.`}</F>
          <P>
            <T>
              {'Le quantile de Student à 9 degrés de liberté vaut 2,262 au risque de 5 %. La statistique le dépasse, donc on rejette $H_0$.'}
            </T>
          </P>
          <F>{String.raw`|t| = 2{,}516 > 2{,}262 \ \Rightarrow\ H_0 \text{ rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`t = 2{,}516 > 2{,}262`,
        sentence: 'La moyenne du groupe B diffère significativement de 16 au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <F>{String.raw`H_0 : \sigma_B^2 = 20 \qquad \text{contre} \qquad H_1 : \sigma_B^2 \neq 20.`}</F>
          <F>{String.raw`y^2 = \frac{(n-1)S_B^2}{\sigma_0^2} = \frac{9 \times 4{,}044}{20} = \frac{36{,}4}{20} = 1{,}82.`}</F>
          <P>
            <T>
              {'Pour 9 degrés de liberté et un risque de 5 %, les bornes du khi-deux valent 2,70 et 19,02. La statistique tombe sous la borne basse.'}
            </T>
          </P>
          <F>{String.raw`1{,}82 < 2{,}70 \ \Rightarrow\ H_0 \text{ rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`y^2 = 1{,}82 < 2{,}70`,
        sentence: 'La variance du groupe B diffère significativement de 20 au risque de 5 % : elle est plus petite.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`On compare les deux variances par leur rapport, rangé de façon à dépasser 1, et on lit la table de Fisher à $(9\ ;\ 9)$ degrés de liberté.`}
            </T>
          </P>
          <F>{String.raw`f = \frac{S_B^2}{S_A^2} = \frac{4{,}044}{3{,}878} = 1{,}043.`}</F>
          <P>
            <T>
              {String.raw`La table de Fisher ne donne pas la colonne 9 : à 9 degrés de liberté au dénominateur, elle donne 4,10 pour 8 degrés au numérateur et 3,96 pour 10, donc 4,03 pour $(9\ ;\ 9)$.`}
            </T>
          </P>
          <F>{String.raw`f = 1{,}043 < f_\alpha = 4{,}03 \ \Rightarrow\ H_0 \text{ n'est pas rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`f = 1{,}043 < 4{,}03`,
        sentence: 'Les variances des deux groupes ne diffèrent pas significativement au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'On classe les dix valeurs du groupe A et on forme les différences entre valeurs symétriques.'}
            </T>
          </P>
          <F>{String.raw`12 \ ;\ 14 \ ;\ 15 \ ;\ 16 \ ;\ 16 \ ;\ 17 \ ;\ 17 \ ;\ 18 \ ;\ 18 \ ;\ 18.`}</F>
          <F>{String.raw`d_1 = 6, \quad d_2 = 4, \quad d_3 = 3, \quad d_4 = 1, \quad d_5 = 1.`}</F>
          <P>
            <T>
              {'La moyenne vaut 16,1 et la somme des carrés des écarts 34,9. Chaque différence est multipliée par son coefficient pour dix observations.'}
            </T>
          </P>
          <AnsTable
            head={['i', 'd_i', 'a_i', 'd_i a_i']}
            rows={[
              ['1', '6', '0,5739', '3,443'],
              ['2', '4', '0,3291', '1,316'],
              ['3', '3', '0,2141', '0,642'],
              ['4', '1', '0,1224', '0,122'],
              ['5', '1', '0,0399', '0,040'],
            ]}
          />
          <F>{String.raw`b = 5{,}564, \qquad W = \frac{b^2}{T^2} = \frac{30{,}96}{34{,}9} = 0{,}887.`}</F>
          <P>
            <T>
              {'Pour dix observations et un risque de 5 %, la table de Shapiro et Wilk donne 0,842. La statistique la dépasse.'}
            </T>
          </P>
          <F>{String.raw`W = 0{,}887 > w_\alpha = 0{,}842.`}</F>
        </>
      ),
      result: {
        value: String.raw`W = 0{,}887 > 0{,}842`,
        sentence: 'L’hypothèse de normalité du groupe A est acceptée au risque de 5 %.',
      },
    },
  ],
]
