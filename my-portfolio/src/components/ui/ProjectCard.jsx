import { useId, useState } from 'react';
import { smallImage } from '../../data/portfolio';
import Icon from './Icon';

/* A project: thumbnail, title, expandable description, stack and live link.
   `dark` styles it for the navy section. */
export default function ProjectCard({ project, dark = false }) {
  const [expanded, setExpanded] = useState(false);
  const descId = useId();
  const long = project.desc.length > 150;

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border ${
        dark ? 'border-white/10 bg-white/5 text-white' : 'border-eldec-line bg-eldec-paper'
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
        <p className="eyebrow">{project.type}</p>
        <h3 className={`mt-2 text-2xl font-bold ${dark ? 'text-white' : 'text-eldec-deep'}`}>
          {project.title}
        </h3>
        <p
          id={descId}
          className={`mt-3 leading-relaxed ${dark ? 'text-white/80' : 'text-eldec-muted'} ${
            long && !expanded ? 'line-clamp-3' : ''
          }`}
        >
          {project.desc}
        </p>
        {long && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={descId}
            onClick={() => setExpanded((value) => !value)}
            className={`mt-2 self-start font-sans text-sm font-semibold uppercase tracking-wide ${
              dark ? 'text-eldec-accent-light' : 'text-eldec-accent'
            } hover:underline`}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tool) => (
            <li
              key={tool}
              className={
                dark
                  ? 'rounded-full border border-white/20 px-3 py-1 font-sans text-xs text-white/90'
                  : 'chip'
              }
            >
              {tool}
            </li>
          ))}
        </ul>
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
