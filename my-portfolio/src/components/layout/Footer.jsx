import { Link } from 'react-router-dom';
import { CONTACT_DETAILS, NAV_LINKS, SITE, SOCIAL_LINKS } from '../../data/portfolio';
import Icon from '../ui/Icon';

const LINKS = [...NAV_LINKS, { to: SITE.cvUrl, label: 'CV' }];

export default function Footer() {
  return (
    <footer className="bg-eldec-deep text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-eldec-accent font-heading text-xl font-bold text-white"
              aria-hidden="true"
            >
              SO
            </span>
            <span className="font-heading text-xl font-bold text-white">{SITE.name}</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            {SITE.role} based in {SITE.location}. I build full-stack web applications, AI tools
            and automation.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white transition hover:border-eldec-accent-light hover:text-eldec-accent-light"
                >
                  <Icon className={social.icon} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-sans text-xs uppercase tracking-[0.3em] text-eldec-amber">Pages</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs uppercase tracking-[0.3em] text-eldec-amber">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {CONTACT_DETAILS.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="break-all transition hover:text-white"
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-6 py-6 font-sans text-xs">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
