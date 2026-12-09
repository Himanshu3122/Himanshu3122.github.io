/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      /*
        Colour tokens are CSS variables (space-separated RGB channels) set in
        styles/globals.css; `<alpha-value>` keeps opacity modifiers working.
          noir: paper and rules · parchment: text · gold: link accent
      */
      colors: {
        noir: {
          900: 'rgb(var(--noir-900) / <alpha-value>)',
          800: 'rgb(var(--noir-800) / <alpha-value>)',
          700: 'rgb(var(--noir-700) / <alpha-value>)',
          600: 'rgb(var(--noir-600) / <alpha-value>)',
          500: 'rgb(var(--noir-500) / <alpha-value>)',
        },
        gold: {
          100: 'rgb(var(--gold-100) / <alpha-value>)',
          200: 'rgb(var(--gold-200) / <alpha-value>)',
          300: 'rgb(var(--gold-300) / <alpha-value>)',
          400: 'rgb(var(--gold-400) / <alpha-value>)',
          500: 'rgb(var(--gold-500) / <alpha-value>)',
          600: 'rgb(var(--gold-600) / <alpha-value>)',
        },
        parchment: {
          100: 'rgb(var(--parchment-100) / <alpha-value>)',
          200: 'rgb(var(--parchment-200) / <alpha-value>)',
          300: 'rgb(var(--parchment-300) / <alpha-value>)',
          400: 'rgb(var(--parchment-400) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
