import { useId, useState } from 'react';
import { smallImage } from '../../data/portfolio';
import Icon from './Icon';

/* A project: thumbnail, title, expandable description, stack and live link.
   `dark` styles it for the navy section; `featured` shows the full
   description and an accent border. */
/* Tags shown before the "+N more" chip; the full stack still feeds the chart. */
const MAX_TAGS = 6;

export default function ProjectCard({ project, dark = false, featured = false, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const [expanded, setExpanded] = useState(false);
  const [allTags, setAllTags] = useState(false);
  const descId = useId();
  const long = !featured && project.desc.length > 150;
  const tags = allTags ? project.stack : project.stack.slice(0, MAX_TAGS);
  const hidden = project.stack.length - tags.length;
  const chip = dark
    ? 'rounded-full border border-white/20 px-3 py-1 font-sans text-xs text-white/90'
    : 'chip';

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border ${
        dark
          ? 'border-white/10 bg-white/5 text-white'
          : featured
            ? 'border-brand-accent/40 bg-white shadow-lg shadow-brand-deep/5'
            : 'border-brand-line bg-brand-paper'
      }`}
    >
      <img
        src={project.img}
        srcSet={`${smallImage(project.img)} 640w, ${project.img} ${project.imgWidth}w`}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        width={project.imgWidth}
        height={project.imgHeight}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
        style={{ objectPosition: project.imgPosition ?? 'top' }}
      />
      <div className="flex flex-1 flex-col p-6">
        <p className={dark ? 'eyebrow eyebrow-dark' : 'eyebrow'}>{project.type}</p>
        <Heading className={`mt-2 text-2xl font-bold ${dark ? 'text-white' : 'text-brand-deep'}`}>
          {project.title}
        </Heading>
        <p
          id={descId}
          className={`mt-3 leading-relaxed ${dark ? 'text-white/80' : 'text-brand-muted'} ${
            long && !expanded ? 'line-clamp-3' : ''
          }`}
        >
          {project.desc}
          {project.role && <strong className="font-semibold"> {project.role}</strong>}
        </p>
        {long && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={descId}
            onClick={() => setExpanded((value) => !value)}
            className={`mt-2 self-start font-sans text-sm font-semibold uppercase tracking-wide ${
              dark ? 'text-brand-accent-light' : 'text-brand-accent'
            } hover:underline`}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tool) => (
            <li key={tool} className={chip}>
              {tool}
            </li>
          ))}
          {hidden > 0 && (
            <li>
              <button
                type="button"
                onClick={() => setAllTags(true)}
                className={`${chip} hover:border-brand-accent`}
                aria-label={`Show ${hidden} more tools used in ${project.title}`}
              >
                +{hidden} more
              </button>
            </li>
          )}
        </ul>
        {!project.href && (
          <p className={`mt-6 font-sans text-sm ${dark ? 'text-white/70' : 'text-brand-muted'}`}>
            Code not public
          </p>
        )}
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 self-start"
          >
            {project.label ?? 'View project'}
            <Icon className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
