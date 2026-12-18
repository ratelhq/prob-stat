import { AnsTable, F, P, T } from './ui'
import type { PaperAnswers } from './ui'

/** 2017-2018, session de rattrapage : les quarante-huit poids, le tableau de
    contingence, les deux classes de pouls. */
export const p2017_2018_rattrapage: PaperAnswers = [
  [
    {
      body: (
        <>
          <P>
            <T>
              {'Les poids vont de 60 à 180 grammes, soit une étendue de 120. Quatre classes de même amplitude donnent donc 30 grammes chacune, à partir de 60.'}
            </T>
          </P>
          <F>{String.raw`[60\ ;\ 90[, \quad [90\ ;\ 120[, \quad [120\ ;\ 150[, \quad [150\ ;\ 180].`}</F>
          <P>
            <T>
              {'Le dépouillement donne 10, 26, 8 et 4 individus. Le poids de 180 grammes tombe sur la borne haute et se compte dans la dernière classe. Chaque classe reçoit son centre, et les effectifs s’accumulent de classe en classe.'}
            </T>
          </P>
          <AnsTable
            head={['Classe', 'Effectif', 'Centre', 'Effectif cumulé']}
            rows={[
              ['[60 ; 90[', '10', '75', '10'],
              ['[90 ; 120[', '26', '105', '36'],
              ['[120 ; 150[', '8', '135', '44'],
              ['[150 ; 180]', '4', '165', '48'],
            ]}
          />
        </>
      ),
      result: {
        value: String.raw`n_1 = 10, \quad n_2 = 26, \quad n_3 = 8, \quad n_4 = 4`,
        sentence: 'Les 48 poids se répartissent en 10, 26, 8 et 4 individus dans les quatre classes de 30 grammes.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La fonction de répartition est en escalier : elle vaut 0 avant 60, puis monte à chaque borne de la part de la classe qui s’achève, rapportée à l’effectif total de 48.'}
            </T>
          </P>
          <F>{String.raw`F(90) = \frac{10}{48} = 0{,}208, \qquad F(120) = \frac{36}{48} = 0{,}75,`}</F>
          <F>{String.raw`F(150) = \frac{44}{48} = 0{,}917, \qquad F(180) = 1.`}</F>
        </>
      ),
      figure: {
        kind: 'step',
        steps: [
          [90, 0.2083],
          [120, 0.75],
          [150, 0.9167],
          [180, 1],
        ],
        xLabel: 'x',
        yLabel: 'F(x)',
      },
      result: {
        value: String.raw`F(90) = 0{,}208 \ \dots\ F(180) = 1`,
        sentence: 'La répartition est en escalier, avec un saut à chaque borne de classe et une valeur finale de 1.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`La médiane partage l’effectif en deux : c’est la 24e observation. Les dix premières sont dans la première classe, les observations 11 à 36 dans la deuxième, donc la médiane tombe dans $[90\ ;\ 120[$.`}
            </T>
          </P>
          <F>{String.raw`Me = 90 + 30 \times \frac{24 - 10}{26} = 90 + 16{,}15 = 106{,}15.`}</F>
        </>
      ),
      result: {
        value: String.raw`Me = 106{,}15`,
        sentence: 'La moitié des poissons pèsent moins de 106,15 grammes, l’autre moitié plus.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La moyenne, la variance et l’écart type se calculent sur les centres des classes du tableau construit à la question 1, pondérés par leurs effectifs : c’est la méthode du cours pour une série regroupée en classes.'}
            </T>
          </P>
          <F>{String.raw`\bar{x} = \frac{10 \times 75 + 26 \times 105 + 8 \times 135 + 4 \times 165}{48} = 108{,}75.`}</F>
          <F>{String.raw`10 \times 75^2 + 26 \times 105^2 + 8 \times 135^2 + 4 \times 165^2 = 597600.`}</F>
          <F>{String.raw`\sigma^2 = \frac{597600}{48} - 108{,}75^2 = 12450 - 11826{,}56 = 623{,}44.`}</F>
          <F>{String.raw`\sigma^2 = 12450 - 11826{,}56 = 623{,}44.`}</F>
          <F>{String.raw`\sigma = \sqrt{623{,}44} = 24{,}97.`}</F>
        </>
      ),
      result: {
        value: String.raw`\bar{x} = 108{,}75, \quad \sigma^2 = 623{,}44, \quad \sigma = 24{,}97`,
        sentence: 'Le poids moyen est de 108,75 grammes, avec un écart type de 24,97 grammes.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'On teste l’indépendance des deux caractères au risque de 5 %. Chaque effectif théorique est le produit du total de sa ligne et du total de sa colonne, divisé par l’effectif total, 140.'}
            </T>
          </P>
          <AnsTable
            head={['Case', 'Observé', 'Théorique', '(o - e)² / e']}
            rows={[
              ['Absence, antibio', '74', '60,6', '2,963'],
              ['Absence, placebo', '27', '40,4', '4,445'],
              ['Présence, antibio', '10', '23,4', '7,674'],
              ['Présence, placebo', '29', '15,6', '11,510'],
            ]}
          />
          <F>{String.raw`Q = 2{,}963 + 4{,}445 + 7{,}674 + 11{,}510 = 26{,}59.`}</F>
          <P>
            <T>
              {'Pour un degré de liberté et un risque de 5 %, la table du khi-deux donne 3,84. La statistique la dépasse largement.'}
            </T>
          </P>
          <F>{String.raw`Q = 26{,}59 > 3{,}84 \ \Rightarrow\ H_0 \text{ rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`Q = 26{,}59 > 3{,}84`,
        sentence: 'Oui, on rejette au risque de 5 % l’hypothèse d’indépendance : l’infection dépend du traitement.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'Le test n’est valide que si tous les effectifs théoriques atteignent 5. Le plus petit est celui de la case présence avec antibiothérapie.'}
            </T>
          </P>
          <F>{String.raw`\min E_{ij} = 15{,}6 \ \ge\ 5.`}</F>
        </>
      ),
      result: {
        value: String.raw`\min E_{ij} = 15{,}6 \ge 5`,
        sentence: 'Les quatre effectifs théoriques dépassent 5 : le test est valide.',
      },
    },
  ],
  [
    {
      body: (
        <>
          <P>
            <T>
              {'La classe 1 compte sept étudiants, sa moyenne vaut 83 et sa variance estimée 220,33. On utilise la loi de Student à 6 degrés de liberté, dont le quantile au risque de 5 % vaut 2,447.'}
            </T>
          </P>
          <F>{String.raw`\bar{x}_1 = \frac{581}{7} = 83, \qquad S_1^2 = \frac{1322}{6} = 220{,}33.`}</F>
          <F>{String.raw`2{,}447 \times \frac{14{,}844}{\sqrt{7}} = 13{,}73.`}</F>
          <F>{String.raw`IC_{95\%} = \left[83 - 13{,}73\ ;\ 83 + 13{,}73\right] = [69{,}27\ ;\ 96{,}73].`}</F>
          <F>{String.raw`IC_{95\%} = [69{,}27\ ;\ 96{,}73].`}</F>
        </>
      ),
      result: {
        value: String.raw`IC_{95\%} = [69{,}27\ ;\ 96{,}73]`,
        sentence: 'Le pouls moyen de la classe 1 est compris entre 69,27 et 96,73 battements par minute, avec une confiance de 95 %.',
      },
    },
    {
      body: (
        <>
          <F>{String.raw`H_0 : \mu_1 = 80 \qquad \text{contre} \qquad H_1 : \mu_1 \neq 80.`}</F>
          <F>{String.raw`t = \frac{83 - 80}{\dfrac{14{,}844}{\sqrt{7}}} = \frac{3}{5{,}610} = 0{,}535.`}</F>
          <P>
            <T>
              {'Le quantile de Student à 6 degrés de liberté vaut 2,447 : la statistique reste entre les deux bornes, donc on ne rejette pas $H_0$.'}
            </T>
          </P>
          <F>{String.raw`|t| = 0{,}535 < 2{,}447 \ \Rightarrow\ H_0 \text{ n’est pas rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`t = 0{,}535`,
        sentence: 'La moyenne de la classe 1 ne diffère pas significativement de 80 au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'La classe 2 a une variance estimée de 330,48, pour six degrés de liberté. Au risque de 5 %, les deux valeurs du khi-deux qui laissent 2,5 % dans chaque queue valent 14,45 et 1,24.'}
            </T>
          </P>
          <F>{String.raw`IC_{95\%} = \left[\frac{1982{,}86}{14{,}45}\ ;\ \frac{1982{,}86}{1{,}24}\right] = [137{,}22\ ;\ 1599{,}08].`}</F>
        </>
      ),
      result: {
        value: String.raw`IC_{95\%} = [137{,}22\ ;\ 1599{,}08]`,
        sentence: 'La variance du pouls de la classe 2 est comprise entre 137,22 et 1599,08, avec une confiance de 95 %.',
      },
    },
    {
      body: (
        <>
          <F>{String.raw`H_0 : \sigma_2^2 = 330 \qquad \text{contre} \qquad H_1 : \sigma_2^2 \neq 330.`}</F>
          <F>{String.raw`y^2 = \frac{(n-1)S_2^2}{\sigma_0^2} = \frac{1982{,}86}{330} = 6{,}01.`}</F>
          <P>
            <T>
              {'Pour 6 degrés de liberté et un risque de 5 %, les bornes valent 1,24 et 14,45. La statistique tombe entre les deux.'}
            </T>
          </P>
          <F>{String.raw`1{,}24 < y^2 = 6{,}01 < 14{,}45 \ \Rightarrow\ H_0 \text{ n’est pas rejetée}.`}</F>
        </>
      ),
      result: {
        value: String.raw`y^2 = 6{,}01`,
        sentence: 'La variance de la classe 2 ne diffère pas significativement de 330 au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {String.raw`On compare les deux variances par leur rapport, rangé de façon à dépasser 1, et on lit la table de Fisher à $(6\ ;\ 6)$ degrés de liberté.`}
            </T>
          </P>
          <F>{String.raw`f = \frac{S_2^2}{S_1^2} = \frac{330{,}48}{220{,}33} = 1{,}50.`}</F>
          <F>{String.raw`f_\alpha = 5{,}82 \quad \text{pour un risque de 5 \%}.`}</F>
          <P>
            <T>
              {'Le rapport est très inférieur à la valeur de la table : les deux variances ne diffèrent pas significativement.'}
            </T>
          </P>
        </>
      ),
      result: {
        value: String.raw`f = 1{,}50 < 5{,}82`,
        sentence: 'Les variances des deux classes ne diffèrent pas significativement au risque de 5 %.',
      },
    },
    {
      body: (
        <>
          <P>
            <T>
              {'Les deux variances ne différant pas, on les regroupe pour comparer les moyennes, avec la variance commune estimée et douze degrés de liberté.'}
            </T>
          </P>
          <F>{String.raw`s^2 = \frac{(7-1)\,220{,}33 + (7-1)\,330{,}48}{7 + 7 - 2} = \frac{3304{,}86}{12} = 275{,}40.`}</F>
          <F>{String.raw`t = \frac{98{,}143 - 83}{\sqrt{275{,}40\left(\dfrac{1}{7} + \dfrac{1}{7}\right)}} = \frac{15{,}143}{8{,}871} = 1{,}707.`}</F>
          <P>
            <T>
              {'Le quantile de Student à 12 degrés de liberté vaut 2,179 au risque de 5 %. La statistique reste en dessous.'}
            </T>
          </P>
          <F>{String.raw`|t| = 1{,}707 < 2{,}179.`}</F>
        </>
      ),
      result: {
        value: String.raw`t = 1{,}707 < 2{,}179`,
        sentence: 'Les moyennes des deux classes ne diffèrent pas significativement au risque de 5 %.',
      },
    },
  ],
]
