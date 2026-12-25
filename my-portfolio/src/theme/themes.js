/* Theme registry. The colours themselves live in src/theme/themes.css (one
   block per id); this list drives the picker (Forest, Ocean and Slate), the pre-paint script in
   index.html and the browser's theme-color. `swatch` is [accent, deep]. */
export const THEMES = [
  { id: 'forest', name: 'Forest', swatch: ['#0f766e', '#0f2f2c'], meta: '#0F2F2C' },
  { id: 'ocean', name: 'Ocean', swatch: ['#1d4ed8', '#0c1c3a'], meta: '#0C1C3A' },
  { id: 'slate', name: 'Slate', swatch: ['#0e7490', '#1e293b'], meta: '#1E293B' },
];

export const DEFAULT_THEME = THEMES[0].id;
export const THEME_STORAGE_KEY = 'st-theme';
