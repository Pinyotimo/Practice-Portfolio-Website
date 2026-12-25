/** @type {import('tailwindcss').Config} */
const rgb = (name) => `rgb(var(--brand-${name}-rgb) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'brand-accent': rgb('accent'),
        'brand-accent-dark': rgb('accent-dark'),
        'brand-accent-light': rgb('accent-light'),
        'brand-deep': rgb('deep'),
        'brand-deep-deep': rgb('deep-deep'),
        'brand-amber': rgb('amber'),
        'brand-amber-ink': rgb('amber-ink'),
        'brand-light': rgb('light'),
        'brand-paper': rgb('paper'),
        'brand-green': rgb('green'),
        'brand-icon': rgb('icon'),
        'brand-icon-strong': rgb('icon-strong'),
        'brand-line': 'var(--brand-line)',
        'brand-muted': 'var(--brand-muted)',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
}
