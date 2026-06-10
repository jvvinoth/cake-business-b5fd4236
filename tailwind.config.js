/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B4513',
        secondary: '#D4A574',
        accent: '#C9882E',
        cream: '#FFF8F0',
        surface: '#F5EDE3',
        text: '#2D1B0E',
        muted: '#6B5444',
        border: '#E8DCC8',
        success: '#4A7C59',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Source Sans Pro', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      lineHeight: {
        relaxed: '1.7',
      },
      boxShadow: {
        'card': '0 12px 40px rgba(139, 69, 19, 0.15)',
        'soft': '0 1px 20px rgba(139, 69, 19, 0.08)',
      },
    },
  },
  plugins: [],
}
