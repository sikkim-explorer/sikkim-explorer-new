import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
      brandYellow: '#febe58',
    },
      fontFamily: {
        sans: ['var(--font-archivo)', 'sans-serif'],
        heading: ['var(--font-archivo)', 'sans-serif'],
        button: ['var(--font-archivo)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config