import { BRAND } from './src/lib/colors.js'

export default {
  content: ['./index.html', './src/**/*.{js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: { ...BRAND, DEFAULT: BRAND[600] },
      },
    },
  },
  plugins: [],
}
