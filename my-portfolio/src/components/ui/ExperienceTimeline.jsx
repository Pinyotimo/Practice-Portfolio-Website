import Icon from './Icon';

/* Work roles as a vertical timeline of cards, for the deep-green sections. */
export default function ExperienceTimeline({ items }) {
  return (
    <ol className="relative space-y-8 border-l-2 border-brand-accent-light/40 pl-10 sm:pl-14">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[3.75rem] top-5 flex h-11 w-11 items-center justify-center rounded-full bg-brand-accent text-white ring-4 ring-brand-deep sm:-left-[4.75rem] sm:h-12 sm:w-12"
          >
            <Icon className={`${item.icon ?? 'fa-solid fa-briefcase'} text-lg`} />
          </span>

          <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-6 transition duration-300 hover:border-brand-accent-light/50 hover:shadow-xl hover:shadow-black/30">
            <div className="flex flex-wrap items-center gap-2 font-sans text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-light px-3 py-1 font-semibold text-brand-deep-deep">
                <Icon className="fa-solid fa-briefcase" />
                Role
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-white/80">
                <Icon className="fa-solid fa-calendar-days" />
                {item.period}
              </span>
              {item.ongoing && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-accent-light/60 px-3 py-1 text-brand-accent-light">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-accent-light" />
                  Current
                </span>
              )}
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">{item.role}</h3>
            <p className="mt-1 flex items-center gap-2 font-sans text-sm text-white/70">
              <Icon className="fa-solid fa-building text-brand-accent-light" />
              {item.company}
            </p>
            {item.desc && <p className="mt-3 max-w-3xl text-white/80">{item.desc}</p>}
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide text-brand-accent-light hover:underline"
              >
                View the work
                <Icon className="fa-solid fa-arrow-up-right-from-square" />
              </a>
            )}
            {item.highlights?.length > 0 && (
              <ul className="mt-3 max-w-3xl space-y-2 text-white/80">
                {item.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Icon className="fa-solid fa-circle-check mt-1.5 shrink-0 text-brand-accent-light" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
