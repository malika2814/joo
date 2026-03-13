/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          bg: '#0F172A',
          overlay: 'rgba(15, 23, 42, 0.8)',
          accent: '#D4AF37',
          gold: '#FFD700',
          dark: '#050a14',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'glass-glow': 'glassGlow 4s infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glassGlow: {
          '0%': { boxShadow: '0 0 10px rgba(212, 175, 55, 0.1)' },
          '100%': { boxShadow: '0 0 25px rgba(212, 175, 55, 0.3)' },
        }
      }
    },
  },
  plugins: [],
}
