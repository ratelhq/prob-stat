import { AnsTable, F, Note, P, T } from './ui'
import type { PaperAnswers } from './ui'

/** 2017-2018, session normale : la loi normale, la régression, les proportions,
    la normalité sur douze valeurs. */
export const p2017_2018_normale: PaperAnswers = [
  [
    {
      body: (
        <>
          <P>
            <T>
              {'L’âge suit la loi normale de moyenne 13 mois et de variance 2,25, donc d’écart type 1,5 mois. On centre et on réduit.'}
            </T>
          </P>
          <F>{String.raw`\frac{11-13}{1{,}5} = -1{,}33, \qquad \frac{15-13}{1{,}5} = 1{,}33.`}</F>
          <F>{String.raw`P(11 < X < 15) = P(-1{,}33 < Z < 1{,}33).`}</F>
          <P>
            <T>
              {String.raw`La table donne $\Phi(1{,}33) = 0{,}9082$, et la loi normale est symétrique : la probabilité de l’intervalle est le double de l’écart à 0,5.`}
            </T>
          </P>
          <F>{String.raw`P(11 < X < 15) = 2 \times 0{,}9082 - 1 = 0{,}8164.`}</F>
          <Note>
            <T>
              {'[Lu comme un écart type, 2,25 donnerait un écart type de 2,25 mois et une probabilité de 0,626.]'}
            </T>
          </Note>
        </>
      ),
      result: {
        value: String.raw`P(11 < X < 15) = 0{,}8164`,
        sentence: 'Plus de huit enfants sur dix commencent à marcher entre 11 et 15 mois.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`Le score moyen d’un échantillon de 75 suit la loi normale de moyenne 84 et d’écart type $35/\sqrt{75} = 4{,}041$.`}
            </T>
          </P>
          <F>{String.raw`P(\bar{X} > 90) = P\left(Z > \frac{90 - 84}{4{,}041}\right) = P(Z > 1{,}48).`}</F>
          <P>
            <T>
              {String.raw`La table donne $\Phi(1{,}48) = 0{,}9306$ : la probabilité cherchée est le complément.`}
            </T>
          </P>
          <F>{String.raw`P(\bar{X} > 90) = 1 - 0{,}9306 = 0{,}0694.`}</F>
        </>
      ),
      result: {
        value: String.raw`P(\bar{X} > 90) = 0{,}0694`,
        sentence: 'Environ 7 % des échantillons de 75 produits donnent un score moyen supérieur à 90.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'Les deux séries comptent dix valeurs. Les sommes valent 159 et 278, les sommes des carrés 3481 et 9824, et la somme des produits 5755.'}
            </T>
          </P>
          <F>{String.raw`\bar{x} = 15{,}9, \qquad \bar{y} = 27{,}8.`}</F>
          <F>{String.raw`\sigma_X^2 = \frac{3481}{10} - 15{,}9^2 = 95{,}29, \qquad \sigma_Y^2 = \frac{9824}{10} - 27{,}8^2 = 209{,}56.`}</F>
          <F>{String.raw`\sigma_{XY} = \frac{5755}{10} - 15{,}9 \times 27{,}8 = 133{,}48.`}</F>
          <P>
            <T>
              {'La pente est la covariance divisée par la variance de $X$, et la droite passe par le point moyen.'}
            </T>
          </P>
          <F>{String.raw`b = \frac{133{,}48}{95{,}29} = 1{,}40, \qquad a = 27{,}8 - 1{,}40 \times 15{,}9 = 5{,}53.`}</F>
          <F>{String.raw`y = 5{,}53 + 1{,}40\,x.`}</F>
        </>
      ),
      result: {
        value: String.raw`y = 5{,}53 + 1{,}40\,x`,
        sentence: 'Chaque jour d’exposition en plus fait monter la prévision de 1,40 stomate par millimètre carré.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>{'Le coefficient de corrélation rapporte la covariance aux deux écarts types.'}</T>
          </P>
          <F>{String.raw`r = \frac{133{,}48}{9{,}762 \times 14{,}476} = 0{,}945.`}</F>
          <F>{String.raw`R^2 = 0{,}945^2 = 0{,}892.`}</F>
          <P>
            <T>
              {'La corrélation est très forte et positive : les deux variables augmentent ensemble, et 89 % de la variance du nombre de stomates est expliquée par les jours d’exposition.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`r = 0{,}945, \qquad R^2 = 0{,}892`,
        sentence: 'La liaison est très forte, et la droite explique 89 % de la dispersion.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>{'La prévision se fait en remplaçant $x$ par 20 dans l’équation de la droite.'}</T>
          </P>
          <F>{String.raw`y^{*} = 5{,}53 + 1{,}40 \times 20 = 33{,}5.`}</F>
        </>
      ),
      result: {
        value: String.raw`y^{*} = 33{,}5`,
        sentence: 'Après 20 jours d’exposition, on prévoit environ 33 ou 34 stomates par millimètre carré.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`Le nuage compte dix points, de $(2\ ;\ 4)$ à $(30\ ;\ 53)$. La droite passe par le point moyen, et on la trace entre les deux extrémités du nuage.`}
            </T>
          </P>
          <F>{String.raw`x = 2 \ \Rightarrow\ y = 8{,}33, \qquad x = 30 \ \Rightarrow\ y = 47{,}55.`}</F>
        </>
      ),
      figure: {
        kind: 'scatter',
        points: [
          [22, 31],
          [26, 36],
          [2, 4],
          [4, 10],
          [12, 23],
          [18, 28],
          [28, 48],
          [30, 53],
          [7, 25],
          [10, 20],
        ],
        line: [
          [2, 8.33],
          [30, 47.55],
        ],
        xLabel: 'x',
        yLabel: 'y',
      },
      result: {
        value: String.raw`y = 5{,}53 + 1{,}40\,x`,
        sentence: 'Le nuage et sa droite sont tracés : les dix points s’alignent le long de la droite, qui les traverse de bas en haut.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'La proportion observée pour le schéma A vaut $6/40 = 0{,}15$. L’intervalle au seuil de 95 % utilise le quantile 1,96.'}
            </T>
          </P>
          <F>{String.raw`\bar{p} = \frac{6}{40} = 0{,}15, \qquad \sqrt{\frac{\bar{p}(1-\bar{p})}{n}} = \sqrt{\frac{0{,}15 \times 0{,}85}{40}} = 0{,}0565.`}</F>
          <F>{String.raw`IC_{95\%} = \left[0{,}15 - 1{,}96 \times 0{,}0565\ ;\ 0{,}15 + 1{,}96 \times 0{,}0565\right].`}</F>
          <F>{String.raw`IC_{95\%} = [0{,}039\ ;\ 0{,}261].`}</F>
          <P>
            <T>{'Les conditions de validité sont réunies : 6 décès et 34 survivants, tous deux au-dessus de 5.'}</T>
          </P>
        </>
      ),
      result: {
        value: String.raw`IC_{95\%} = [0{,}039\ ;\ 0{,}261]`,
        sentence: 'La mortalité du schéma A est comprise entre 3,9 % et 26,1 %, avec une confiance de 95 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'On teste l’égalité de la proportion à 0,20 contre sa différence, au risque de 5 %. La proportion observée pour le schéma B vaut $15/60 = 0{,}25$.'}
            </T>
          </P>
          <F>{String.raw`H_0 : p = 0{,}20 \qquad \text{contre} \qquad H_1 : p \neq 0{,}20.`}</F>
          <F>{String.raw`u = \frac{0{,}25 - 0{,}20}{\sqrt{\dfrac{0{,}20 \times 0{,}80}{60}}} = \frac{0{,}05}{0{,}0516} = 0{,}968.`}</F>
          <P>
            <T>{'La statistique tombe entre les deux bornes du quantile 1,96 : on ne peut pas rejeter $H_0$.'}</T>
          </P>
          <F>{String.raw`u = 0{,}968 \in \left]-1{,}96\ ;\ 1{,}96\right[ \ \Rightarrow\ H_0 \text{ n’est pas rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`u = 0{,}968`,
        sentence: 'La mortalité du schéma B ne diffère pas significativement de 20 % au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'On compare les deux proportions. Sous l’hypothèse d’égalité, on les regroupe pour estimer la proportion commune.'}
            </T>
          </P>
          <F>{String.raw`\bar{p} = \frac{6 + 15}{40 + 60} = \frac{21}{100} = 0{,}21.`}</F>
          <F>{String.raw`u = \frac{0{,}15 - 0{,}25}{\sqrt{\left(\dfrac{1}{40} + \dfrac{1}{60}\right) \times 0{,}21 \times 0{,}79}} = \frac{-0{,}10}{0{,}0831} = -1{,}203.`}</F>
          <P>
            <T>
              {'La statistique reste entre les deux bornes : l’égalité des deux proportions n’est pas rejetée au risque de 5 %.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`u = -1{,}203`,
        sentence: 'Les deux schémas ne diffèrent pas significativement au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La validité du test de la question (3) demande que les quatre produits, effectif fois proportion et effectif fois complément, atteignent 5 dans chaque échantillon, avec la proportion regroupée.'}
            </T>
          </P>
          <F>{String.raw`40 \times 0{,}21 = 8{,}4, \qquad 40 \times 0{,}79 = 31{,}6,`}</F>
          <F>{String.raw`60 \times 0{,}21 = 12{,}6, \qquad 60 \times 0{,}79 = 47{,}4.`}</F>
          <P>
            <T>{'Les quatre produits dépassent 5 : le test est valide.'}</T>
          </P>
        </>
      ),
      result: {
        value: String.raw`\min = 8{,}4 > 5`,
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
              {'On réunit les douze poids et on les classe par ordre croissant, puis on forme les six différences entre valeurs symétriques.'}
            </T>
          </P>
          <F>{String.raw`4 \ ;\ 9 \ ;\ 10 \ ;\ 13 \ ;\ 15 \ ;\ 16 \ ;\ 17 \ ;\ 19 \ ;\ 20 \ ;\ 21 \ ;\ 23 \ ;\ 25.`}</F>
          <F>{String.raw`d_1 = 21, \quad d_2 = 14, \quad d_3 = 11, \quad d_4 = 7, \quad d_5 = 4, \quad d_6 = 1.`}</F>
          <P>
            <T>
              {'La moyenne vaut $192/12 = 16$ et la somme des carrés des écarts 420. Chaque différence est multipliée par son coefficient pour douze observations.'}
            </T>
          </P>
          <F>{String.raw`\bar{x} = 16, \qquad T^2 = \sum_{i=1}^{12}(x_i - \bar{x})^2 = 420.`}</F>
          <AnsTable
            head={['i', 'd_i', 'a_i', 'd_i a_i']}
            rows={[
              ['1', '21', '0,5475', '11,498'],
              ['2', '14', '0,3325', '4,655'],
              ['3', '11', '0,2347', '2,582'],
              ['4', '7', '0,1586', '1,110'],
              ['5', '4', '0,0922', '0,369'],
              ['6', '1', '0,0303', '0,030'],
            ]}
          />
          <F>{String.raw`b = 20{,}244.`}</F>
          <F>{String.raw`W = \frac{409{,}80}{420} = 0{,}976.`}</F>
          <P>
            <T>
              {'Pour un risque de 5 %, la table de Shapiro et Wilk donne une valeur critique de 0,859 pour douze observations. La statistique la dépasse.'}
            </T>
          </P>
          <F>{String.raw`W = 0{,}976 > w_\alpha = 0{,}859.`}</F>
        </>
      ),
      result: {
        value: String.raw`W = 0{,}976 > 0{,}859`,
        sentence: 'L’hypothèse de normalité des douze poids est acceptée au risque de 5 %.',
      },
    },
  ],
]
