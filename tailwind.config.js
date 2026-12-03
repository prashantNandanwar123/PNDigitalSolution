/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        ink: { 950: '#050a1c', 900: '#0a1230', 800: '#101c46' },
        brand: { blue: '#2f7bff', cyan: '#38bdf8', purple: '#8b5cf6', orange: '#f59e0b', link: '#0b63d6' },
      },
      boxShadow: { glow: '0 12px 32px -10px rgba(47,123,255,.45)' },
    },
  },
  plugins: [],
};
