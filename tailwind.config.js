/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: '#8B0036',
        'burgundy-dark': '#6B002A',
        'burgundy-light': '#A0003F',
        gold: '#D4AF37',
        'gold-dark': '#B8860B',
        'gold-light': '#FFD700',
        cream: '#FDF8E1',
        'cream-dark': '#EDE4C8',
        'cream-light': '#FFFDF5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Tajawal"', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        arabic: ['"Tajawal"', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(212, 175, 55, 0.4), 0 0 40px rgba(212, 175, 55, 0.2)',
        'glow-burgundy': '0 0 20px rgba(139, 0, 54, 0.4), 0 0 40px rgba(139, 0, 54, 0.2)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #B8860B 100%)',
        'gradient-burgundy': 'linear-gradient(135deg, #8B0036 0%, #A0003F 50%, #6B002A 100%)',
        'gradient-cream': 'linear-gradient(135deg, #FDF8E1 0%, #F5EED6 50%, #EDE4C8 100%)',
      },
    },
  },
  plugins: [],
}
