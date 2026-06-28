/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A7C6F',
        secondary: '#2C5F5D',
        accent: '#FF6B4A',
        background: '#FAFAF7',
        surface: '#F0EDE8',
        text: '#1A1A1A',
        'text-muted': '#6B6B6B',
        border: '#E0DDD8',
        success: '#0A7C6F',
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(10, 124, 111, 0.08)',
        'lift': '0 8px 30px rgba(10, 124, 111, 0.15)',
      },
    },
  },
  plugins: [],
}
