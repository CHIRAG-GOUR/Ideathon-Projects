/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#245B48',
          dark: '#1B4536',
          light: '#2E735B',
          soft: '#EAF6F0',
        },
        mint: {
          DEFAULT: '#DDF5E7',
          dark: '#21845A',
          border: '#BDE7CD',
        },
        lavender: {
          DEFAULT: '#EDE5FF',
          dark: '#683CC7',
          border: '#D8C6FA',
        },
        purple: {
          DEFAULT: '#7950D9',
          dark: '#5D36B8',
          light: '#936EF2',
          soft: '#F4EFFF',
        },
        cream: {
          DEFAULT: '#FFF9EE',
          dark: '#F5ECDB',
          light: '#FFFDF9',
        },
        sky: {
          DEFAULT: '#E4F2FF',
          dark: '#1D72B8',
          border: '#C4E1FD',
        },
        peach: {
          DEFAULT: '#FFE8D8',
          dark: '#D96528',
          border: '#FDD2B5',
        },
        yellow: {
          DEFAULT: '#FFD66B',
          dark: '#D9A726',
          soft: '#FFF6D6',
        },
        text: {
          main: '#25352F',
          muted: '#718078',
          light: '#9AA6A0',
        },
        border: {
          base: '#E8EDE8',
          dark: '#D1DDD1',
        },
        status: {
          success: '#21845A',
          error: '#C64545',
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Nunito', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 4px 20px -2px rgba(36, 91, 72, 0.05)',
        'card-hover': '0 12px 28px -4px rgba(36, 91, 72, 0.10)',
        'soft': '0 10px 30px rgba(36, 91, 72, 0.06)',
        'float': '0 16px 40px rgba(36, 91, 72, 0.12)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
};