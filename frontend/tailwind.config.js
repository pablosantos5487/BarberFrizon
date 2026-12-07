/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#080808', // preto profundo
          soft: '#121212', // preto secundário
        },
        gold: {
          DEFAULT: '#C9A45C', // dourado principal
          light: '#E4C27A', // dourado claro
          deep: '#8A6A2B', // dourado para texto sobre fundo claro (contraste AA)
        },
        ivory: '#F5F4F1', // branco gelo
        steel: '#A5A5A5', // cinza sofisticado
      },
      fontFamily: {
        // Didone de alto contraste, na linha do "FRIZON" da logo
        display: ['"Bodoni Moda"', 'Didot', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        crown: '0.32em',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201,164,92,0.35), 0 20px 60px -20px rgba(201,164,92,0.35)',
        deep: '0 30px 80px -30px rgba(0,0,0,0.8)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
