import type { MouseEvent } from 'react'

export type MarkId = 'A' | 'B' | 'C' | 'D'

export const MARKS: { id: MarkId; name: string }[] = [
  { id: 'A', name: 'Le rapport' },
  { id: 'B', name: 'L’urne' },
  { id: 'C', name: 'La marge' },
  { id: 'D', name: 'La table' },
]

const ACCENT = 'rgb(var(--accent))'

/** The four header marks, drawn on a 24 grid so they hold at 24 px.
    One idea each, three strokes at most, currentColor for the structure and
    the ochre accent used once. */
export function Mark({ id, size = 24 }: { id: MarkId; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const,
    focusable: 'false' as const,
  }

  if (id === 'A') {
    // A disc cut into two unequal parts: the smaller part solid.
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9.4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 12 L12 2.6 A9.4 9.4 0 0 1 21.26 13.63 Z" fill={ACCENT} />
      </svg>
    )
  }

  if (id === 'B') {
    // A vessel holding three balls: two full, one empty.
    return (
      <svg {...common}>
        <path
          d="M5.2 6.2h13.6v7.1a6.8 6.8 0 0 1-13.6 0z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10.4" r="2.05" fill={ACCENT} />
        <circle cx="9" cy="15.2" r="2.05" fill={ACCENT} />
        <circle cx="15" cy="15.2" r="2.05" stroke={ACCENT} strokeWidth="1.3" />
      </svg>
    )
  }

  if (id === 'C') {
    // A bracket open in the middle: the interval.
    return (
      <svg {...common}>
        <path d="M3.2 12h6M14.8 12h6" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M3.2 8.3v7.4M20.8 8.3v7.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9.2 9.5v5M14.8 9.5v5" stroke={ACCENT} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }

  // D: a table of three by three, one cell full.
  return (
    <svg {...common}>
      <rect x="3.1" y="3.1" width="17.8" height="17.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 3.1v17.8M15 3.1v17.8M3.1 9h17.8M3.1 15h17.8" stroke="currentColor" strokeWidth="1.1" />
      <rect x="9" y="9" width="6" height="6" fill={ACCENT} />
    </svg>
  )
}

/** Preview only: the four marks stay side by side until he points at one. */
export function MarkPicker({ value, onChange }: { value: MarkId; onChange: (id: MarkId) => void }) {
  const pick = (id: MarkId) => (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    onChange(id)
  }

  return (
    <div className="mark-picker">
      <div className="mark-picker-inner">
        <span className="mark-picker-label">Marque</span>
        {MARKS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={pick(m.id)}
            data-on={value === m.id}
            className="mark-opt"
            aria-pressed={value === m.id}
            aria-label={`Marque ${m.id} : ${m.name}`}
            title={m.name}
          >
            <Mark id={m.id} size={20} />
            <span className="mark-opt-letter">{m.id}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
