/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        overlock: ['"Overlock SC"', 'sans-serif'],
      },
      fontSize: {
        'xxs': '0.625rem',
        '8xl': '1.5rem',
      },
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        // New dark theme colors matching the design
        dark: {
          primary: '#1a1a1a',    // Main dark background
          secondary: '#2d2d2d',  // Secondary dark background
          tertiary: '#3d3d3d',   // Lighter dark sections
          card: '#252525',       // Card backgrounds
        },
        orange: {
          primary: '#ff6b35',    // Main orange accent
          secondary: '#ffa726',  // Secondary orange
          light: '#ffcc80',      // Light orange
          dark: '#e65100',       // Dark orange
        },
        cream: {
          primary: '#f5f5dc',    // Cream background
          secondary: '#faf8f3',  // Light cream
        },
        green: {
          primary: '#4a5d23',    // Dark green accent
          secondary: '#6b7c32',  // Medium green
        },
        vibrant: {
          purple: '#8B5CF6', // Bright purple
          pink: '#EC4899',   // Vibrant pink
          cyan: '#06B6D4',   // Bright cyan
          yellow: '#FBBF24', // Warm yellow
          orange: '#F97316', // Bright orange
          green: '#10B981',  // Emerald green
          indigo: '#6366F1', // Bright indigo
        },
        gradient: {
          start: '#8B5CF6',  // Purple
          middle: '#EC4899', // Pink
          end: '#F97316',    // Orange
        }
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 3s',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-20px)',
          }
        },
        slideUp: {
          '0%': {
            transform: 'translateY(100%)',
            opacity: '0',
          },
          '100%': {
            transform: 'translateY(0)',
            opacity: '1',
          },
        },
        slideDown: {
          '0%': {
            transform: 'translateY(-100%)',
            opacity: '0',
          },
          '100%': {
            transform: 'translateY(0)',
            opacity: '1',
          },
        },
        fadeIn: {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },
      },
    },
  },
  plugins: [],
}
