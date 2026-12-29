/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#090B0E',
          900: '#0E1115',
          850: '#13171D',
          800: '#181D24',
          700: '#232A34',
          600: '#323B48',
        },
        steel: {
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
        forge: {
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'steel-grid':
          'linear-gradient(to right, rgba(203, 213, 225, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'steel-grid': '48px 48px',
      },
    },
  },
  plugins: [],
};
