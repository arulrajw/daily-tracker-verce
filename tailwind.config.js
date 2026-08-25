/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        theme: {
          primary: 'var(--theme-primary)',
          primaryLight: 'var(--theme-primary-light)',
          surface: 'var(--theme-surface)',
          surfaceLight: 'var(--theme-surface-light)',
          card: 'var(--theme-surface)',
          cardHover: 'var(--theme-surface-light)',
          cardElevated: 'var(--theme-surface-light)',
          cardHeader: 'var(--theme-surface)',
          border: 'var(--theme-border)',
          borderLight: 'var(--theme-border)',
          text: 'var(--theme-text-primary)',
          heading: 'var(--theme-heading)',
          accent: 'var(--theme-accent)',
          textSecondary: 'var(--theme-text-secondary)',
          textMuted: 'var(--theme-text-muted)',
          highlight: 'var(--theme-highlight)',
          chart: 'var(--theme-chart)',
          week1: 'var(--theme-week1)',
          week2: 'var(--theme-week2)',
          week3: 'var(--theme-week3)',
          week4: 'var(--theme-week4)',
          week5: 'var(--theme-week5)',
          progress: 'var(--theme-progress)',
          calendar: 'var(--theme-calendar)',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glowPink: '0 0 15px rgba(244, 63, 94, 0.25)',
        glowCyan: '0 0 15px rgba(0, 229, 255, 0.25)',
        glowPurple: '0 0 15px rgba(168, 85, 247, 0.25)',
        glowTeal: '0 0 15px rgba(16, 185, 129, 0.25)',
        glowOrange: '0 0 15px rgba(249, 115, 22, 0.25)',
        glowTheme: '0 0 15px rgb(var(--theme-primary-rgb) / 0.25)',
        cardGlow: '0 8px 30px var(--theme-glow)',
      }
    },
  },
  plugins: [],
}
