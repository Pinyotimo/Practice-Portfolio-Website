import { useCallback, useSyncExternalStore } from 'react';
import { DEFAULT_THEME, THEME_STORAGE_KEY, THEMES } from './themes';

/* The theme lives on <html data-theme>, stamped before first paint by the
   script in index.html. This hook reads and changes it. */
const EVENT = 'st-theme-change';

const subscribe = (callback) => {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
};
/* Keep the browser's theme-color in step with a theme restored before paint. */
if (typeof document !== 'undefined') {
  const saved = THEMES.find((t) => t.id === document.documentElement.dataset.theme);
  if (saved) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', saved.meta);
}

const getSnapshot = () => document.documentElement.dataset.theme || DEFAULT_THEME;

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_THEME);

  const setTheme = useCallback((id) => {
    const next = THEMES.find((t) => t.id === id);
    if (!next) return;
    document.documentElement.dataset.theme = next.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next.meta);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next.id);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { theme, setTheme, themes: THEMES };
}
