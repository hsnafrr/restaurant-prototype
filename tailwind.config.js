/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF7',
          100: '#FFF9E8',
          200: '#FFF3D1',
          300: '#FFEAB3',
          400: '#FFE094',
          500: '#FED681',
          600: '#E5C56D',
          700: '#CCB45A',
          800: '#B3A046',
          900: '#9A8C33',
        },
        olive: {
          50: '#F6F8F0',
          100: '#E8EDD8',
          200: '#D1DBB1',
          300: '#B5C489',
          400: '#98AD61',
          500: '#7B9639',
          600: '#5E7B2B',
          700: '#476020',
          800: '#304516',
          900: '#19280B',
        },
        accent: {
          50: '#FFF8ED',
          100: '#FFEED3',
          200: '#FFD9A6',
          300: '#FFC078',
          400: '#FFA64D',
          500: '#FF8C1A',
          600: '#E57800',
          700: '#CC6A00',
          800: '#B35C00',
          900: '#9A4E00',
        },
        ivory: {
          50: '#FFFEFC',
          100: '#FFFDF8',
          200: '#FFFBF0',
          300: '#FFF8E8',
          400: '#FEF3D8',
          500: '#FBEBD1',
          600: '#F5DEC0',
          700: '#EED1AE',
          800: '#E8C49C',
          900: '#E2B78A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 10px 40px -10px rgba(0, 0, 0, 0.1), 0 20px 40px -10px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
