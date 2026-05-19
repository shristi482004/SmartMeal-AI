/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        cream: '#F7F3EE',
        cream2: '#FDFAF6',
        stone: '#EDE8E0',
        orange: {
          DEFAULT: '#E8622A',
          light: '#FDF0EA',
          mid: '#F5A070',
        },
        green: {
          brand: '#3D8B5E',
          light: '#EBF5EF',
        },
        dark: '#1C1917',
        mid: '#44403C',
        muted: '#78716C',
        faint: '#A8A29E',
      },
    },
  },
  plugins: [],
}
