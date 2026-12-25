import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DISCIPLINES,
  FEATURED_PROJECT_IDS,
  HACKATHONS,
  PAGE_META,
  PROJECT_GROUPS,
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

const FEATURED = FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id));

export default function Projects() {
  usePageMeta(PAGE_META.projects, '/projects');
  const [filter, setFilter] = useState('all');

  /* With no filter, the featured projects sit in their own row and are left
     out of the groups below; with a filter, every match is in its group. */
  const groups = useMemo(() => {
    const matches = PROJECTS.filter((p) =>
      filter === 'all' ? !FEATURED_PROJECT_IDS.includes(p.id) : disciplinesOf(p).has(filter),
    );
    return PROJECT_GROUPS.map((group) => ({
      ...group,
      projects: matches.filter((p) => p.group === group.key),
    })).filter((group) => group.projects.length > 0);
  }, [filter]);
  const shownCount = groups.reduce((total, group) => total + group.projects.length, 0);

  return (
    <main className="overflow-x-hidden bg-brand-light">
      <PageHero
        eyebrow="Portfolio"
        title="Projects"
        text={`${PROJECTS.length} things I’ve built — client sites, hackathon builds, web apps and AI tools. Each one links to the live site or the code where it’s public.`}
      />

      {/* Featured — the three to look at first */}
      <section className="pb-4 pt-14 sm:pt-16" aria-labelledby="featured-heading">
        <div className="container-page">
          <div className="mb-8 max-w-3xl">
            <p className="eyebrow">Start here</p>
            <h2 id="featured-heading" className="mt-3 text-3xl font-bold text-brand-deep sm:text-4xl">
              Featured work
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Everything else, grouped, with a filter by discipline */}
      <section className="py-16" aria-label="All projects">
        <div className="container-page">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-2xl font-bold text-brand-deep">
              {filter === 'all' ? 'More projects' : 'Matching projects'}
            </h2>
          </div>
          <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-2">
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
            Showing {shownCount} projects
          </p>

          <div className="space-y-16">
            {groups.map((group) => (
              <section key={group.key} aria-labelledby={`group-${group.key}`}>
                <div className="mb-6 border-b border-brand-line pb-4">
                  <h3 id={`group-${group.key}`} className="text-xl font-bold text-brand-deep">
                    {group.label}{' '}
                    <span className="font-sans text-base font-normal text-brand-muted">
                      ({group.projects.length})
                    </span>
                  </h3>
                  <p className="mt-1 text-brand-muted">{group.text}</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.projects.map((project) => (
                    <ProjectCard key={project.id} project={project} headingLevel={4} />
                  ))}
                </div>
              </section>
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
              text="Results, dates and hosts for every hackathon — Davis & Shirtliff, Microsoft, Meta and more — are on the Experience page."
            />
          </div>
          <Link to="/experience" className="btn-outline -mt-6 shrink-0 md:mt-0">
            See hackathon results
          </Link>
        </div>
      </section>

      <CtaBand title="Like what you see?" text="Let’s talk about what I can build for you." />
    </main>
  );
}
