import { useState } from 'react'
import { copyText } from '../lib/actions'
import { videos, exerciseVideos, type Video } from '../data/videos'

/** His YouTube bar, from composants-3d: the red mark, the VIDEÓ line, the
    title, the arrow, and the copy button that only ticks once the URL is
    really on the clipboard. A section with no video renders nothing. */
export function VideoSource({ num }: { num: string }) {
  return <VideoBar video={videos[num]} />
}

/** The same bar for an exercise row: the exercise's own video, or nothing. */
export function ExerciseVideo({ n }: { n: number }) {
  return <VideoBar video={exerciseVideos[n]} />
}

function VideoBar({ video }: { video?: Video }) {
  const v = video
  const [copied, setCopied] = useState(false)
  if (!v) return null
  const url = `https://www.youtube.com/watch?v=${v.id}`

  const copy = async () => {
    const ok = await copyText(url)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="src3d">
      <div className="ytrow">
        <a className="b3d ytlink" href={url} target="_blank" rel="noopener noreferrer">
          <svg className="ytic" viewBox="0 0 34 24" aria-hidden="true">
            <rect width="34" height="24" rx="7" fill="#ff0033" />
            <path d="M13 7l9 5-9 5z" fill="#fff" />
          </svg>
          <span className="txt">
            <small>VIDÉO · {v.channel.toUpperCase()}</small>
            <b>{v.title}</b>
          </span>
          <span className="go">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <button className={`b3d cp${copied ? ' copied' : ''}`} aria-label="Copier le lien de la vidéo" onClick={copy}>
          <svg className="cpy" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="2.5" />
            <path d="M5 15V6a2 2 0 012-2h9" />
          </svg>
          <svg className="ok" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13l4.5 4.5L19 8" />
          </svg>
        </button>
      </div>
    </div>
  )
}
