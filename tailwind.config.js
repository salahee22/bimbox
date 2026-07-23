/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs du logo Librairie Herrouz
        brand: {
          yellow:  '#F9C000',   // jaune vif (fond du logo)
          yellow2: '#FFD740',   // jaune plus clair
          blue:    '#1A3F8F',   // bleu marine foncé (texte logo)
          blue2:   '#2255B4',   // bleu intermédiaire (cercle)
          blue3:   '#3B72D9',   // bleu plus clair
          gold:    '#D4A017',   // couronne dorée
          white:   '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['Georgia', 'serif'],
        body:    ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease-out both',
        'fade-in':    'fadeIn 0.6s ease-out both',
        'float':      'float 3s ease-in-out infinite',
        'spin-slow':  'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
};