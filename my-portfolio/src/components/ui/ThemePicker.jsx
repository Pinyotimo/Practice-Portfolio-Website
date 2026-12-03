import { useEffect, useRef, useState } from 'react';
import useTheme from '../../theme/useTheme';
import Icon from './Icon';

function Swatch({ swatch }) {
  return (
    <span
      aria-hidden="true"
      className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-black/10"
      style={{ background: `linear-gradient(135deg, ${swatch[1]} 50%, ${swatch[0]} 50%)` }}
    />
  );
}

/* variant "menu": palette button with a dropdown (desktop navbar).
   variant "inline": all themes as a row of tiles (mobile drawer). */
export default function ThemePicker({ variant = 'menu' }) {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => !root.current?.contains(event.target) && setOpen(false);
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'inline') {
    return (
      <div role="radiogroup" aria-label="Colour theme" className="grid grid-cols-2 gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={theme === t.id}
            onClick={() => setTheme(t.id)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-sans text-xs ${
              theme === t.id
                ? 'border-eldec-accent bg-eldec-accent/10 text-eldec-accent'
                : 'border-eldec-line text-eldec-deep'
            }`}
          >
            <Swatch swatch={t.swatch} />
            {t.name}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label="Change colour theme"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-lg text-eldec-deep transition hover:bg-eldec-accent/10 hover:text-eldec-accent"
      >
        <Icon className="fa-solid fa-palette" />
      </button>
      {open && (
        <div
          role="radiogroup"
          aria-label="Colour theme"
          className="absolute right-0 top-full mt-3 w-48 rounded-xl border border-eldec-deep/5 bg-white py-2 shadow-xl"
        >
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={theme === t.id}
              onClick={() => {
                setTheme(t.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left font-sans text-sm transition hover:bg-eldec-accent/5 hover:text-eldec-accent ${
                theme === t.id ? 'text-eldec-accent' : 'text-eldec-deep'
              }`}
            >
              <Swatch swatch={t.swatch} />
              <span className="flex-1">{t.name}</span>
              {theme === t.id && <Icon className="fa-solid fa-check text-xs" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
