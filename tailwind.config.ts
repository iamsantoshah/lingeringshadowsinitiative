import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary watercolor paper palette
        paper: {
          ivory: '#FAF7F0',
          parchment: '#F3EBDD',
          aged: '#ECE3D2',
          sand: '#E8DEC8',
          edge: '#D9CEBA',
          deep: '#C9BCA4',
        },
        // Typography ink palette
        charcoal: {
          DEFAULT: '#343B39',
          deep: '#222826',
          soft: '#4B5451',
        },
        umber: {
          DEFAULT: '#6E6559',
          light: '#8A8072',
          dark: '#524B41',
        },
        // Richer watercolor pigments
        sage: {
          wash: '#E2ECE0',
          tint: '#EFF4ED',
          light: '#B5C8B0',
          DEFAULT: '#8FA98A',
          dark: '#516B4C',
          ink: '#3C5238',
        },
        dusty: {
          wash: '#DFEAEE',
          tint: '#ECF2F5',
          light: '#9CB4C4',
          DEFAULT: '#648196',
          dark: '#425E73',
          ink: '#31495B',
        },
        slate: {
          wash: '#E6ECEE',
          DEFAULT: '#7A8E96',
          dark: '#4D5E65',
        },
        terracotta: {
          wash: '#F4DFD7',
          tint: '#F9ECE7',
          light: '#D79882',
          DEFAULT: '#C06E52',
          dark: '#994E35',
          ink: '#7C3B26',
        },
        ochre: {
          wash: '#F5EAD0',
          tint: '#FAF3E3',
          light: '#DFBF79',
          DEFAULT: '#CCA049',
          dark: '#997227',
          ink: '#78571B',
        },
        rose: {
          wash: '#F3E0DD',
          tint: '#F9EEEC',
          light: '#D8A6A0',
          DEFAULT: '#C4847E',
          dark: '#985A54',
          ink: '#79423D',
        },
        lavender: {
          wash: '#E9E3F0',
          tint: '#F2EFF6',
          light: '#BEB2CF',
          DEFAULT: '#9686AC',
          dark: '#695980',
          ink: '#514266',
        },
        teal: {
          wash: '#D8EAE9',
          tint: '#EAF3F2',
          light: '#7EB0AF',
          DEFAULT: '#387577',
          dark: '#25585A',
          ink: '#1A4345',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
        serif: ['var(--font-alegreya)', 'Alegreya', 'Georgia', 'serif'],
        hand: ['var(--font-kalam)', 'Kalam', 'cursive'],
      },
      letterSpacing: {
        editorial: '0.14em',
        chapter: '0.2em',
      },
      boxShadow: {
        paper: '0 8px 30px -12px rgba(52, 59, 57, 0.1), 0 1px 3px rgba(52, 59, 57, 0.05)',
        'paper-hover': '0 18px 42px -14px rgba(52, 59, 57, 0.16), 0 2px 8px rgba(52, 59, 57, 0.06)',
        folio: '0 20px 50px -20px rgba(52, 59, 57, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'ink-unfold': 'inkUnfold 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        inkUnfold: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
