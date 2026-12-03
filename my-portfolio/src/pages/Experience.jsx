import { EXPERIENCE, HACKATHONS, PAGE_META } from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ExperienceTimeline from '../components/ui/ExperienceTimeline';
import HackathonCard from '../components/ui/HackathonCard';
import CtaBand from '../components/ui/CtaBand';

/* Hackathon awards are listed in EXPERIENCE for the CV timeline; here they
   get their own richer cards, so the timeline shows work roles only. */
const ROLES_TIMELINE = EXPERIENCE.filter((e) => e.kind !== 'award').sort((a, b) =>
  b.start.localeCompare(a.start),
);

const placed = HACKATHONS.filter((h) => h.result);

export default function Experience() {
  usePageMeta(PAGE_META.experience, '/experience');

  return (
    <main className="overflow-x-hidden bg-eldec-light">
      <PageHero
        eyebrow="Experience"
        title="Roles & hackathons"
        text={`Where I’ve worked and what I’ve built under pressure: ${ROLES_TIMELINE.length} roles and engagements, and ${HACKATHONS.length} hackathon builds${
          placed.length ? ` — ${placed.map((h) => h.result.toLowerCase()).join(' and ')} among them` : ''
        }.`}
        buttons={[{ label: 'Download CV', to: '/cv' }]}
      />

      <section className="bg-eldec-deep py-24 text-white">
        <div className="container-page">
          <SectionHeading
            dark
            icon="fa-solid fa-briefcase"
            eyebrow="Work"
            title="Roles & engagements"
          />
          <ExperienceTimeline items={ROLES_TIMELINE} />
        </div>
      </section>

      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            icon="fa-solid fa-trophy"
            eyebrow="Under pressure"
            title="Hackathon builds"
            text="Projects shipped against the clock, with the results they earned."
          />
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {HACKATHONS.map((hack) => (
              <li key={hack.id} className="flex">
                <HackathonCard hack={hack} dark={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Want this on your team?" text="Internships, freelance builds or a hackathon team — let’s talk." />
    </main>
  );
}
