const withOpacity = (cssVar) =>
  `color-mix(in srgb, var(${cssVar}) calc(<alpha-value> * 100%), transparent)`;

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
        white: withOpacity('--color-white'),
        slate: {
          50: withOpacity('--color-slate-50'),
          100: withOpacity('--color-slate-100'),
          200: withOpacity('--color-slate-200'),
          300: withOpacity('--color-slate-300'),
          400: withOpacity('--color-slate-400'),
          500: withOpacity('--color-slate-500'),
          600: withOpacity('--color-slate-600'),
          700: withOpacity('--color-slate-700'),
          800: withOpacity('--color-slate-800'),
          900: withOpacity('--color-slate-900'),
          950: withOpacity('--color-slate-950'),
        },
        brand: {
          bg: {
            dark: withOpacity('--color-bg-dark'),
            panel: withOpacity('--color-bg-panel'),
            panelLight: withOpacity('--color-bg-panelLight'),
          },
          border: {
            dark: withOpacity('--color-border-dark'),
            light: withOpacity('--color-border-light'),
          },
          accent: {
            primary: withOpacity('--color-accent-primary'),
            secondary: withOpacity('--color-accent-secondary'),
            purple: withOpacity('--color-accent-purple'),
            orange: withOpacity('--color-accent-orange'),
            onAccent: withOpacity('--color-on-accent'),
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'Source Code Pro', 'monospace'],
        display: ['"Space Grotesk"', 'Outfit', 'sans-serif'],
      },
      animation: {
        'cursor-blink': 'blink 1s step-end infinite',
        'subtle-pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blink: {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
      },
      boxShadow: {
        'glow-primary': '0 1px 10px rgba(16, 185, 129, 0.14)',
        'glow-secondary': '0 1px 10px rgba(6, 182, 212, 0.14)',
        'panel': '0 1px 2px rgba(15, 23, 42, 0.05), 0 8px 24px rgba(15, 23, 42, 0.06)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
