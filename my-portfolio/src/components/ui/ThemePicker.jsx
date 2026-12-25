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

/* Radio-group keyboard pattern: one tab stop (the checked theme); arrow
   keys, Home and End move between themes and select as they go. */
const KEY_STEP = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

function onRadioKeyDown(event, themes, theme, select) {
  const current = themes.findIndex((t) => t.id === theme);
  let next;
  if (event.key in KEY_STEP) next = (current + KEY_STEP[event.key] + themes.length) % themes.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = themes.length - 1;
  else return;
  event.preventDefault();
  select(themes[next].id);
  event.currentTarget.querySelector(`[data-theme-id="${themes[next].id}"]`)?.focus();
}

/* variant "menu": palette button with a dropdown (desktop navbar).
   variant "inline": all themes as one row of tiles (mobile drawer). */
export default function ThemePicker({ variant = 'menu' }) {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => !root.current?.contains(event.target) && setOpen(false);
    root.current?.querySelector('[role="radio"][aria-checked="true"]')?.focus();
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      root.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'inline') {
    return (
      <div
        role="radiogroup"
        aria-label="Colour theme"
        className="grid grid-cols-3 gap-2"
        onKeyDown={(event) => onRadioKeyDown(event, themes, theme, setTheme)}
      >
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            data-theme-id={t.id}
            tabIndex={theme === t.id ? 0 : -1}
            aria-checked={theme === t.id}
            onClick={() => setTheme(t.id)}
            className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-2.5 font-sans text-xs ${
              theme === t.id
                ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                : 'border-brand-line text-brand-deep'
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
        aria-expanded={open}
        aria-controls="theme-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-lg text-brand-deep transition hover:bg-brand-accent/10 hover:text-brand-accent"
      >
        <Icon className="fa-solid fa-palette" />
      </button>
      {open && (
        <div
          id="theme-menu"
          role="radiogroup"
          aria-label="Colour theme"
          className="absolute right-0 top-full mt-3 w-48 rounded-xl border border-brand-deep/5 bg-white py-2 shadow-xl"
          onKeyDown={(event) => onRadioKeyDown(event, themes, theme, setTheme)}
        >
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              data-theme-id={t.id}
              tabIndex={theme === t.id ? 0 : -1}
              aria-checked={theme === t.id}
              onClick={() => {
                setTheme(t.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left font-sans text-sm transition hover:bg-brand-accent/5 hover:text-brand-accent ${
                theme === t.id ? 'text-brand-accent' : 'text-brand-deep'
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
