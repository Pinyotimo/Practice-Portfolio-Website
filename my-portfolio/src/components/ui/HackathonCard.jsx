import { PROJECTS } from '../../data/portfolio';
import Icon from './Icon';

const RESULT_STYLE = {
  'Runner-up': 'bg-brand-amber text-brand-deep-deep',
  Finalist: 'bg-brand-accent-light text-brand-deep-deep',
};

/* The host's mark: an official logo image if `org.logo` is set, else a brand
   icon or monogram on a white tile. */
function OrgMark({ org }) {
  return (
    <span
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-md shadow-black/20 ring-1 ring-black/5"
      title={org.name}
    >
      {org.logo ? (
        <img src={org.logo} alt={`${org.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
      ) : org.icon ? (
        <Icon className={`${org.icon} text-3xl`} style={{ color: org.color ?? 'rgb(var(--brand-accent-rgb))' }} />
      ) : (
        <span className="font-heading text-lg font-bold text-brand-accent">{org.initials}</span>
      )}
    </span>
  );
}

/* A hackathon build: host mark, result ribbon, event, project and link.
   `dark` styles it for the deep section. */
export default function HackathonCard({ hack, dark = true }) {
  const project = PROJECTS.find((p) => p.title.toLowerCase() === hack.project.toLowerCase());
  const placed = Boolean(hack.result);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 ${
        dark
          ? 'border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] text-white hover:border-brand-accent-light/50 hover:shadow-xl hover:shadow-black/30'
          : 'border-brand-line bg-brand-paper shadow-sm hover:shadow-xl hover:shadow-brand-deep/10'
      }`}
    >
      {/* Top accent strip, stronger for placed entries */}
      <span
        aria-hidden="true"
        className={`h-1.5 w-full ${
          placed
            ? 'bg-gradient-to-r from-brand-amber via-brand-accent-light to-brand-accent'
            : dark
              ? 'bg-white/10'
              : 'bg-brand-line'
        }`}
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start gap-4">
          <OrgMark org={hack.org} />
          <div className="min-w-0 flex-1">
            <p
              className={`font-sans text-xs uppercase tracking-widest ${
                dark ? 'text-brand-accent-light' : 'text-brand-accent'
              }`}
            >
              {hack.org.name}
            </p>
            <h3 className={`mt-1 text-xl font-bold leading-snug ${dark ? 'text-white' : 'text-brand-deep'}`}>
              {hack.project}
            </h3>
            <p className={`mt-1 font-sans text-sm ${dark ? 'text-white/70' : 'text-brand-muted'}`}>
              {hack.event}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 font-sans text-xs">
          {placed ? (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                RESULT_STYLE[hack.result] ?? 'bg-brand-accent-light text-brand-deep-deep'
              }`}
            >
              <Icon className={hack.icon ?? 'fa-solid fa-trophy'} />
              {hack.result}
            </span>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                dark ? 'border-white/20 text-white/80' : 'border-brand-line text-brand-muted'
              }`}
            >
              <Icon className="fa-solid fa-circle-check" />
              Participant
            </span>
          )}
          {hack.period && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                dark ? 'border-white/20 text-white/80' : 'border-brand-line text-brand-muted'
              }`}
            >
              <Icon className="fa-solid fa-calendar-days" />
              {hack.period}
            </span>
          )}
        </div>

        <p className={`mt-4 flex-1 leading-relaxed ${dark ? 'text-white/80' : 'text-brand-muted'}`}>
          {hack.desc}
        </p>

        {project?.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex items-center gap-2 self-start font-sans text-sm font-semibold uppercase tracking-wide hover:underline ${
              dark ? 'text-brand-accent-light' : 'text-brand-accent'
            }`}
          >
            View project
            <Icon className="fa-solid fa-arrow-up-right-from-square" />
          </a>
        )}
      </div>
    </article>
  );
}
