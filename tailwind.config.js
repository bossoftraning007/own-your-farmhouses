/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060D18',
          900: '#0A1628', // Core $10K Navy
          850: '#0E1E36',
          800: '#112240',
          700: '#1A345D',
        },
        gold: {
          300: '#FDE047',
          400: '#FFD700',
          500: '#D4AF37', // $10K Metallic Gold
          600: '#B8860B',
          700: '#9A7B1C',
        },
        emerald: {
          500: '#10b981',
          600: '#059669',
          950: '#022c22',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)' },
          '50%': { boxShadow: '0 0 35px rgba(212, 175, 55, 0.85)' },
        }
      }
    },
  },
  plugins: [],
};
