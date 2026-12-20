/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      colors: {
        studio: '#0b0a09',
        studiocard: '#141210',
        obsidian: '#0b0a09',
        slatecard: '#141210',
        amberwarm: '#f59e0b',
        burgundy: '#6b1d2f',
      },
    },
  },
  plugins: [],
};
