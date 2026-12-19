import { useRef, useState } from 'react'
import { downloadFile } from '../lib/actions'

/** His PDF bar, from composants-3d: the page icon, the file and its size, the
    row of page refs, a fill while it downloads, a tick when it is done. The
    download is the real file, streamed with progress. */
/* The file is on the site now, so the download button is live. */
const PUBLISHED = true

export function PdfSource({ name, pages }: { name: string; pages: string }) {
  const [sel, setSel] = useState(0)
  const [state, setState] = useState<'idle' | 'load' | 'done'>('idle')
  const [ratio, setRatio] = useState(0)
  const fill = useRef<HTMLDivElement>(null)
  const size = name.toLowerCase().startsWith('cours') ? '3,7 Mo' : '6,9 Mo'

  const refs = expand(pages)
  const url = `${import.meta.env.BASE_URL}docs/${encodeURIComponent(name)}`

  const run = async () => {
    if (state === 'done') {
      setState('idle')
      setRatio(0)
      if (fill.current) fill.current.style.width = '0'
      return
    }
    if (state === 'load') return
    setState('load')
    await downloadFile(url, name, (r) => {
      setRatio(r)
      if (fill.current) fill.current.style.width = `${Math.round(r * 100)}%`
    })
    setState('done')
  }

  return (
    <div className="src3d">
      <div className="doc">
        <div className={`b3d pdfbar${state === 'load' ? ' load' : ''}`}>
          <div className="fill" ref={fill} />
          <div className="pdfic">
            <svg viewBox="0 0 38 44" aria-hidden="true">
              <path className="sh" d="M10 6h15l9 9v25a2 2 0 01-2 2H10a2 2 0 01-2-2V8a2 2 0 012-2z" />
              <path className="sheet" d="M6 2h15l9 9v25a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" />
              <path className="sheet" d="M21 2v9h9" />
              <path className="ln" d="M10 17h8M10 22h13" />
              <rect className="tab" x="0" y="27" width="23" height="12" rx="3.5" />
              <text x="11.5" y="35.7" textAnchor="middle">
                PDF
              </text>
            </svg>
          </div>
          <div className="pdfmain">
            <div className="pdfname">
              <b>{name}</b>
              <small>{state === 'load' ? `${Math.round(ratio * 100)} %` : state === 'done' ? '✓ Téléchargé' : size}</small>
            </div>
            <div className="refs">
              {refs.map((r, k) => (
                <button key={r} className={`ref${k === sel ? ' s' : ''}`} onClick={() => setSel(k)}>
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
        {PUBLISHED && (
        <button
          className={`b3d dl${state === 'load' ? ' load' : ''}${state === 'done' ? ' done' : ''}`}
          aria-label="Télécharger le PDF"
          onClick={run}
        >
          <div className="ic">
            <svg viewBox="0 0 24 24">
              <path className="ar" d="M12 3v11M7 10l5 5 5-5" />
              <path className="tr" d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
              <path className="ck" d="M5 13l4.5 4.5L19 8" />
            </svg>
          </div>
        </button>
        )}
      </div>
    </div>
  )
}

/** "p. 4 à 6" → p. 4, p. 5, p. 6. Anything that is not a plain range stays as
    the single reference it is. */
function expand(pages: string): string[] {
  const m = /p\.\s*(\d+)\s*(?:à|-|–)\s*(\d+)/i.exec(pages)
  if (!m) return [pages]
  const a = Number(m[1])
  const b = Number(m[2])
  if (!(b >= a) || b - a > 60) return [pages]
  const out: string[] = []
  for (let p = a; p <= b; p++) out.push(`p. ${p}`)
  return out
}
