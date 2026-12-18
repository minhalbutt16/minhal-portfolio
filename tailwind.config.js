/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#060913',
        slatecard: '#0f1626',
        neoncyan: '#38bdf8',
        neonmint: '#34d399',
      },
    },
  },
  plugins: [],
};
