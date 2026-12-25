import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CERTIFICATIONS,
  CONTACT_DETAILS,
  CV,
  EDUCATION,
  EXPERIENCE,
  HACKATHONS,
  PROJECTS,
  SITE,
  SOCIAL_LINKS,
  TECH_CATEGORIES,
} from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/useDeviceHints';
import './Cv.css';

/* "https://www.linkedin.com/in/x/" → "linkedin.com/in/x" — readable on paper. */
const bareUrl = (href) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const findProject = (title) =>
  PROJECTS.find((p) => p.title.toLowerCase() === title.toLowerCase());

const POSITIONS = EXPERIENCE.filter((e) => e.kind !== 'award').sort((a, b) =>
  b.start.localeCompare(a.start),
);
const CV_PROJECTS = CV.projects.map(findProject).filter(Boolean);
const ON_CV = new Set(CV_PROJECTS.map((p) => p.title.toLowerCase()));

/* One line per Core tech category: every tool name once, plus labels for
   items that have no tools of their own. */
const skillLine = (category) =>
  [...new Set(category.items.flatMap((item) => (item.tools.length ? item.tools : [item.tag])))].join(
    ' · ',
  );
/* The printed CV lists one phone number, as on the official CV. */
const PHONES = CONTACT_DETAILS.filter((c) => c.label === 'Phone');
const PROFILES = SOCIAL_LINKS.filter((s) => s.id === 'linkedin' || s.id === 'github');

/* The CV's sections, once. The document body and the mobile section menu
   are both built from this list, so they cannot drift apart. `nav` is the
   short label for the menu chip. */
const SECTIONS = [
  {
    id: 'summary',
    title: 'Professional summary',
    nav: 'Summary',
    render: () => <p>{CV.summary}</p>,
  },
  {
    id: 'experience',
    title: 'Experience',
    nav: 'Experience',
    render: () =>
      POSITIONS.map((role) => (
        <div key={role.id} className="cv__entry">
          <div className="cv__entry-head">
            <h3>
              {role.role} — <span>{role.company}</span>
            </h3>
            <span className="cv__date">{role.period}</span>
          </div>
          {role.desc && <p>{role.desc}</p>}
          {role.link && (
            <p>
              <a href={role.link}>{bareUrl(role.link)}</a>
            </p>
          )}
          {role.highlights?.length > 0 && (
            <ul className="cv__bullets">
              {role.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      )),
  },
  {
    id: 'hackathons',
    title: 'Hackathons & awards',
    nav: 'Awards',
    render: () => (
      <ul className="cv__bullets cv__bullets--loose">
        {HACKATHONS.map((hack) => (
          <li key={hack.id}>
            <strong>{hack.project}</strong> — {hack.event}
            {hack.result && <em className="cv__result"> ({hack.result})</em>}
            {hack.period && <span className="cv__date-inline"> · {hack.period}</span>}
            {/* Projects listed below get their full write-up there. */}
            {!ON_CV.has(hack.project.toLowerCase()) && (
              <>
                <br />
                {hack.desc}
              </>
            )}
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'projects',
    title: 'Selected projects',
    nav: 'Projects',
    render: () => (
      <>
        {CV_PROJECTS.map((project) => (
          <div key={project.id} className="cv__entry">
            <div className="cv__entry-head">
              <h3>
                {project.title} — <span>{project.type}</span>
              </h3>
              {project.href && (
                <a className="cv__date" href={project.href}>
                  {bareUrl(project.href)}
                </a>
              )}
            </div>
            <p>{project.desc}</p>
            <p className="cv__stack">
              <strong>Stack:</strong> {project.stack.join(', ')}
            </p>
          </div>
        ))}
        <p className="cv__more">
          {PROJECTS.length - CV_PROJECTS.length} more projects at{' '}
          <a href={SITE.url}>{bareUrl(SITE.url)}</a>
        </p>
      </>
    ),
  },
  {
    id: 'skills',
    title: 'Technical skills',
    nav: 'Skills',
    render: () => (
      <dl className="cv__skills">
        {TECH_CATEGORIES.map((category) => (
          <div key={category.heading}>
            <dt>{category.heading}</dt>
            <dd>{skillLine(category)}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: 'education',
    title: 'Education & training',
    nav: 'Education',
    render: () =>
      EDUCATION.map((item) => (
        <div key={item.institution} className="cv__entry cv__entry--tight">
          <div className="cv__entry-head">
            <h3>
              {item.title} — <span>{item.institution}</span>
            </h3>
            <span className="cv__date">{item.label}</span>
          </div>
        </div>
      )),
  },
  {
    /* Certificates that come with a course are already under Education. */
    id: 'certifications',
    title: 'Certifications',
    nav: 'Certificates',
    render: () => (
      <ul className="cv__columns">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.text}>
            <a href={cert.link}>{cert.text}</a>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'soft-skills',
    title: 'Soft skills',
    nav: 'Soft skills',
    render: () => <p>{CV.softSkills.join(' · ')}</p>,
  },
  {
    id: 'references',
    title: 'References',
    nav: 'References',
    render: () => (
      <>
        <ul className="cv__refs">
          {CV.references.map((ref) => (
            <li key={ref.name}>
              <strong>{ref.name}</strong>
              <span>{ref.role}</span>
            </li>
          ))}
        </ul>
        <p>{CV.referencesNote}</p>
      </>
    ),
  },
];

const sectionDomId = (id) => `cv-${id}`;

/* Tracks which section is under the sticky bar, for the menu highlight:
   the last section whose top has scrolled past the bar. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const LINE = 130;
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = SECTIONS[0].id;
      for (const section of SECTIONS) {
        const node = document.getElementById(sectionDomId(section.id));
        if (node && node.getBoundingClientRect().top <= LINE) current = section.id;
      }
      /* The last section can be too short to reach the line. */
      setActive(atBottom ? SECTIONS[SECTIONS.length - 1].id : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return [active, setActive];
}

/* The CV's own fonts (Playfair Display, Source Serif 4, DM Sans). Loaded
   here, not in index.html, so the portfolio's first paint never waits on them. */
const CV_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Serif+4:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap';

/* True once the page has scrolled past `offset` px — the bar turns frosted. */
function useScrolled(offset = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}

/**
 * The CV, generated from src/data/portfolio.js. "Download PDF" opens the
 * print dialog; print styles turn the page into a clean A4 document.
 */
export default function Cv() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useActiveSection();
  const scrolled = useScrolled();
  const navRef = useRef(null);

  useEffect(() => {
    if (document.querySelector(`link[href="${CV_FONTS_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CV_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const previous = document.title;
    /* Browsers use the title as the default PDF file name. */
    document.title = `${SITE.name} — CV`;
    return () => {
      document.title = previous;
    };
  }, []);

  /* Keep the current chip in view as the menu follows the page. */
  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.querySelector('[aria-current="true"]');
    if (!nav || !chip) return;
    nav.scrollTo({
      left: chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [active, reduced]);

  const jumpTo = (event, id) => {
    event.preventDefault();
    setActive(id);
    document
      .getElementById(sectionDomId(id))
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="cv-page">
      <header className={`cv-bar${scrolled ? ' cv-bar--scrolled' : ''}`}>
        <div className="cv-bar__inner">
          <Link to="/" className="cv-toolbar__back">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back
            <span className="cv-toolbar__more"> to portfolio</span>
          </Link>

          <nav className="cv-nav" aria-label="CV sections" ref={navRef}>
            {SECTIONS.map(({ id, nav }) => (
              <a
                key={id}
                href={`#${sectionDomId(id)}`}
                className="cv-nav__link"
                aria-current={active === id ? 'true' : undefined}
                onClick={(event) => jumpTo(event, id)}
              >
                {nav}
              </a>
            ))}
          </nav>

          <button type="button" className="cv-toolbar__print" onClick={() => window.print()}>
            <i className="fa-solid fa-download" aria-hidden="true" /> Download PDF
          </button>
        </div>
      </header>

      <article className="cv" aria-label={`${SITE.name} — CV`}>
        <header className="cv__header">
          <h1 className="cv__name">{SITE.name}</h1>
          <p className="cv__headline">{CV.headline.join(' | ')}</p>
          <ul className="cv__contact">
            <li>{SITE.location}</li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            {PHONES.map((phone) => (
              <li key={phone.label}>
                <a href={phone.href}>{phone.value}</a>
                {phone.label === 'WhatsApp' && ' (WhatsApp)'}
              </li>
            ))}
            {PROFILES.map((profile) => (
              <li key={profile.id}>
                <a href={profile.href}>{bareUrl(profile.href)}</a>
              </li>
            ))}
            <li>
              <a href={SITE.url}>{bareUrl(SITE.url)}</a>
            </li>
          </ul>
        </header>

        {SECTIONS.map(({ id, title, render }) => (
          <section
            key={id}
            id={sectionDomId(id)}
            className="cv__section"
            aria-labelledby={`${sectionDomId(id)}-heading`}
          >
            <h2 id={`${sectionDomId(id)}-heading`} className="cv__heading">
              {title}
            </h2>
            {render()}
          </section>
        ))}
      </article>
    </div>
  );
}
