import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DISCIPLINES,
  HACKATHONS,
  PAGE_META,
  PROJECTS,
  TECH,
} from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ProjectCard from '../components/ui/ProjectCard';
import CtaBand from '../components/ui/CtaBand';

const disciplinesOf = (project) =>
  new Set(project.stack.map((tool) => TECH[tool]?.discipline).filter(Boolean));

const FILTERS = [
  { key: 'all', label: 'All' },
  ...Object.values(DISCIPLINES).filter((d) => PROJECTS.some((p) => disciplinesOf(p).has(d.key))),
];

export default function Projects() {
  usePageMeta(PAGE_META.projects, '/projects');
  const [filter, setFilter] = useState('all');

  const shown = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => disciplinesOf(p).has(filter))),
    [filter],
  );

  return (
    <main className="overflow-x-hidden bg-brand-light">
      <PageHero
        eyebrow="Portfolio"
        title="Projects"
        text={`${PROJECTS.length} things I’ve built — web apps, AI tools, automation and infrastructure. Each one links to the live site or the code where it’s public.`}
      />

      <section className="py-24" aria-labelledby="project-list-heading">
        <div className="container-page">
          {/* Keeps the heading outline h1 → h2 → h3 for screen readers. */}
          <h2 id="project-list-heading" className="sr-only">
            All projects
          </h2>
          <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={filter === item.key}
                onClick={() => setFilter(item.key)}
                className={`rounded-full border px-4 py-2 font-sans text-sm uppercase tracking-wide transition ${
                  filter === item.key
                    ? 'border-brand-accent bg-brand-accent text-white'
                    : 'border-brand-line bg-white text-brand-deep hover:border-brand-accent hover:text-brand-accent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} projects
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Hackathons live on the Experience page */}
      <section className="bg-brand-deep py-20 text-white">
        <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <SectionHeading
              dark
              icon="fa-solid fa-trophy"
              eyebrow="Under pressure"
              title={`${HACKATHONS.length} hackathon builds`}
              text="Several of these projects were built at hackathons — Davis & Shirtliff, Microsoft, Meta and more. Results, dates and hosts are on the Experience page."
            />
          </div>
          <Link to="/experience" className="btn-outline -mt-6 shrink-0 md:mt-0">
            See hackathon builds
          </Link>
        </div>
      </section>

      <CtaBand title="Like what you see?" text="Let’s talk about what I can build for you." />
    </main>
  );
}
