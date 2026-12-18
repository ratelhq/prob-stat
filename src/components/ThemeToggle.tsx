import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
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

function apply(theme: Theme) {
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(theme)
}

/* The colours of the two palettes, for the veil only: it has to be painted
   with the colour that is arriving, not the one that is leaving. */
const PAPER: Record<Theme, string> = {
  light: 'rgb(251 248 241)',
  dark: 'rgb(20 19 16)',
}

/** Light is the default; the switch is the only place the theme changes. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [veil, setVeil] = useState<{ x: number; y: number; key: number; colour: string } | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const calm = useReducedMotion()

  useEffect(() => {
    apply(theme)
  }, [theme])

  useEffect(() => {
    store(theme)
  }, [theme])

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    const box = button.current?.getBoundingClientRect()
    const root = document.documentElement

    if (!calm) {
      // Every surface crosses over together, and only during the switch.
      root.classList.add('theme-anim')
      window.setTimeout(() => root.classList.remove('theme-anim'), 460)
      setVeil({
        x: box ? box.left + box.width / 2 : window.innerWidth - 48,
        y: box ? box.top + box.height / 2 : 40,
        key: Date.now(),
        colour: PAPER[next],
      })
    }

    setTheme(next)
  }

  const dark = theme === 'dark'

  return (
    <>
      <button
        ref={button}
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label="Mode sombre"
        title={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
        onClick={toggle}
        data-state={theme}
        className={`theme-switch ${className}`}
      >
        <span className="ts-track">
          <span className="ts-stars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="ts-knob">
            <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
              <g className="ts-rays" stroke="rgb(var(--paper))" strokeWidth="1" strokeLinecap="round">
                <line x1="7" y1="0.6" x2="7" y2="2.3" />
                <line x1="11.53" y1="2.47" x2="10.32" y2="3.68" />
                <line x1="13.4" y1="7" x2="11.7" y2="7" />
                <line x1="11.53" y1="11.53" x2="10.32" y2="10.32" />
                <line x1="7" y1="13.4" x2="7" y2="11.7" />
                <line x1="2.47" y1="11.53" x2="3.68" y2="10.32" />
                <line x1="0.6" y1="7" x2="2.3" y2="7" />
                <line x1="2.47" y1="2.47" x2="3.68" y2="3.68" />
              </g>
              <circle className="ts-sun" cx="7" cy="7" r="3.05" fill="rgb(var(--paper))" />
              <circle className="ts-bite" cx="7" cy="7" r="2.9" fill="rgb(var(--accent))" />
            </svg>
          </span>
        </span>
      </button>

      <AnimatePresence>
        {veil ? (
          <motion.span
            key={veil.key}
            className="theme-veil"
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${veil.x}px ${veil.y}px, ${veil.colour} 0%, ${veil.colour} 8%, transparent 78%)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.42 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
            onAnimationComplete={() => setVeil(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}
