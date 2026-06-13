/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#ff2bd1',
          cyan: '#19f0ff',
          purple: '#7b2bff',
          lime: '#b6ff3b',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
