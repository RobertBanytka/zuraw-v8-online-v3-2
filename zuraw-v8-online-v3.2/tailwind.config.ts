import type { Config } from 'tailwindcss'
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { brand: { gold: "#c5a661", dark: "#0d0f12" } }, borderRadius: { '2xl': '1rem' } } },
  plugins: [],
} satisfies Config
