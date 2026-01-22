import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        orange: {
          primary: '#F97316',
          light: '#FDBA74',
          dark: '#EA580C',
        },
        maroon: {
          DEFAULT: '#7F1D1D',
          light: '#991B1B',
          dark: '#450A0A',
        },
        green: {
          accent: '#16A34A',
          light: '#86EFAC',
          dark: '#15803D',
        }
      },
    },
  },
  plugins: [],
}
export default config