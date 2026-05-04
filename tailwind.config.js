/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f3f0',
          100: '#e8e3dc',
          200: '#c4bcb1',
          300: '#8a8174',
          400: '#5a5247',
          500: '#3a342c',
          600: '#252019',
          700: '#1a1611',
          800: '#13100c',
          900: '#0a0806',
          950: '#050403'
        },
        amber: {
          glow: '#d4a574',
          sunset: '#c8804a',
          fade: '#8b6342'
        },
        crimson: {
          deep: '#5c1a1a',
          dust: '#8b3a3a'
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-in-out',
        'glitch': 'glitch 2s infinite',
        'flicker': 'flicker 3s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' }
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' }
        }
      }
    }
  },
  plugins: []
}