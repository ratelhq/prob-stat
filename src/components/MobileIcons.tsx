/* Icons drawn for this site, in the same hairline hand as the theme switch.
   Twenty-four units square, one stroke weight, round joins: nothing borrowed
   from a UI kit. */

type Props = { size?: number }

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export function IconAccueil({ size = 22 }: Props) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4.2 10.9 12 4.3l7.8 6.6v8.2a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1z" />
      <path d="M9.6 20.1v-4.6h4.8v4.6" />
    </svg>
  )
}

export function IconCours({ size = 22 }: Props) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 6.9C9.9 5.4 7.6 4.9 5 5.1v11.1c2.6-.2 4.9.3 7 1.8 2.1-1.5 4.4-2 7-1.8V5.1c-2.6-.2-4.9.3-7 1.8z" />
      <path d="M12 6.9v11.1" />
    </svg>
  )
}

export function IconSommaire({ size = 24 }: Props) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4.6 7h1.3M4.6 12h1.3M4.6 17h1.3" />
      <path d="M8.8 7h10.6M8.8 12h7.8M8.8 17h11.2" />
    </svg>
  )
}

export function IconExercices({ size = 22 }: Props) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4.9 15.7 15.3 5.3l3.4 3.4L8.3 19.1H4.9z" />
      <path d="M13.6 7 17 10.4" />
      <path d="M12.4 21.2h6.7" />
    </svg>
  )
}

export function IconExamens({ size = 22 }: Props) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6.5 3.8h7.2l3.8 3.8v12.6H6.5z" />
      <path d="M13.7 3.8v3.8h3.8" />
      <path d="M9.5 14.6l1.8 1.8 3.3-3.6" />
    </svg>
  )
}

/* The margin index: a rule down the margin with the sections marked on it.
   It says "contents" without being a hamburger. */
export function IconIndex({ size = 20 }: Props) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6.4 4.6v14.8" />
      <path d="M9.8 7.2h8.4M9.8 12h6.6M9.8 16.8h8.4" />
    </svg>
  )
}
