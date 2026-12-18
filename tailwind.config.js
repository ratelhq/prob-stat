/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        soft: 'rgb(var(--ink-soft) / <alpha-value>)',
        faint: 'rgb(var(--ink-faint) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        /* Two families, self-hosted, no fallback before the woff2. */
        sans: ['Inter'],
        /* One token for the titles: his Manrope, and the whole app follows,
           the sommaire and the previous/next pills included. */
        serif: ['Manrope'],
      },
      maxWidth: {
        prose: '38rem',
        page: '74rem',
      },
    },
  },
  plugins: [],
}
