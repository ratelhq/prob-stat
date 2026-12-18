import { Formula, M } from '../lib/math'
import { Page, H2, Def, Table } from '../components/SectionPage'

/* 4.6 et 4.7 : les exercices du chapitre 4 et les exercices de révision du
   cours, transcrits de Cours ProbStat.pdf p. 66 à 71. Les énoncés sont ceux du
   cours, avec ses données. */

export function Section46() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.6"
      title="Exercices du chapitre 4"
      lead="Les huit exercices du cours sur les tests : conformité d’une moyenne, d’une proportion et d’une variance, indépendance du khi-deux, normalité de Shapiro et Wilk, comparaison de deux proportions, de deux variances et de deux moyennes."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 66 à 68',
          covers: 'Les huit énoncés du chapitre, repris ici avec leurs données et leurs questions.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 205 à 233',
          covers: 'Les mêmes exercices en diapositives.',
        },
      ]}
    >
      <H2>Exercice 1 : le taux de cholestérol</H2>

      <p>
        On admet que le taux de cholestérol chez une femme suit une loi normale. Sur un échantillon de dix femmes, on a
        obtenu les sommes suivantes.
      </p>

      <Formula>{String.raw`\sum_{i=1}^{10} x_i = 21{,}3, \qquad \sum_{i=1}^{10} x_i^2 = 47{,}49.`}</Formula>

      <p>
        Déterminer une estimation ponctuelle de la moyenne et de la variance du taux. Déterminer un intervalle de
        confiance pour la moyenne au seuil de cinq pour cent. Tester au seuil de cinq pour cent l’hypothèse que la
        moyenne de la population vaut deux.
      </p>

      <H2>Exercice 2 : la machine à embouteiller</H2>

      <p>
        Dans une usine agroalimentaire, une machine à embouteiller est alimentée par un réservoir d’eau et une file de
        bouteilles vides. On suppose que le volume d’eau d’une bouteille prise au hasard suit une loi d’espérance et
        d’écart type inconnus. Sur un échantillon de cent bouteilles, on a obtenu un volume moyen de un virgule quatre
        cent quatre-vingt-quinze litre et un écart type corrigé de zéro virgule zéro un.
      </p>

      <p>
        Déterminer un intervalle de confiance pour la moyenne au seuil de un pour cent. Tester au seuil de un pour cent
        si la moyenne vaut un virgule cinq litre.
      </p>

      <H2>Exercice 3 : l’efficacité d’un traitement</H2>

      <p>
        On sait qu’une maladie atteint dix pour cent des individus d’une population donnée. Un chercheur expérimente un
        traitement sur un échantillon de <M>{String.raw`n`}</M> individus et recense cinq pour cent de malades.
      </p>

      <p>
        Déterminer la valeur maximale de <M>{String.raw`n`}</M> qui permette au chercheur de conclure à l’efficacité du
        traitement au risque de cinq pour cent. Déterminer un intervalle de confiance pour la proportion au seuil de
        cinq pour cent.
      </p>

      <H2>Exercice 4 : la pipette</H2>

      <p>
        Le volume d’une pipette suit une loi normale. Le fabricant annonce un écart type de zéro virgule deux microlitre.
        Pour le vérifier, on pipette vingt fois un liquide et on observe une moyenne de dix microlitres pour un écart
        type de zéro virgule quatre microlitre.
      </p>

      <p>
        Déterminer un intervalle de confiance pour la variance au seuil de cinq pour cent, puis tester au même seuil si
        l’écart type vaut zéro virgule deux.
      </p>

      <H2>Exercice 5 : fumeurs et cancer de la gorge</H2>

      <p>
        Une étude porte sur mille personnes, et les résultats se présentent dans le tableau de contingence suivant.
      </p>

      <Table
        head={['', 'Atteint du cancer', 'Non atteint', 'Total']}
        rows={[
          ['Fumeur', '344', '258', '602'],
          ['Non-fumeur', '160', '238', '398'],
          ['Total', '504', '496', '1000'],
        ]}
      />

      <p>
        Doit-on rejeter au risque de cinq pour cent l’hypothèse d’indépendance entre être fumeur et être atteint du
        cancer de la gorge ? Vérifier la validité du test.
      </p>

      <H2>Exercice 6 : dix dosages</H2>

      <p>On a réalisé dix dosages et obtenu les résultats suivants.</p>

      <Formula>{String.raw`60 \quad 80 \quad 55 \quad 45 \quad 60 \quad 65 \quad 65 \quad 60 \quad 70 \quad 40`}</Formula>

      <p>Utiliser le test de Shapiro et Wilk pour tester la normalité de ces données.</p>

      <H2>Exercice 7 : deux hôpitaux</H2>

      <p>
        On compare les effets d’un même traitement dans deux hôpitaux. Dans le premier, soixante-dix des cent malades
        traités montrent des signes de guérison. Dans le second, c’est le cas pour cent des cent cinquante malades
        traités.
      </p>

      <p>Quelle conclusion peut-on en tirer au risque de cinq pour cent, en comparant les proportions ?</p>

      <H2>Exercice 8 : la pression artérielle</H2>

      <p>
        Sur deux groupes de dix malades, on expérimente un traitement destiné à diminuer la pression artérielle. On
        suppose les populations gaussiennes.
      </p>

      <Table
        head={['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
        rows={[
          ['Groupe 1', '15', '18', '17', '20', '21', '18', '17', '15', '19', '16'],
          ['Groupe 2', '12', '16', '17', '18', '17', '15', '18', '14', '16', '18'],
        ]}
      />

      <p>
        Le traitement a-t-il une action significative au risque de cinq pour cent ? Comparer d’abord les variances, puis
        les moyennes.
      </p>
    </Page>
  )
}

export function Section47() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.7"
      title="Exercices de révision"
      lead="Les huit exercices de révision du cours, qui reprennent tout le programme : construction de classes, régression, lois discrètes et continues, comparaisons de proportions et de moyennes, normalité et indépendance."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 69 à 71',
          covers: 'Les huit énoncés de révision, repris ici avec leurs données et leurs questions.',
        },
      ]}
    >
      <H2>Exercice 1 : les salaires annuels</H2>

      <p>
        On a relevé les salaires annuels, en dirhams, de trente personnes.
      </p>

      <Formula>{String.raw`1860\ 2010\ 2110\ 2380\ 2600\ 2770\ 2770\ 2810\ 2920\ 2950`}</Formula>
      <Formula>{String.raw`3180\ 3250\ 3250\ 3280\ 3360\ 4310\ 4320\ 4960\ 5430\ 5670`}</Formula>
      <Formula>{String.raw`5710\ 5850\ 6230\ 6250\ 6960\ 7470\ 7880\ 8710\ 9440\ 9590`}</Formula>

      <p>
        De quel type est la variable salaire, et quelle est sa médiane ? Construire le tableau statistique avec des
        classes de même amplitude selon la règle de Sturge, puis l’histogramme des fréquences. Déterminer la classe
        modale et les centres des classes, et en déduire la moyenne, la variance et l’écart type.
      </p>

      <H2>Exercice 2 : la régression linéaire</H2>

      <Table
        head={['', '1', '2', '3', '4', '5']}
        rows={[
          ['xi', '2', '3', '5', '1', '4'],
          ['yi', '4', '9', '11', '3', '8'],
        ]}
      />

      <p>
        De quel type sont les deux variables ? Déterminer les médianes, les moyennes et les variances de{' '}
        <M>{String.raw`X`}</M> et <M>{String.raw`Y`}</M>, puis la covariance et le coefficient de corrélation, avec une
        interprétation. Déterminer la droite de régression de <M>{String.raw`Y`}</M> en <M>{String.raw`X`}</M>, tracer le
        nuage et la droite, vérifier que la droite passe par le point des deux moyennes, établir la valeur prévue pour{' '}
        <M>{String.raw`x^* = 3{,}5`}</M>, puis donner la variance résiduelle et le coefficient de détermination.
      </p>

      <H2>Exercice 3 : deux trièdres</H2>

      <p>
        On lance deux trièdres équilibrés numérotés de un à quatre. On note <M>{String.raw`X`}</M> la variable qui donne
        le plus grand des deux numéros obtenus.
      </p>

      <p>
        Donner la loi de <M>{String.raw`X`}</M>, puis en déduire la probabilité que <M>{String.raw`X`}</M> soit au plus
        égale à deux, son espérance, sa variance et son écart type.
      </p>

      <H2>Exercice 4 : la loi de Pareto</H2>

      <p>
        Soit <M>{String.raw`X`}</M> une variable aléatoire continue qui suit la loi de Pareto de densité{' '}
        <M>{String.raw`f(x) = 1/x^2`}</M> pour <M>{String.raw`x > 1`}</M>. Vérifier que l’intégrale de la densité sur la
        droite réelle vaut un, puis calculer l’espérance.
      </p>

      <H2>Exercice 5 : deux schémas thérapeutiques</H2>

      <p>
        Pour traiter un certain type de tumeur, on a utilisé deux schémas. Sur quarante malades traités avec le schéma
        A, on a observé six décès ; sur soixante malades traités avec le schéma B, quinze décès.
      </p>

      <p>
        Donner une estimation ponctuelle des proportions dans les deux populations. Pour la première, donner un
        intervalle de confiance au risque de un pour cent. Tester au risque de un pour cent, pour la seconde, si la
        proportion vaut vingt pour cent. Comparer au risque de cinq pour cent les deux proportions.
      </p>

      <H2>Exercice 6 : comparaisons de moyennes</H2>

      <Table
        head={['', '1', '2', '3', '4', '5', '6', '7', '8', '9']}
        rows={[
          ['Groupe 1', '15', '18', '17', '20', '21', '18', '17', '15', '19'],
          ['Groupe 2', '12', '16', '17', '18', '17', '15', '18', '14', '16'],
        ]}
      />

      <p>
        Sur deux groupes de neuf malades, donner une estimation ponctuelle des moyennes et des variances. Pour le
        premier groupe, donner un intervalle de confiance de la moyenne et un de la variance au risque de cinq pour
        cent. Pour le second, tester au même risque si la moyenne vaut seize, puis si la variance vaut quatre. Comparer
        enfin les variances des deux populations, puis leurs moyennes.
      </p>

      <H2>Exercice 7 : la caféine et l’apprentissage</H2>

      <Table
        head={['', '1', '2', '3']}
        rows={[
          ['Groupe 1', '50', '42', '53'],
          ['Groupe 2', '48', '47', '65'],
          ['Groupe 3', '57', '59', '48'],
        ]}
      />

      <p>Utiliser le test de Shapiro et Wilk pour tester la normalité des neuf données.</p>

      <H2>Exercice 8 : le cancer de la gorge</H2>

      <p>
        C’est le même tableau de contingence que l’exercice 5 du chapitre : mille personnes, trois cent quarante-quatre
        fumeurs atteints, deux cent cinquante-huit fumeurs non atteints, cent soixante non-fumeurs atteints et deux cent
        trente-huit non-fumeurs non atteints.
      </p>

      <Def>
        <p className="m-0">
          Doit-on rejeter au risque de cinq pour cent l’hypothèse d’indépendance entre être fumeur et être atteint du
          cancer de la gorge ? Vérifier la validité du test.
        </p>
      </Def>
    </Page>
  )
}
