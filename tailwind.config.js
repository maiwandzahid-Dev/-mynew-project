/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  animation: {
    "spin-slow": "spin 10s linear infinite",
  },
  theme: {
    extend: {},
  },
  plugins: [],
}
