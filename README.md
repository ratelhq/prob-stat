# Probabilités & Statistique

Site de cours pour le module de Probabilités et statistique : chaque notion expliquée depuis le début, les formules
détaillées symbole par symbole, des exemples rédigés, des exercices corrigés pas à pas, et les sujets d'examen.

## Pile

- React 18 + TypeScript, Vite 5
- Tailwind CSS 3 (thème clair par défaut, mode sombre en option)
- Framer Motion (révélations des réponses, menu mobile)
- KaTeX pour les formules, rendues dans la page (pas de boîtes autour)
- Hébergement : GitHub Pages, gratuit

## Structure

```
src/
  data/course.ts        plan des quatre chapitres, sections, séries d'exercices, sujets d'examen
  lib/math.tsx          composants M (en ligne) et Formula (bloc) autour de KaTeX
  components/
    Layout.tsx          barre haute, navigation, menu mobile, pied de page
    ThemeToggle.tsx     bascule clair / sombre (clair par défaut)
    Exercise.tsx        un exercice : énoncé, indice, réponse dépliable
    Notion.tsx          blocs définition / théorème / exemples, à la marge
  pages/
    Home.tsx            accueil : les quatre chapitres, exercices, examens
    Chapter.tsx         une page par chapitre, avec l'état de chaque section
    Section11.tsx       1.1 Rappels sur le dénombrement (section rédigée)
    Section11Exercises.tsx  les trois exercices de la section 1.1
    Exercices.tsx       les séries d'exercices
    Examens.tsx         les cinq sujets d'examen
```

## Développement

```bash
npm install
npm run dev
```

## Construction et déploiement

Le chemin de base est fixé au moment de la construction :

```bash
# aperçu, servi sous /prob-stat/preview/
npm run build

# site final, servi à la racine du dépôt (après validation)
VITE_BASE=/prob-stat/ npm run build
```

Le dossier `dist/` est publié sur la branche `gh-pages`. Pendant la phase d'aperçu, il est placé dans
`preview/`, et la racine ne contient qu'un renvoi vers l'aperçu. Le fichier `public/404.html` renvoie les liens
profonds vers l'application (`pathSegmentsToKeep` vaut 2 pour `/prob-stat/preview/`, 1 pour la racine).

## Contenu

Le texte vient du cours et des séries de TD du module. Aucune notion n'est ajoutée au programme : les sections qui ne
sont pas encore rédigées sont marquées comme telles et n'ont pas de page.
