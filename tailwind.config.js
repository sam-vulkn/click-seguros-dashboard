/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'click-blue': '#041224',
        'click-orange': '#E62800',
        'click-gray-light': '#E5E7E9',
        'click-gray': '#CCD1D3',
      },
    },
  },
  plugins: [],
}
