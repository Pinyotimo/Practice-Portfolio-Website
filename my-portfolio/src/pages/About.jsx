import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ABOUT,
  CERTIFICATIONS,
  CV,
  EDUCATION,
  HOBBIES,
  LEVEL_LABELS,
  PAGE_META,
  PROFICIENCY,
  ROLE_TIERS,
  ROLES,
  SERVICES,
  SERVICES_INTRO,
  SITE,
  SKILL_GROUPS,
  SKILLS,
  TECH_CATEGORIES,
} from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/ui/CtaBand';
import Icon, { IconBadge } from '../components/ui/Icon';


/* Self-assessed, so shown as words rather than a score out of 5. */
function Level({ value }) {
  return (
    <span className="shrink-0 font-sans text-xs font-semibold uppercase tracking-wide text-brand-accent">
      {LEVEL_LABELS[value] ?? LEVEL_LABELS[3]}
    </span>
  );
}

const tierOf = (id) => ROLES.find((role) => role.id === id)?.tier;

export default function About() {
  usePageMeta(PAGE_META.about, '/about');

  /* /services now redirects to /about#services. The section only exists
     once React has rendered, so scroll to it here rather than relying on
     the browser's own jump to the fragment. */
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <main className="overflow-x-hidden bg-brand-light">
      <PageHero eyebrow={ABOUT.kicker} title={ABOUT.title} text={ABOUT.lead} />

      {/* Story */}
      <section className="py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading icon="fa-solid fa-user-graduate" eyebrow="My story" title={`Hi, I’m ${SITE.shortName}`} />
            <p className="-mt-6 text-lg leading-relaxed">{ABOUT.body}</p>
          </div>
          <ul className="space-y-4 lg:col-span-5">
            {ABOUT.highlights.map((item) => (
              <li key={item.key} className="card flex gap-4 p-5">
                <IconBadge icon={item.icon} />
                <div>
                  <p className="font-sans text-xs uppercase tracking-widest text-brand-muted">
                    {item.label}
                  </p>
                  <p className="font-heading text-lg font-bold">{item.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-white py-24">
        <div className="container-page">
          <SectionHeading icon="fa-solid fa-lightbulb" eyebrow="Skills" title="What I’m good at" />
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="mb-12 last:mb-0">
              <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold">
                <IconBadge icon={group.icon} />
                {group.label}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SKILLS.filter((skill) => skill.group === group.id).map((skill) => (
                  <article key={skill.title} className="card p-6">
                    <IconBadge icon={skill.icon} />
                    <h4 className="mt-3 text-lg font-bold">{skill.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{skill.desc}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {skill.tools.map((tool) => (
                        <li key={tool} className="chip">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services — the roles I take on (this was its own page until Dec 2026) */}
      <section id="services" className="bg-brand-deep py-24 text-white">
        <div className="container-page">
          <SectionHeading
            dark
            icon="fa-solid fa-chalkboard-user"
            eyebrow="Services"
            title="Roles I can take on"
            text={SERVICES_INTRO}
          />
          <div className="space-y-14">
            {ROLE_TIERS.map((tier) => {
              const items = SERVICES.filter((service) => tierOf(service.id) === tier.id);
              if (!items.length) return null;
              return (
                <div key={tier.id}>
                  <h3 className="mb-6 text-2xl font-bold text-white">{tier.label}</h3>
                  <div className="grid gap-6 md:grid-cols-2">
                    {items.map((service) => (
                      <article key={service.id} className="rounded-2xl border border-white/10 bg-white/5 p-8">
                        <IconBadge icon={service.icon} dark size="lg" />
                        <p className="eyebrow eyebrow-dark mt-4">{service.role}</p>
                        <h4 className="mt-1 text-2xl font-bold text-white">{service.title}</h4>
                        <p className="mt-3 leading-relaxed text-white/80">{service.desc}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {service.tools.map((tool) => (
                            <li
                              key={tool}
                              className="rounded-full border border-white/20 px-3 py-1 font-sans text-xs text-white/90"
                            >
                              {tool}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 font-sans text-xs text-white/70">
                          Backed by: {service.skills.join(' · ')}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proficiency, toolbox and working style — the rest of "skills" */}
      <section className="bg-gradient-to-b from-brand-light to-white py-24">
        <div className="container-page space-y-20">
          <div>
            <SectionHeading
              icon="fa-solid fa-star"
              eyebrow="Proficiency"
              title="Where I’m strongest"
              text="My own assessment, not a test score."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {PROFICIENCY.map((group) => (
                <div key={group.heading} className="card p-6">
                  <h3 className="flex items-center gap-3 text-xl font-bold">
                    <IconBadge icon={group.icon} />
                    {group.heading}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li key={item.tag} className="flex items-center justify-between gap-4 text-sm">
                        <span>{item.tag}</span>
                        <Level value={item.level} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading icon="fa-solid fa-terminal" eyebrow="Toolbox" title="What I build with" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TECH_CATEGORIES.map((category) => (
                <div key={category.heading} className="card p-6">
                  <h3 className="flex items-center gap-3 text-xl font-bold">
                    <IconBadge icon={category.icon} />
                    {category.heading}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {[...new Set(category.items.flatMap((i) => (i.tools.length ? i.tools : [i.tag])))].map(
                      (tool) => (
                        <li key={tool} className="chip">
                          {tool}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading icon="fa-solid fa-lightbulb" eyebrow="Working style" title="How I work" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CV.softSkills.map((skill) => (
                <li key={skill} className="card flex items-center gap-4 p-5">
                  <Icon className="fa-solid fa-circle-check shrink-0 text-xl text-brand-icon-strong" />
                  <span className="font-heading text-lg font-bold">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Education & certifications */}
      <section className="bg-white py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading icon="fa-solid fa-graduation-cap" eyebrow="Education" title="Education & training" />
            <ul className="space-y-4">
              {EDUCATION.map((item) => (
                <li key={`${item.title}-${item.institution}`} className="card flex gap-4 p-5">
                  <IconBadge icon={item.icon} />
                  <div>
                    <p className="font-sans text-xs uppercase tracking-widest text-brand-muted">
                      {item.label}
                    </p>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm text-brand-muted">{item.institution}</p>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block font-sans text-sm font-semibold text-brand-accent hover:underline"
                      >
                        View certificate
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading icon="fa-solid fa-award" eyebrow="Certifications" title="Certificates" />
            <ul className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.text} className="card p-5">
                  <p className="font-sans text-xs uppercase tracking-widest text-brand-muted">
                    {cert.area}
                  </p>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading text-lg font-bold hover:text-brand-accent"
                  >
                    {cert.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Hobbies */}
      <section className="py-24">
        <div className="container-page">
          <SectionHeading icon="fa-solid fa-book-open" eyebrow="Away from the keyboard" title="Hobbies" />
          <div className="grid gap-6 md:grid-cols-3">
            {HOBBIES.map((hobby) => (
              <article key={hobby.title} className="card p-6">
                <IconBadge icon={hobby.icon} />
                <h3 className="mt-3 text-xl font-bold">{hobby.title}</h3>
                <p className="mt-2 text-sm text-brand-muted">{hobby.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want to work together?" text="Internships, freelance builds or a quick question — get in touch." />
    </main>
  );
}
