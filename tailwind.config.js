/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'vazir': ['Vazirmatn', 'sans-serif'],
      },
      colors: {
        'primary': {
          '50': '#eff9ff',
          '100': '#dff2ff',
          '200': '#bceaff',
          '300': '#8ad9ff',
          '400': '#54bfff',
          '500': '#2ba3ff',
          '600': '#0077b6',
          '700': '#0062a3',
          '800': '#005486',
          '900': '#00476e',
          '950': '#002a44',
        },
      }
    },
  },
  plugins: [],
}
