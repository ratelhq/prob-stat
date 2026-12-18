import { AnsTable, F, P, T } from './ui'
import type { PaperAnswers } from './ui'

/** 2016-2017, session normale : l’exercice 2 de série double, l’exercice 3 de
    comparaison de proportions, l’exercice 4 de normalité. L’exercice 1 du
    sujet n’est pas dans le diaporama. */
export const p2016_2017_normale: PaperAnswers = [
  [
    {
      body: (
        <>
          <P>
            <T>
              {'Les deux séries comptent cinq valeurs. On les classe pour lire les médianes : ce sont les troisièmes valeurs des deux classements.'}
            </T>
          </P>
          <F>{String.raw`X : 3 \ ;\ 4 \ ;\ 8 \ ;\ 9 \ ;\ 11 \ \Rightarrow\ Me_X = 8.`}</F>
          <F>{String.raw`Y : 1 \ ;\ 2 \ ;\ 3 \ ;\ 4 \ ;\ 5 \ \Rightarrow\ Me_Y = 3.`}</F>
          <P>
            <T>{'Les sommes valent 35 pour $X$ et 15 pour $Y$, ce qui donne les deux moyennes.'}</T>
          </P>
          <F>{String.raw`\bar{x} = \frac{35}{5} = 7, \qquad \bar{y} = \frac{15}{5} = 3.`}</F>
          <P>
            <T>
              {'Les sommes des carrés valent 291 et 55. La variance est la moyenne des carrés moins le carré de la moyenne.'}
            </T>
          </P>
          <F>{String.raw`\sigma_X^2 = \frac{291}{5} - 7^2 = 58{,}2 - 49 = 9{,}2,`}</F>
          <F>{String.raw`\sigma_Y^2 = \frac{55}{5} - 3^2 = 11 - 9 = 2.`}</F>
        </>
      ),
      result: {
        value: String.raw`Me_X = 8, \quad Me_Y = 3, \quad \bar{x} = 7, \quad \bar{y} = 3, \quad \sigma_X^2 = 9{,}2, \quad \sigma_Y^2 = 2`,
        sentence: 'Les deux séries sont centrées sur 7 et sur 3, et X est beaucoup plus dispersée que Y.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>{'La somme des produits $x_i y_i$ vaut 125, ce qui donne la covariance avec les deux moyennes.'}</T>
          </P>
          <F>{String.raw`\sigma_{XY} = \frac{125}{5} - 7 \times 3 = 25 - 21 = 4.`}</F>
          <P>
            <T>
              {'Le coefficient de corrélation rapporte la covariance aux deux écarts types, 3,033 pour $X$ et 1,414 pour $Y$.'}
            </T>
          </P>
          <F>{String.raw`r = \frac{4}{3{,}033 \times 1{,}414} = \frac{4}{4{,}290} = 0{,}933.`}</F>
          <P>
            <T>
              {'La corrélation est forte et positive : les deux variables varient dans le même sens, une valeur élevée de $X$ va avec une valeur élevée de $Y$.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`\sigma_{XY} = 4, \qquad r = 0{,}933`,
        sentence: 'La liaison entre X et Y est forte et croissante.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`La pente de la droite de $Y$ en $X$ est la covariance divisée par la variance de $X$, et la droite passe par le point moyen $(7\ ;\ 3)$.`}
            </T>
          </P>
          <F>{String.raw`b = \frac{4}{9{,}2} = 0{,}435.`}</F>
          <F>{String.raw`a = 3 - 0{,}435 \times 7 = -0{,}043.`}</F>
          <F>{String.raw`y = -0{,}043 + 0{,}435\,x.`}</F>
        </>
      ),
      result: {
        value: String.raw`y = -0{,}043 + 0{,}435\,x`,
        sentence: 'Chaque unité de plus en X fait monter Y de 0,435 en moyenne.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`Le nuage compte cinq points : $(11\ ;\ 5)$, $(3\ ;\ 1)$, $(9\ ;\ 3)$, $(4\ ;\ 2)$ et $(8\ ;\ 4)$. La droite passe par le point moyen, et on la trace entre les deux extrémités du nuage.`}
            </T>
          </P>
          <F>{String.raw`x = 3 \ \Rightarrow\ y = 1{,}26, \qquad x = 11 \ \Rightarrow\ y = 4{,}74.`}</F>
        </>
      ),
      figure: {
        kind: 'scatter',
        points: [
          [11, 5],
          [3, 1],
          [9, 3],
          [4, 2],
          [8, 4],
        ],
        line: [
          [3, 1.26],
          [11, 4.74],
        ],
        xLabel: 'x',
        yLabel: 'y',
      },
      result: {
        value: String.raw`y = -0{,}043 + 0{,}435\,x`,
        sentence: 'Le nuage et sa droite sont tracés : les cinq points s’alignent autour d’une droite croissante.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La valeur $x^{*} = 4{,}5$ se lit sur la droite : on remplace $x$ par 4,5 dans l’équation.'}
            </T>
          </P>
          <F>{String.raw`y^{*} = -0{,}043 + 0{,}435 \times 4{,}5 = 1{,}91.`}</F>
        </>
      ),
      result: {
        value: String.raw`y^{*} = 1{,}91`,
        sentence: 'À la valeur 4,5 de X correspond une valeur prévue de 1,91 pour Y.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'Le coefficient de détermination est le carré du coefficient de corrélation, et la variance résiduelle est la part de la variance de $Y$ que la droite ne représente pas.'}
            </T>
          </P>
          <F>{String.raw`R^2 = 0{,}933^2 = 0{,}870.`}</F>
          <F>{String.raw`\sigma_e^2 = \sigma_Y^2\,(1 - R^2) = 2 \times (1 - 0{,}870) = 0{,}261.`}</F>
          <P>
            <T>
              {'Quatre-vingt-sept pour cent de la variance de $Y$ est expliquée par $X$ : la droite résume bien le nuage, et il reste 0,261 de variance non expliquée.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`R^2 = 0{,}870, \qquad \sigma_e^2 = 0{,}261`,
        sentence: 'La régression explique 87 % de la dispersion de Y.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'La proportion observée pour 2014 vaut $80/120 = 0{,}667$. L’intervalle de confiance d’une proportion au seuil de 95 % utilise le quantile 1,96 et l’écart type estimé de la proportion.'}
            </T>
          </P>
          <F>{String.raw`\bar{p} = \frac{80}{120} = 0{,}667.`}</F>
          <F>{String.raw`\sqrt{\frac{\bar{p}(1-\bar{p})}{n}} = \sqrt{\frac{0{,}667 \times 0{,}333}{120}} = 0{,}0430.`}</F>
          <F>{String.raw`IC_{95\%} = \left[0{,}667 - 1{,}96 \times 0{,}0430\ ;\ 0{,}667 + 1{,}96 \times 0{,}0430\right].`}</F>
          <F>{String.raw`IC_{95\%} = [0{,}582\ ;\ 0{,}751].`}</F>
          <P>
            <T>
              {'Les conditions de validité sont réunies : 80 succès et 40 échecs, tous deux au-dessus de 5.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`IC_{95\%} = [0{,}582\ ;\ 0{,}751]`,
        sentence: 'La proportion réelle de réussite en 2014 est comprise entre 58,2 % et 75,1 %, avec une confiance de 95 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'On teste l’égalité de la proportion à 0,60 contre sa différence, au risque de 5 %. La proportion observée pour 2015 vaut $70/110 = 0{,}636$.'}
            </T>
          </P>
          <F>{String.raw`H_0 : p = 0{,}60 \qquad \text{contre} \qquad H_1 : p \neq 0{,}60.`}</F>
          <F>{String.raw`u = \frac{0{,}636 - 0{,}60}{\sqrt{\dfrac{0{,}60 \times 0{,}40}{110}}} = \frac{0{,}036}{0{,}0467} = 0{,}778.`}</F>
          <P>
            <T>
              {'Pour un risque de 5 %, le quantile de la loi normale vaut 1,96. La statistique tombe entre les deux bornes, donc on ne peut pas rejeter $H_0$.'}
            </T>
          </P>
          <F>{String.raw`u = 0{,}778 \in \left]-1{,}96\ ;\ 1{,}96\right[ \ \Rightarrow\ H_0 \text{ n’est pas rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`u = 0{,}778`,
        sentence: 'La proportion de réussite de 2015 ne diffère pas significativement de 60 % au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'On compare les deux proportions. Sous l’hypothèse d’égalité, les deux échantillons estiment une même proportion, qu’on obtient en les regroupant.'}
            </T>
          </P>
          <F>{String.raw`\bar{p} = \frac{80 + 70}{120 + 110} = \frac{150}{230} = 0{,}652.`}</F>
          <F>{String.raw`u = \frac{0{,}667 - 0{,}636}{\sqrt{\left(\dfrac{1}{120} + \dfrac{1}{110}\right) \times 0{,}652 \times 0{,}348}} = \frac{0{,}030}{0{,}0629} = 0{,}482.`}</F>
          <P>
            <T>
              {'La statistique est très inférieure à 1,96 : l’égalité des deux proportions n’est pas rejetée. Les deux années ne diffèrent pas significativement au risque de 5 %.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`u = 0{,}482`,
        sentence: 'Non, les deux années ne diffèrent pas significativement au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La validité du test précédent demande que les quatre produits, effectif fois proportion et effectif fois complément dans chaque échantillon, atteignent 5, avec la proportion regroupée.'}
            </T>
          </P>
          <F>{String.raw`120 \times 0{,}652 = 78{,}3, \qquad 120 \times 0{,}348 = 41{,}7,`}</F>
          <F>{String.raw`110 \times 0{,}652 = 71{,}7, \qquad 110 \times 0{,}348 = 38{,}3.`}</F>
          <P>
            <T>{'Les quatre produits dépassent largement 5 : le test est valide.'}</T>
          </P>
        </>
      ),
      result: {
        value: String.raw`\min = 38{,}3 > 5`,
        sentence: 'Les conditions de validité sont satisfaites dans les deux échantillons.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'On classe les neuf productions par ordre croissant, puis on forme les différences entre les valeurs symétriques du classement : la plus grande avec la plus petite, et ainsi de suite.'}
            </T>
          </P>
          <F>{String.raw`142 \ ;\ 147 \ ;\ 148 \ ;\ 148 \ ;\ 150 \ ;\ 153 \ ;\ 157 \ ;\ 159 \ ;\ 165.`}</F>
          <F>{String.raw`d_1 = 165 - 142 = 23, \qquad d_2 = 159 - 147 = 12,`}</F>
          <F>{String.raw`d_3 = 157 - 148 = 9, \qquad d_4 = 153 - 148 = 5.`}</F>
          <P>
            <T>
              {'La moyenne vaut $1369/9 = 152{,}111$ et la somme des carrés des écarts 404,889. Chaque différence est multipliée par le coefficient de la table pour neuf observations.'}
            </T>
          </P>
          <F>{String.raw`\bar{x} = 152{,}111, \qquad T^2 = \sum_{i=1}^{9}(x_i - \bar{x})^2 = 404{,}889.`}</F>
          <AnsTable
            head={['i', 'd_i', 'a_i', 'd_i a_i']}
            rows={[
              ['1', '23', '0,5888', '13,542'],
              ['2', '12', '0,3244', '3,893'],
              ['3', '9', '0,1976', '1,778'],
              ['4', '5', '0,0947', '0,474'],
            ]}
          />
          <F>{String.raw`b = \sum_{i=1}^{4} d_i a_i = 19{,}687, \qquad W = \frac{b^2}{T^2} = \frac{387{,}58}{404{,}889} = 0{,}957.`}</F>
          <P>
            <T>
              {'Pour un risque de 5 % et neuf observations, la table de Shapiro et Wilk donne une valeur critique de 0,829. La statistique la dépasse.'}
            </T>
          </P>
          <F>{String.raw`W = 0{,}957 > w_\alpha = 0{,}829.`}</F>
        </>
      ),
      result: {
        value: String.raw`W = 0{,}957 > 0{,}829`,
        sentence: 'L’hypothèse de normalité des neuf productions est acceptée au risque de 5 %.',
      },
    },
  ],
]
