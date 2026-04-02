/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6B2D3E',
          dark: '#4A1E2B',
          light: '#8B3F54',
          50: '#F9F0F2',
        },
        accent: {
          DEFAULT: '#C8A55A',
          dark: '#A88A42',
          light: '#DFC07A',
        },
        neutral: {
          dark: '#1a1a1a',
          light: '#f5f5f5',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
