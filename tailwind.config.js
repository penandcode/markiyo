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
        zen: {
          bg: 'rgb(var(--zen-bg-rgb) / <alpha-value>)',
          text: 'rgb(var(--zen-text-rgb) / <alpha-value>)',
          accent: 'rgb(var(--zen-accent-rgb) / <alpha-value>)',
          border: 'rgb(var(--zen-border-rgb) / <alpha-value>)',
          muted: 'rgb(var(--zen-muted-rgb) / <alpha-value>)',
          surface: 'rgb(var(--zen-surface-rgb) / <alpha-value>)',
        }
      },
      animation: {
        'zen': 'zenFade 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        zenFade: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
