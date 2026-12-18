import { useState } from 'react'
import { createPortal } from 'react-dom'

const CHECK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
const CAL = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
    <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
  </svg>
)
const RETRY = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.5 12a7.5 7.5 0 0113-5l2 2" />
    <path d="M19.5 4.5V9H15" />
    <path d="M19.5 12a7.5 7.5 0 01-13 5l-2-2" />
    <path d="M4.5 19.5V15H9" />
  </svg>
)
const GLASS = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 3.5h8M8 20.5h8M8.5 3.5c0 4.5 3.5 5.5 3.5 8.5s-3.5 4-3.5 8.5M15.5 3.5c0 4.5-3.5 5.5-3.5 8.5s3.5 4 3.5 8.5" />
  </svg>
)
const DOC = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3.5h7.6L19 7.9V19.5a1 1 0 01-1 1H7a1 1 0 01-1-1v-15a1 1 0 011-1z" />
    <path d="M14.6 3.5v4.4H19" />
  </svg>
)

type Paper = { year: string; session: 'Normale' | 'Rattrapage'; ok: boolean; detail: string }

/** The exam page, ported from his vExam: the head, the Sujet/Corrigé switch
    with the sliding thumb, the sheet that flips, and Ouvrir le sujet. */
export function ExamSheet({ paper, onClose }: { paper: Paper; onClose: () => void }) {
  const [corrige, setCorrige] = useState(false)
  const [flipped, setFlipped] = useState(false)

  const lines = (front: boolean) => (
    <>
      {front ? null : (
        <div className="stamp">
          {CHECK}
          <span>Corrigé</span>
        </div>
      )}
      <i className="sk h" style={{ '--w': '52%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '100%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '92%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '96%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '60%' } as React.CSSProperties} />
      <i className="sk sp" style={{ '--w': '0%' } as React.CSSProperties} />
      <i className="sk h" style={{ '--w': '44%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '100%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '88%' } as React.CSSProperties} />
      <i className="sk f" style={{ '--w': '100%' } as React.CSSProperties} />
      <i className="sk" style={{ '--w': '94%' } as React.CSSProperties} />
    </>
  )

  return createPortal(
    <div className="xover" role="dialog" aria-modal="true" aria-label={`Examen ${paper.year}`}>
      <div className="xbar">
        <button type="button" className="xback" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          Examens
        </button>
      </div>

      <div className="xscroll">
        <div className="xd">
          <div className="xh">
            <span className="xi">{paper.session === 'Normale' ? CAL : RETRY}</span>
            <div>
              <small>Examen · {paper.year}</small>
              <h2>Session {paper.session === 'Normale' ? 'normale' : 'de rattrapage'}</h2>
            </div>
          </div>

          <span className={paper.ok ? 'xp' : 'xp no'}>
            {paper.ok ? CHECK : GLASS}
            {paper.ok ? 'Corrigé disponible' : 'Corrigé en préparation'}
          </span>

          <div className={corrige ? 'tg2 v' : 'tg2'} role="tablist">
            <i className="th" />
            <button
              type="button"
              role="tab"
              aria-selected={!corrige}
              onClick={() => {
                setCorrige(false)
                setFlipped(false)
              }}
            >
              {DOC}
              <span>Sujet</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={corrige}
              onClick={() => {
                setCorrige(true)
                setFlipped(true)
              }}
            >
              {CHECK}
              <span>Corrigé</span>
            </button>
          </div>

          <div className="flip" onClick={() => setFlipped((v) => !v)}>
            <div className={flipped ? 'fi back' : 'fi'}>
              <div className="paper fc">{lines(true)}</div>
              <div className="paper fc rv">{lines(false)}</div>
            </div>
          </div>

          <button type="button" className="opn" aria-disabled="true">
            {DOC}
            <span>Ouvrir le sujet</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
