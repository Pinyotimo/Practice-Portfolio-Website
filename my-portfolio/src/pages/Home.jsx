import { Link } from 'react-router-dom';
import {
  ABOUT,
  ALL_CERTIFICATES,
  CERT_AREAS,
  EXPERIENCE,
  FEATURED_PROJECT_IDS,
  HACKATHONS,
  HERO,
  PAGE_META,
  PROJECTS,
  SERVICES,
  SITE,
} from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/ui/CtaBand';
import ProjectCard from '../components/ui/ProjectCard';
import Icon, { IconBadge } from '../components/ui/Icon';

const FEATURED = FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id));

/* Every figure is counted from the data the other pages render. */
const placed = HACKATHONS.filter((h) => h.result);
const roles = EXPERIENCE.filter((e) => e.kind !== 'award');

const STATS = [
  {
    value: PROJECTS.length,
    label: 'Projects built',
    note: `${PROJECTS.filter((p) => p.href).length} live or open source`,
  },
  {
    value: HACKATHONS.length,
    label: 'Hackathon builds',
    note: placed.length ? placed.map((h) => h.result).join(' and ') : 'Built end to end',
  },
  {
    value: ALL_CERTIFICATES.length,
    label: 'Certifications',
    note: `Across ${CERT_AREAS.length} areas`,
  },
  {
    value: roles.length,
    label: 'Roles & engagements',
    note: (() => {
      const ongoing = roles.filter((e) => e.ongoing).length;
      return ongoing ? `${ongoing} ongoing` : 'Internship & freelance';
    })(),
  },
];

/* One teaser per page. Home only points to the content; the content itself
   lives on its own page. */
const TEASERS = [
  {
    to: '/about',
    icon: 'fa-solid fa-user-graduate',
    title: 'About',
    text: ABOUT.lead,
    cta: 'Read my story',
  },
  {
    to: '/services',
    icon: 'fa-solid fa-chalkboard-user',
    title: 'Services',
    text: `${SERVICES.length} roles I can take on, from full-stack builds to automation and DevOps.`,
    cta: 'See services',
  },
  {
    to: '/projects',
    icon: 'fa-solid fa-code-branch',
    title: 'Projects',
    text: `${PROJECTS.length} projects across web, AI, automation and infrastructure, with live links.`,
    cta: 'Browse projects',
  },
  {
    to: '/experience',
    icon: 'fa-solid fa-briefcase',
    title: 'Experience',
    text: `${roles.length} roles and engagements, plus ${HACKATHONS.length} hackathon builds.`,
    cta: 'View experience',
  },
];

export default function Home() {
  usePageMeta(PAGE_META.home, '/');

  return (
    <main className="overflow-x-hidden bg-brand-light">
      <PageHero
        tall
        eyebrow={HERO.kicker}
        title={
          <>
            {HERO.heading} <span className="text-brand-accent-light">{HERO.highlight}</span>
          </>
        }
        text={HERO.lead}
        buttons={[
          { label: 'View Projects', to: '/projects' },
          { label: 'Download CV', to: SITE.cvUrl, variant: 'outline' },
        ]}
      >
        <div className="h-32 w-32 lg:h-auto lg:w-[420px]">
          <img
            src={SITE.photo}
            srcSet={`${SITE.photo.replace(/\.webp$/, '-320.webp')} 320w, ${SITE.photo.replace(
              /\.webp$/,
              '-512.webp',
            )} 512w, ${SITE.photo} 1024w`}
            sizes="(min-width: 1024px) 420px, 128px"
            width="1024"
            height="1024"
            alt={`Portrait of ${SITE.name}`}
            fetchPriority="high"
            className="h-full w-full rounded-full border-4 border-brand-accent object-cover shadow-xl shadow-black/30 lg:aspect-square lg:rounded-3xl"
          />
        </div>
      </PageHero>

      {/* At a glance — overlaps the hero */}
      <section aria-label="At a glance" className="relative z-10 -mt-14 pb-4">
        <div className="container-page">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line shadow-xl shadow-brand-deep/10 lg:grid-cols-4">
            {STATS.map((stat) => (
              /* <dt> must come first inside the group; flex order puts the
                 number on top visually. */
              <div key={stat.label} className="flex flex-col bg-white px-6 py-8 text-center">
                <dt className="order-2 mt-1 font-sans text-sm font-semibold uppercase tracking-wide text-brand-deep">
                  {stat.label}
                </dt>
                <dd className="order-1 font-heading text-4xl font-bold text-brand-accent">{stat.value}</dd>
                <dd className="order-3 mt-1 font-sans text-xs text-brand-muted">{stat.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured work — real projects on the first page a visitor sees */}
      <section className="pb-8 pt-20" aria-labelledby="home-featured-heading">
        <div className="container-page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="eyebrow">Featured work</p>
              <h2 id="home-featured-heading" className="mt-3 text-3xl font-bold text-brand-deep sm:text-4xl">
                Three projects to start with
              </h2>
            </div>
            <Link to="/projects" className="btn-outline-dark shrink-0">
              See all {PROJECTS.length} projects
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Explore — one teaser per page */}
      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            icon="fa-solid fa-compass"
            eyebrow="Explore"
            title="Where to next?"
            text="Each part of the site has its own page."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {TEASERS.map((teaser) => (
              <Link
                key={teaser.to}
                to={teaser.to}
                className="card group flex gap-5 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-deep/10"
              >
                <IconBadge icon={teaser.icon} size="lg" />
                <div>
                  <h3 className="text-xl font-bold">{teaser.title}</h3>
                  <p className="mt-1 text-brand-muted">{teaser.text}</p>
                  <span className="mt-3 inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide text-brand-accent">
                    {teaser.cta}
                    <Icon className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
