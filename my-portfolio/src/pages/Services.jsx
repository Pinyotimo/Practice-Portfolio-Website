import {
  PAGE_META,
  ROLE_TIERS,
  ROLES,
  SERVICES,
  SERVICES_INTRO,
} from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/ui/CtaBand';
import { IconBadge } from '../components/ui/Icon';

const tierOf = (id) => ROLES.find((role) => role.id === id)?.tier;

export default function Services() {
  usePageMeta(PAGE_META.services, '/services');

  return (
    <main className="overflow-x-hidden bg-brand-light">
      <PageHero
        eyebrow="What I do"
        title="Services"
        text={SERVICES_INTRO}
        buttons={[{ label: 'Start a project', to: '/contact' }]}
      />

      {ROLE_TIERS.map((tier, index) => {
        const items = SERVICES.filter((service) => tierOf(service.id) === tier.id);
        if (!items.length) return null;
        const dark = index === 1;
        return (
          <section
            key={tier.id}
            className={`py-24 ${dark ? 'bg-brand-deep text-white' : index === 0 ? 'bg-brand-light' : 'bg-white'}`}
          >
            <div className="container-page">
              <SectionHeading dark={dark} eyebrow={`${items.length} ${items.length === 1 ? 'role' : 'roles'}`} title={tier.label} />
              <div className="grid gap-6 md:grid-cols-2">
                {items.map((service) => (
                  <article
                    key={service.id}
                    className={`p-8 ${
                      dark ? 'rounded-2xl border border-white/10 bg-white/5' : 'card'
                    }`}
                  >
                    <IconBadge icon={service.icon} dark={dark} size="lg" />
                    <p className={`eyebrow mt-4 ${dark ? 'eyebrow-dark' : ''}`}>{service.role}</p>
                    <h3 className={`mt-1 text-2xl font-bold ${dark ? 'text-white' : ''}`}>
                      {service.title}
                    </h3>
                    <p className={`mt-3 leading-relaxed ${dark ? 'text-white/80' : 'text-brand-muted'}`}>
                      {service.desc}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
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
                    <p className={`mt-4 font-sans text-xs ${dark ? 'text-white/60' : 'text-brand-muted'}`}>
                      Backed by: {service.skills.join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand title="Need one of these?" text="Tell me what you’re building and I’ll tell you how I can help." />
    </main>
  );
}
