/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#07111d', panel: '#0d1926', line: '#203247', cyan: '#72dbff', mint: '#c7f28b', violet: '#c1b5ff' },
      fontFamily: { display: ['Manrope', 'sans-serif'], sans: ['DM Sans', 'sans-serif'], mono: ['DM Mono', 'monospace'] },
      boxShadow: { instrument: '0 24px 80px rgba(1, 8, 17, .45)', glow: '0 0 42px rgba(76, 204, 248, .16)' },
    },
  },
  plugins: [],
};
