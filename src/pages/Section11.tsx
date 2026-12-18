import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DecisionKey, Examples, Notion } from '../components/Notion'
import { Sources } from '../components/Sources'
import { chapters } from '../data/course'
import { Formula, FormulaRow, M } from '../lib/math'
import { Exercises } from './Section11Exercises'

const sectionSources =
  chapters.find((c) => c.slug === '1')?.sections.find((s) => s.slug === '1-1')?.sources ?? []

const toc = [
  { id: 'depart', label: 'Deux questions pour commencer' },
  { id: 'principe', label: 'Le principe de multiplication' },
  { id: 'familles', label: 'Quatre façons de compter' },
  { id: 'lien', label: 'Arrangement et combinaison' },
  { id: 'exemple', label: 'Un exemple rédigé' },
  { id: 'exercices', label: 'Exercices' },
  { id: 'recapitulatif', label: 'Ce qu’il faut savoir faire' },
]

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-24 font-serif text-[1.35rem] leading-tight md:mt-16 md:text-[1.7rem]">
      {children}
    </h2>
  )
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-10 font-serif text-[1.15rem] leading-snug md:text-[1.25rem]">{children}</h3>
}

export function Section11() {
  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-16">
        <article className="min-w-0">
          <header className="max-w-prose border-b border-line pb-8 pt-12 md:pt-16">
            <p className="eyebrow m-0">
              <Link to="/chapitre/1" className="no-underline hover:text-accent">
                Chapitre 1
              </Link>{' '}
              · Notions de probabilités et variables aléatoires
            </p>
            <h1 className="mt-3 font-serif text-[1.82rem] leading-[1.14] tracking-tight md:text-[2.7rem]">
              1.1 Rappels sur le dénombrement
            </h1>
            <p className="course mt-5 text-soft">
              Avant de parler de probabilité, il faut savoir compter. Une probabilité s’écrit toujours comme un rapport
              entre le nombre de cas favorables et le nombre de cas possibles : si l’on ne sait pas compter ces cas, on
              ne peut rien calculer. Cette page part de deux questions très simples, puis construit les quatre façons
              de compter du cours, sans rien supposer connu.
            </p>
            <p className="mt-6 font-sans text-[0.7rem] uppercase tracking-[0.13em] text-faint md:text-[0.75rem]">
              Cours, p.&nbsp;4 à 6 · environ 12 minutes de lecture
            </p>
          </header>

          <div className="course max-w-prose">
            <H2 id="depart">Deux questions pour commencer</H2>
            <p>
              Le cours ouvre le chapitre par deux questions de comptage. Elles n’ont pas l’air d’avoir de rapport avec
              les probabilités, et pourtant tout le calcul des probabilités repose sur elles.
            </p>
            <div className="my-6 border-y border-line py-5">
              <p className="m-0">
                <span className="font-sans text-[0.78rem] uppercase tracking-[0.14em] text-faint">Première question</span>
                <br />
                On veut choisir deux étudiants parmi 24. Combien existe-t-il de paires différentes possibles ?
              </p>
              <p className="m-0 mt-4">
                <span className="font-sans text-[0.78rem] uppercase tracking-[0.14em] text-faint">Deuxième question</span>
                <br />
                Combien de codes à quatre chiffres peut-on former ?
              </p>
            </div>
            <p>
              Les réponses viendront à la fin de la page, quand les outils seront en place. Pour l’instant, gardez-les
              en tête : ce sont les deux situations typiques du dénombrement. Dans la première, on choisit quelques
              éléments dans un ensemble, et l’ordre du choix n’a aucune importance. Dans la seconde, on remplit des
              cases les unes après les autres, et l’ordre change le résultat : 1234 et 4321 sont deux codes différents.
            </p>

            <H2 id="principe">Le principe de multiplication</H2>
            <p>
              Une expérience se décompose souvent en étapes successives : on choisit d’abord ceci, puis cela, puis
              encore autre chose. Le principe de multiplication dit que, dans ce cas, le nombre de résultats possibles
              est le produit du nombre de choix de chaque étape.
            </p>

            <Formula tag="principe de multiplication">
              {String.raw`\prod_{k=1}^{p} n_k \;=\; n_1 \times n_2 \times \cdots \times n_p`}
            </Formula>

            <p>Ce que dit chaque symbole :</p>
            <ul className="my-4 list-none space-y-2 p-0">
              <li className="flex gap-3">
                <span className="w-14 shrink-0 pt-[0.35em] text-center">
                  <M>{String.raw`p`}</M>
                </span>
                <span>le nombre d’étapes de l’expérience.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-14 shrink-0 pt-[0.35em] text-center">
                  <M>{String.raw`n_k`}</M>
                </span>
                <span>le nombre de choix possibles à la k-ième étape.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-14 shrink-0 pt-[0.35em] text-center">
                  <M>{String.raw`\prod`}</M>
                </span>
                <span>le produit de tous ces nombres : on multiplie, on n’additionne pas.</span>
              </li>
            </ul>

            <H3>L’exemple du cours, pas à pas</H3>
            <p>
              Combien de codes à quatre chiffres deux à deux différents peut-on former ? On remplit quatre cases, A,
              B, C et D, l’une après l’autre. À chaque case, le nombre de choix diminue, parce que le chiffre déjà
              utilisé sort de l’ensemble des choix.
            </p>
            <div className="my-6 border-t border-line">
              {[
                ['Case A', '10 choix', 'les chiffres de 0 à 9'],
                ['Case B', '9 choix', 'le chiffre de A est déjà pris'],
                ['Case C', '8 choix', 'deux chiffres sont déjà pris'],
                ['Case D', '7 choix', 'trois chiffres sont déjà pris'],
              ].map(([c, n, why]) => (
                <div key={c} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 border-b border-line py-2.5 text-[0.95rem] md:grid-cols-[5rem_6rem_1fr]">
                  <span className="text-soft">{c}</span>
                  <span className="font-serif">{n}</span>
                  <span className="col-start-2 text-faint md:col-start-3">{why}</span>
                </div>
              ))}
            </div>
            <p>Par le principe de multiplication, le nombre total de codes est :</p>
            <Formula tag="total">
              {String.raw`n_1 \times n_2 \times n_3 \times n_4 = 10 \times 9 \times 8 \times 7 = 5040`}
            </Formula>
            <p>
              Retenez la mécanique : on descend de 10 à 9, puis à 8, puis à 7, parce qu’à chaque étape on a un choix de
              moins. C’est exactement ce qui se passe dans tous les tirages sans remise.
            </p>

            <H2 id="familles">Quatre façons de compter</H2>
            <p>
              Toutes les situations de dénombrement du cours se ramènent à quatre notions. Deux questions suffisent à
              savoir laquelle utiliser : est-ce que l’ordre du choix change le résultat, et est-ce qu’on peut choisir
              deux fois le même élément ?
            </p>
            <DecisionKey />
            <p className="mt-6">
              Une permutation n’est pas une cinquième notion : c’est le cas où l’on range <em>tous</em> les éléments de
              l’ensemble, c’est-à-dire un arrangement de <M>{String.raw`n`}</M> éléments parmi <M>{String.raw`n`}</M>.
            </p>

            <H3>1. Arrangement avec répétition : la p-liste</H3>
            <Notion label="Définition 1.1.1">
              <p className="m-0">
                Un arrangement avec répétition à <M>{String.raw`p`}</M> éléments (ou <M>{String.raw`p`}</M>-liste) de{' '}
                <M>{String.raw`E`}</M> est une collection ordonnée <M>{String.raw`(x_1, x_2, \ldots, x_p)`}</M>{' '}
                d’éléments de <M>{String.raw`E`}</M>, distincts ou non.
              </p>
            </Notion>
            <Notion label="Théorème 1.1.2">
              <p className="m-0">
                Le nombre de <M>{String.raw`p`}</M>-listes d’un ensemble de cardinal <M>{String.raw`n`}</M> est{' '}
                <M>{String.raw`n^p`}</M>.
              </p>
            </Notion>
            <Notion label="Pourquoi" tone="quiet">
              <p className="m-0">
                À chaque étape, rien n’est retiré : on a <M>{String.raw`n`}</M> choix, et cela{' '}
                <M>{String.raw`p`}</M> fois de suite. Le principe de multiplication donne donc{' '}
                <M>{String.raw`n \times n \times \cdots \times n = n^p`}</M>.
              </p>
            </Notion>
            <Notion label="Exemples">
              <Examples
                items={[
                  <>
                    Un code de carte bancaire est constitué de 4 chiffres de 0 à 9 : <M>{String.raw`10^4 = 10\,000`}</M>{' '}
                    codes différents.
                  </>,
                  <>
                    Une urne contient 5 boules de couleurs différentes ; on tire successivement et avec remise 3 boules :{' '}
                    <M>{String.raw`5^3 = 125`}</M> tirages possibles.
                  </>,
                ]}
              />
            </Notion>

            <H3>2. Arrangement sans répétition</H3>
            <Notion label="Définition 1.1.3">
              <p className="m-0">
                Un arrangement sans répétition à <M>{String.raw`p`}</M> éléments de <M>{String.raw`E`}</M> est une
                collection ordonnée <M>{String.raw`(x_1, x_2, \ldots, x_p)`}</M> d’éléments de{' '}
                <M>{String.raw`E`}</M> deux à deux distincts. Une permutation est un arrangement sans répétition de tous
                les éléments de <M>{String.raw`E`}</M>.
              </p>
            </Notion>
            <Notion label="Théorème 1.1.4">
              <p className="m-0">
                Si <M>{String.raw`p \le n`}</M>, le nombre d’arrangements sans répétition de <M>{String.raw`p`}</M>{' '}
                éléments de <M>{String.raw`E`}</M> est
              </p>
              <Formula>{String.raw`A_n^p := n\,(n-1)\cdots(n-p+1) = \frac{n!}{(n-p)!}`}</Formula>
              <p className="m-0">
                Le nombre de permutations de <M>{String.raw`E`}</M> est <M>{String.raw`A_n^n := n!`}</M>.
              </p>
            </Notion>
            <Notion label="Pourquoi" tone="quiet">
              <p className="m-0">
                Premier choix : <M>{String.raw`n`}</M> possibilités. Deuxième choix : <M>{String.raw`n-1`}</M>, parce
                que l’élément déjà pris n’est pas remis. Et ainsi de suite jusqu’au <M>{String.raw`p`}</M>-ième choix,
                où il reste <M>{String.raw`n-p+1`}</M> possibilités. On retrouve la descente du code à quatre chiffres.
              </p>
            </Notion>
            <Notion label="Exemples">
              <Examples
                items={[
                  <>
                    Une course oppose 20 concurrents. Les podiums possibles sont{' '}
                    <M>{String.raw`A_{20}^3 = 20 \times 19 \times 18 = 6840`}</M>.
                  </>,
                  <>
                    Une urne contient 5 boules de couleurs différentes ; on tire successivement et sans remise 3 boules :{' '}
                    <M>{String.raw`5 \times 4 \times 3 = 60`}</M> tirages possibles.
                  </>,
                  <>
                    De combien de façons 5 enfants peuvent-ils s’asseoir sur 5 chaises ?{' '}
                    <M>{String.raw`A_5^5 = 5! = 120`}</M>.
                  </>,
                ]}
              />
            </Notion>

            <H3>3. Combinaison</H3>
            <Notion label="Définition 1.1.5">
              <p className="m-0">
                Une combinaison de <M>{String.raw`p`}</M> éléments de <M>{String.raw`E`}</M> est une collection non
                ordonnée <M>{String.raw`(x_1, x_2, \ldots, x_p)`}</M> d’éléments de <M>{String.raw`E`}</M> deux à deux
                distincts.
              </p>
            </Notion>
            <Notion label="Théorème 1.1.6">
              <p className="m-0">
                Si <M>{String.raw`p \le n`}</M>, le nombre de combinaisons de <M>{String.raw`p`}</M> éléments de{' '}
                <M>{String.raw`E`}</M> est
              </p>
              <Formula>{String.raw`C_n^p := \binom{n}{p} = \frac{n!}{p!\,(n-p)!}`}</Formula>
            </Notion>
            <Notion label="Pourquoi" tone="quiet">
              <p className="m-0">
                Le mot important est <em>non ordonnée</em>. Tirer trois boules simultanément, c’est prendre un groupe de
                trois boules, sans ordre à l’intérieur : le groupe <M>{String.raw`\{R, B, V\}`}</M> est le même que{' '}
                <M>{String.raw`\{V, R, B\}`}</M>. C’est la notion qui sert dès qu’un énoncé dit « simultanément », « à
                la fois », « un groupe de », « une équipe de ».
              </p>
            </Notion>
            <Notion label="Exemples">
              <Examples
                items={[
                  <>
                    Combien y a-t-il de façons de former des trinômes de colles dans une classe de 18 élèves ?{' '}
                    <M>{String.raw`C_{18}^3 = 816`}</M> (le calcul est détaillé plus bas).
                  </>,
                  <>
                    Une urne contient 5 boules de couleurs différentes ; on tire simultanément 3 boules :{' '}
                    <M>{String.raw`C_5^3 = 10`}</M> tirages possibles.
                  </>,
                ]}
              />
            </Notion>

            <H2 id="lien">Le lien entre arrangement et combinaison</H2>
            <p>
              Les deux dernières notions comptent la même chose, à un facteur près : l’ordre. Un groupe de{' '}
              <M>{String.raw`p`}</M> éléments peut être rangé de <M>{String.raw`p!`}</M> façons différentes. Compter
              les arrangements, c’est donc compter les groupes, puis multiplier par le nombre d’ordres possibles.
            </p>
            <Formula tag="relation du cours">
              {String.raw`A_n^p = \frac{n!}{(n-p)!} = p! \cdot C_n^p`}
            </Formula>
            <p>
              Cette relation est le meilleur moyen de vérifier un calcul : si vous avez trouvé un nombre de combinaisons
              et que vous le multipliez par <M>{String.raw`p!`}</M>, vous devez retomber sur le nombre d’arrangements.
            </p>
            <p>Trois cas particuliers du cours, qui servent souvent à contrôler une réponse :</p>
            <ul className="my-4 list-none space-y-2 p-0">
              <li>
                <M>{String.raw`C_n^0 = A_n^0 = n^0 = 1`}</M> : il n’y a qu’une façon de ne rien choisir.
              </li>
              <li>
                <M>{String.raw`C_n^1 = A_n^1 = n`}</M> : choisir un élément, c’est en désigner un parmi{' '}
                <M>{String.raw`n`}</M>.
              </li>
              <li>
                <M>{String.raw`C_n^{n-1} = n`}</M> : choisir <M>{String.raw`n-1`}</M> éléments revient à choisir celui
                qu’on laisse de côté.
              </li>
            </ul>

            <H2 id="exemple">Un exemple rédigé</H2>
            <p>
              <strong>Combien y a-t-il de façons de former des trinômes de colles dans une classe de 18 élèves ?</strong>{' '}
              Voici la rédaction complète, celle qu’on attend sur une copie.
            </p>
            <p>
              <strong>1. Ce qu’on choisit.</strong> Un trinôme, c’est un groupe de 3 élèves pris parmi les 18 de la
              classe.
            </p>
            <p>
              <strong>2. L’ordre compte-t-il ?</strong> Non. Le trinôme <M>{String.raw`\{A, B, C\}`}</M> et le trinôme{' '}
              <M>{String.raw`\{C, A, B\}`}</M> sont le même trinôme : on ne distingue pas un premier, un deuxième et un
              troisième élève. C’est donc une combinaison, pas un arrangement.
            </p>
            <p>
              <strong>3. Peut-on répéter ?</strong> Non : un élève ne peut pas figurer deux fois dans le même trinôme.
            </p>
            <p>
              <strong>4. Le calcul.</strong>
            </p>
            <Formula>
              {String.raw`C_{18}^3 = \frac{18!}{3!\,15!} = \frac{18 \times 17 \times 16}{3 \times 2 \times 1} = \frac{4896}{6} = 816`}
            </Formula>
            <p>
              <strong>5. Vérification par l’autre chemin.</strong> Les arrangements de 3 élèves parmi 18 valent{' '}
              <M>{String.raw`A_{18}^3 = 18 \times 17 \times 16 = 4896`}</M>. Chaque trinôme y apparaît{' '}
              <M>{String.raw`3! = 6`}</M> fois, une fois par ordre de ses trois élèves : 4896 ÷ 6 = 816. Les deux
              calculs donnent le même résultat.
            </p>
            <p>
              <strong>Conclusion :</strong> il y a 816 trinômes différents.
            </p>

            <H2 id="exercices">Exercices</H2>
            <Exercises />

            <H2 id="recapitulatif">Ce qu’il faut savoir faire</H2>
            <p>Avant tout calcul, posez les deux questions, dans cet ordre :</p>
            <ul className="my-4 list-none space-y-2 p-0">
              <li>
                <strong>L’ordre compte-t-il ?</strong> Si oui, on compte des listes ; si non, des groupes.
              </li>
              <li>
                <strong>Peut-on répéter ?</strong> Si oui, chaque étape garde le même nombre de choix ; si non, ce
                nombre diminue à chaque étape.
              </li>
            </ul>
            <p>Et les quatre formules, à savoir retrouver plutôt qu’à réciter :</p>
            <FormulaRow
              items={[
                String.raw`n^p`,
                String.raw`A_n^p = \frac{n!}{(n-p)!}`,
                String.raw`C_n^p = \frac{n!}{p!\,(n-p)!}`,
                String.raw`n!`,
              ]}
            />

            <H3>Retour aux deux questions du début</H3>
            <p>
              <strong>Deux étudiants parmi 24.</strong> Une paire n’a pas d’ordre, et on ne prend pas deux fois le même
              étudiant : c’est une combinaison.
            </p>
            <Formula>{String.raw`C_{24}^2 = \frac{24 \times 23}{2} = 276`}</Formula>
            <p>Il existe 276 paires différentes.</p>
            <p>
              <strong>Codes à quatre chiffres.</strong> Quatre cases à remplir, dix chiffres possibles à chaque fois, et
              un chiffre peut se répéter : c’est une <M>{String.raw`p`}</M>-liste.
            </p>
            <Formula>{String.raw`10^4 = 10\,000`}</Formula>
            <p>
              Il existe 10 000 codes à quatre chiffres. Si l’énoncé ajoute que les quatre chiffres doivent être
              différents, on retombe sur le calcul du début de la page :{' '}
              <M>{String.raw`10 \times 9 \times 8 \times 7 = 5040`}</M>.
            </p>

            <Sources
              items={sectionSources}
              note="La rédaction des réponses suit celle du corrigé du TD d’échantillonnage du même enseignant, dont la méthode est reprise ici."
            />

            <div className="mt-10 border-t border-line pt-6">
              <p className="m-0 max-w-prose text-[0.85rem] leading-relaxed text-soft">
                Les exemples et les exercices sont ceux du cours ; les réponses sont rédigées ici pas à pas.
              </p>
              <p className="mt-4">
                <Link
                  to="/chapitre/1"
                  className="inline-flex items-center gap-1.5 text-[0.85rem] no-underline transition-colors hover:text-accent"
                >
                  <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
                  Retour au chapitre 1
                </Link>
              </p>
            </div>
          </div>
        </article>

        <aside className="hidden lg:block">
          <nav className="sticky top-24 mt-16 border-t border-line pt-4">
            <p className="eyebrow m-0">Sur cette page</p>
            <ul className="mt-3 list-none space-y-2 p-0">
              {toc.map((t) => (
                <li key={t.id} className="m-0">
                  <a
                    href={`#${t.id}`}
                    className="block text-[0.82rem] leading-snug text-soft no-underline transition-colors hover:text-accent"
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  )
}
