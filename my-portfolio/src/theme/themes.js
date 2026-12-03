/* Theme registry. The colours themselves live in src/theme/themes.css (one
   block per id); this list drives the picker, the pre-paint script in
   index.html and the browser's theme-color. `swatch` is [accent, deep]. */
export const THEMES = [
  { id: 'forest', name: 'Forest', swatch: ['#0f766e', '#0f2f2c'], meta: '#0F2F2C' },
  { id: 'crimson', name: 'Crimson', swatch: ['#8b1a1a', '#0d2137'], meta: '#0D2137' },
  { id: 'ocean', name: 'Ocean', swatch: ['#1d4ed8', '#0c1c3a'], meta: '#0C1C3A' },
  { id: 'violet', name: 'Violet', swatch: ['#6d28d9', '#1e1238'], meta: '#1E1238' },
  { id: 'sunset', name: 'Sunset', swatch: ['#c2410c', '#2d1c14'], meta: '#2D1C14' },
  { id: 'slate', name: 'Slate', swatch: ['#0e7490', '#1e293b'], meta: '#1E293B' },
];

export const DEFAULT_THEME = THEMES[0].id;
export const THEME_STORAGE_KEY = 'st-theme';
