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
        // Textured White Paper Foundation (Phase 3)
        paper: {
          white: '#FFFFFF',
          ivory: '#FCFBF8',
          cool: '#F8F7FA',
          lilac: '#F5F1FA',
          parchment: '#FAF9F6',
          aged: '#F8F7FA',
          sand: '#F5F1FA',
          edge: '#E6E1EE',
          deep: '#D4CCE0',
        },
        // Typography Ink Palette (Deep Plum & Muted Charcoal-Plum)
        charcoal: {
          DEFAULT: '#3B3448',
          deep: '#2A2436',
          soft: '#544D63',
        },
        umber: {
          DEFAULT: '#6E667A',
          light: '#8A8296',
          dark: '#4D4559',
        },
        // Primary & Supporting Watercolor Pigments
        lavender: {
          wash: '#F5F1FA',
          tint: '#FAF7FD',
          light: '#EAE2F2',
          DEFAULT: '#D8C9E8',
          periwinkle: '#B3A5D2',
          violet: '#8580A8',
          dark: '#635A82',
          ink: '#483F66',
        },
        blush: {
          wash: '#FBF1F4',
          tint: '#FDF7F9',
          DEFAULT: '#E8B8C6',
          rose: '#CB9DAE',
          dark: '#9E6175',
          ink: '#784053',
        },
        rose: {
          wash: '#FBF1F4',
          tint: '#FDF7F9',
          light: '#E8B8C6',
          DEFAULT: '#CB9DAE',
          dark: '#9E6175',
          ink: '#784053',
        },
        peach: {
          wash: '#FCF3F0',
          tint: '#FEF8F6',
          DEFAULT: '#F1D5CB',
          dark: '#B87260',
          ink: '#874839',
        },
        sage: {
          wash: '#EDF5EF',
          tint: '#F5FAF6',
          mint: '#DCEBE1',
          DEFAULT: '#A9C8B2',
          forest: '#648A75',
          dark: '#527863',
          ink: '#365644',
        },
        butter: {
          wash: '#FCF8E8',
          tint: '#FEFCF3',
          DEFAULT: '#F1E3A5',
          dark: '#AD9236',
          ink: '#75601B',
        },
        ochre: {
          wash: '#FCF8E8',
          tint: '#FEFCF3',
          light: '#F1E3A5',
          DEFAULT: '#E6D082',
          dark: '#A58831',
          ink: '#705A1B',
        },
        dusty: {
          wash: '#EEF3F7',
          tint: '#F6F9FB',
          light: '#CBD9E4',
          DEFAULT: '#A9BDCE',
          dark: '#5B7890',
          ink: '#3C566B',
        },
        terracotta: {
          wash: '#F9ECE9',
          tint: '#FCF4F2',
          light: '#E3AEA2',
          DEFAULT: '#C77F70',
          dark: '#A45A4B',
          ink: '#7B3C2F',
        },
        teal: {
          wash: '#E7F2EC',
          tint: '#F3F9F6',
          light: '#A9C8B2',
          DEFAULT: '#648A75',
          dark: '#4A6E5A',
          ink: '#335241',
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
        paper: '0 8px 30px -14px rgba(59, 52, 72, 0.08), 0 1px 3px rgba(59, 52, 72, 0.04)',
        'paper-hover': '0 18px 42px -14px rgba(59, 52, 72, 0.13), 0 2px 8px rgba(59, 52, 72, 0.05)',
        folio: '0 20px 50px -20px rgba(59, 52, 72, 0.14)',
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
