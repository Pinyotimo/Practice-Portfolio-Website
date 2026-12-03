import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ThemePicker from '../ui/ThemePicker';
import { CONTACT_DETAILS, NAV_LINKS, SITE } from '../../data/portfolio';

const LINKS = [...NAV_LINKS, { to: SITE.cvUrl, label: 'CV' }];
const PHONE = CONTACT_DETAILS.find((c) => c.label === 'Phone');

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  /* The drawer is open only for the route it was opened on, so any route
     change closes it. */
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === pathname;
  const setOpen = (next) => {
    const value = typeof next === 'function' ? next(open) : next;
    setOpenPath(value ? pathname : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock the page behind the drawer; Escape closes it. */
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'bg-white/95 py-2 shadow-lg shadow-black/5 backdrop-blur-lg'
            : 'bg-white py-3'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <Link
            to="/"
            className="flex items-center gap-3 transition-transform hover:scale-105"
            aria-label={`${SITE.name} — home`}
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-eldec-accent font-heading text-xl font-bold text-white"
              aria-hidden="true"
            >
              SO
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-heading text-lg font-bold text-eldec-deep">{SITE.name}</span>
              <span className="font-sans text-xs uppercase tracking-widest text-eldec-muted">
                {SITE.role}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main navigation">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `group relative px-3 py-2 font-sans text-sm uppercase tracking-wide transition-colors xl:px-4 ${
                    isActive ? 'text-eldec-accent' : 'text-eldec-deep hover:text-eldec-accent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-0 xl:inset-x-4 h-0.5 origin-left bg-eldec-accent transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <div className="ml-2">
              <ThemePicker />
            </div>
            <Link
              to="/contact"
              className="ml-2 rounded-lg bg-eldec-accent px-6 py-2.5 font-sans text-sm uppercase tracking-wide text-white transition hover:bg-eldec-accent-dark hover:shadow-lg hover:shadow-eldec-accent/30 active:scale-95"
            >
              Get in Touch
            </Link>
          </nav>

          <button
            type="button"
            className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-eldec-accent/30 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
          >
            <span
              className={`h-0.5 w-6 transition-all duration-300 ${
                open ? 'translate-y-2 rotate-45 bg-eldec-accent' : 'bg-eldec-deep'
              }`}
            />
            <span
              className={`h-0.5 w-6 transition-all duration-300 ${
                open ? 'opacity-0' : 'bg-eldec-deep'
              }`}
            />
            <span
              className={`h-0.5 w-6 transition-all duration-300 ${
                open ? '-translate-y-2 -rotate-45 bg-eldec-accent' : 'bg-eldec-deep'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-eldec-deep/40 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        aria-label="Mobile navigation"
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[45] flex w-[85%] max-w-sm flex-col bg-white pt-24 transition-transform duration-500 lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex-1 overflow-y-auto px-8">
          <ul>
            {LINKS.map((link, index) => (
              <li
                key={link.to}
                className={`transition-all duration-500 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                }`}
                style={{ transitionDelay: open ? `${100 + index * 100}ms` : '0ms' }}
              >
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `block border-b border-eldec-line py-4 font-heading text-2xl font-bold ${
                      isActive ? 'text-eldec-accent' : 'text-eldec-deep'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-8 block rounded-lg bg-eldec-accent px-6 py-3 text-center font-sans text-sm uppercase tracking-wide text-white"
          >
            Get in Touch
          </Link>
        </nav>
        <div className="border-t border-eldec-line px-8 py-5">
          <p className="mb-3 font-sans text-xs uppercase tracking-widest text-eldec-muted">Theme</p>
          <ThemePicker variant="inline" />
        </div>
        <div className="space-y-1 border-t border-eldec-line px-8 py-6 font-sans text-sm text-eldec-muted">
          <a className="block hover:text-eldec-accent" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          {PHONE && (
            <a className="block hover:text-eldec-accent" href={PHONE.href}>
              {PHONE.value}
            </a>
          )}
        </div>
      </aside>
    </>
  );
}
