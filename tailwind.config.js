/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        gradient: 'gradient 15s ease infinite',
        pulse: 'gradientPulse 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};