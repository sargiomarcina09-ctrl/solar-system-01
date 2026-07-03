/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#06111f',
          900: '#071a33',
          850: '#0a2142',
          800: '#0d2c55'
        },
        solar: {
          500: '#ff8a1f',
          600: '#f97316',
          700: '#c85008'
        }
      },
      boxShadow: {
        glow: '0 20px 80px rgba(255, 138, 31, 0.22)',
        glass: '0 24px 80px rgba(6, 17, 31, 0.22)'
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'solar-radial': 'radial-gradient(circle at 30% 20%, rgba(255,138,31,0.22), transparent 34%), radial-gradient(circle at 80% 0%, rgba(59,130,246,0.18), transparent 28%)'
      }
    }
  },
  plugins: []
};
