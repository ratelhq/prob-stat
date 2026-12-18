import { useEffect, useRef, useState } from 'react'

type Theme = 'light' | 'dark'

function readTheme(): Theme {
  try {
    const param = new URLSearchParams(window.location.search).get('theme')
    if (param === 'dark' || param === 'light') return param
    return localStorage.getItem('ps-theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function store(theme: Theme) {
  try {
    localStorage.setItem('ps-theme', theme)
  } catch {
    /* private mode: the choice just does not persist */
  }
}

/** His switch, third file: a flat pill, clouds in the light, stars in the dark,
    the sun and the moon swapping in the knob while it travels, and the new
    theme spreading from the switch as a drop of colour. */
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    store(theme)
  }, [theme])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const box = button.current?.getBoundingClientRect()
    const x = box ? box.left + box.width / 2 : window.innerWidth - 44
    const y = box ? box.top + box.height / 2 : 34
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }

    if (!doc.startViewTransition || calm) {
      root.dataset.theme = next
      setTheme(next)
      return
    }

    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const run = doc.startViewTransition(() => {
      root.dataset.theme = next
    })
    run.ready
      .then(() =>
        root.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {})
    setTheme(next)
  }

  return (
    <button
      ref={button}
      type="button"
      className="sw"
      onClick={toggle}
      aria-label="Changer de thème"
      aria-pressed={theme === 'dark'}
    >
      <span className="kn">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <mask id="theme-bite">
              <rect width="24" height="24" fill="#fff" />
              <circle className="cut" cx="24" cy="4" r="6.5" fill="#000" />
            </mask>
          </defs>
          <circle cx="12" cy="12" r="5.5" fill="currentColor" mask="url(#theme-bite)" />
          <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </g>
          <g className="stars" fill="currentColor">
            <circle cx="18.5" cy="5.5" r="1" />
            <circle cx="21" cy="10.5" r=".8" />
            <circle cx="15.5" cy="3.5" r=".7" />
          </g>
        </svg>
      </span>
      <i className="sd" aria-hidden="true" />
      <i className="sd" aria-hidden="true" />
      <i className="sd" aria-hidden="true" />
      <b className="cl c1" aria-hidden="true" />
      <b className="cl c2" aria-hidden="true" />
    </button>
  )
}
