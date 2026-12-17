/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        display: ['"Bebas Neue"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        'sky-top': '#F8FAFC',
        'sky-mid': '#FFF8EB',
        'ocean-deep': '#0B192C',
        'ocean-mid': '#162D4D',
        'ocean-highlight': '#1E3A5F',
        'gold-primary': '#E5A93C',
        'gold-amber': '#B45309',
        'plimsoll-red': '#DC2626',
        'ink-primary': '#0F172A',
        'ink-secondary': '#475569',
        'container-1': '#D97706',
        'container-2': '#1E3A8A',
        'container-3': '#0F766E',
        'container-4': '#0369A1',
      },
    },
  },
  plugins: [],
};
