import { F, P, T } from './ui'
import type { PaperAnswers } from './ui'

/** 2018-2019, session normale : le seul exercice que le diaporama donne.
    Les deux questions se font sur la loi normale et sa table. */
export const p2018_2019: PaperAnswers = [
  [
    {
      body: (
        <>
          <P>
            <T>
              {'La variable $X$ suit la loi normale de moyenne 170 et d’écart type 8, puisque la variance vaut 64. On centre et on réduit pour se ramener à la loi normale centrée réduite.'}
            </T>
          </P>
          <F>{String.raw`\frac{160-170}{8} = -1{,}25, \qquad \frac{176-170}{8} = 0{,}75.`}</F>
          <F>{String.raw`P(160 < X < 176) = P(-1{,}25 < Z < 0{,}75).`}</F>
          <P>
            <T>
              {String.raw`La table de la loi normale donne $\Phi(0{,}75) = 0{,}7734$ et $\Phi(-1{,}25) = 0{,}1056$. La probabilité de l’intervalle est la différence des deux.`}
            </T>
          </P>
          <F>{String.raw`P(160 < X < 176) = 0{,}7734 - 0{,}1056 = 0{,}6678.`}</F>
        </>
      ),
      result: {
        value: String.raw`P(160 < X < 176) = 0{,}6678`,
        sentence: 'Environ deux tiers des valeurs de X tombent entre 160 et 176.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'L’intervalle est centré sur la moyenne : en centrant et en réduisant, ses deux bornes deviennent $-z/8$ et $z/8$.'}
            </T>
          </P>
          <F>{String.raw`P(170 - z < X < 170 + z) = 2\Phi\left(\frac{z}{8}\right) - 1.`}</F>
          <P>
          <T>
          {String.raw`Cette probabilité vaut 0,668, ce qui isole la fonction de répartition.`}
          </T>
          </P>
          <F>{String.raw`\Phi\left(\frac{z}{8}\right) = \frac{1 + 0{,}668}{2} = 0{,}834.`}</F>
          <P>
            <T>
              {String.raw`La table donne $\Phi(0{,}97) = 0{,}8340$, donc $z/8 = 0{,}97$.`}
            </T>
          </P>
          <F>{String.raw`z = 8 \times 0{,}97 = 7{,}76.`}</F>
        </>
      ),
      result: {
        value: String.raw`z = 7{,}76`,
        sentence: 'L’intervalle de centre 170 et de demi-largeur 7,76 contient X avec une probabilité de 0,668.',
      },
    },
  ],
]
