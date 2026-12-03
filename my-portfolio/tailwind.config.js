/** @type {import('tailwindcss').Config} */
const rgb = (name) => `rgb(var(--eldec-${name}-rgb) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'eldec-accent': rgb('accent'),
        'eldec-accent-dark': rgb('accent-dark'),
        'eldec-accent-light': rgb('accent-light'),
        'eldec-deep': rgb('deep'),
        'eldec-deep-deep': rgb('deep-deep'),
        'eldec-amber': rgb('amber'),
        'eldec-light': rgb('light'),
        'eldec-paper': rgb('paper'),
        'eldec-green': rgb('green'),
        'eldec-icon': rgb('icon'),
        'eldec-icon-strong': rgb('icon-strong'),
        'eldec-line': 'var(--eldec-line)',
        'eldec-muted': 'var(--eldec-muted)',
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
