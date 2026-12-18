/** The four places the dock can take you, in the order of its columns. */
export const SECTIONS = [
  { path: '/', label: 'Accueil' },
  { path: '/cours', label: 'Le cours' },
  { path: '/exercices', label: 'Exercices' },
  { path: '/examens', label: 'Examens' },
] as const

export function sectionIndex(pathname: string): number {
  if (pathname.startsWith('/exercices')) return 2
  if (pathname.startsWith('/examens')) return 3
  if (pathname.startsWith('/chapitre') || pathname.startsWith('/cours')) return 1
  return 0
}

/** The dock has five columns; the middle one is the sommaire orb. */
export function dockColumn(index: number): number {
  return index < 2 ? index : index + 1
}

/** The dock owns the blob; the swipe moves it while the finger travels. */
export const dock = {
  setBlobAt: (_x: number, _mode: 'instant' | 'drag' | 'settle' | 'commit', _dur?: number) => {},
  columnCentre: (_column: number) => 0,
  isSheetOpen: () => false,
  setActive: (_i: number | null) => {},
  setCommit: (_ms: number | null) => {},
}
