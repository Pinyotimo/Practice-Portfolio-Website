import { Link } from 'react-router-dom';
import Icon from './Icon';

/* Button spec: { label, to | href, variant: 'primary' | 'outline' } */
function HeroButton({ label, to, href, variant = 'primary' }) {
  const className = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  return to ? (
    <Link to={to} className={className}>
      {label}
    </Link>
  ) : (
    <a href={href} className={className}>
      {label}
    </a>
  );
}

/* Dark hero shared by every page: grid texture, accent edge bar, and on
   the tall Home version a scroll cue.
   `children` renders to the right of the text (e.g. the portrait). */
export default function PageHero({ eyebrow, title, text, buttons = [], tall = false, children }) {
  return (
    <section
      className={`relative flex items-center overflow-hidden bg-gradient-to-br from-brand-deep-deep via-brand-deep to-brand-deep text-white ${
        /* Inner pages keep the hero short so their content starts on the
           first screen; only Home gets the full-height version. */
        tall ? 'min-h-[88vh] pb-24 pt-28' : 'pb-12 pt-24 sm:pb-16 sm:pt-28'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(255 255 255) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand-accent" />
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-accent/20 blur-3xl"
      />

      {/* With a photo: on mobile it sits as a circle beside the eyebrow and
          heading, with the text and buttons below; from lg up it moves to a
          large rounded square on the right. One <img>, so it loads once. */}
      <div
        className={`container-page relative grid w-full items-center ${
          children
            ? 'grid-cols-[auto_1fr] gap-x-5 gap-y-6 lg:grid-cols-[1.2fr_1fr] lg:gap-x-12 lg:gap-y-6'
            : 'gap-6'
        }`}
      >
        <div className={`max-w-3xl ${children ? 'col-start-2 row-start-1 lg:col-start-1 lg:self-end' : ''}`}>
          <p className="eyebrow eyebrow-dark">{eyebrow}</p>
          <h1
            className={`mt-3 font-bold leading-tight text-white sm:text-5xl lg:text-6xl ${
              children ? 'text-3xl' : 'text-4xl'
            }`}
          >
            {title}
          </h1>
        </div>
        {children && (
          <div className="col-start-1 row-start-1 lg:col-start-2 lg:row-span-2 lg:justify-self-center">
            {children}
          </div>
        )}
        <div
          className={`max-w-3xl ${
            children ? 'col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-2 lg:self-start' : ''
          }`}
        >
          <p className="max-w-2xl text-lg leading-relaxed text-white/90">{text}</p>
          {buttons.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {buttons.map((button) => (
                <HeroButton key={button.label} {...button} />
              ))}
            </div>
          )}
        </div>
      </div>

      {tall && (
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-white/60 sm:block"
        >
          <Icon className="fa-solid fa-chevron-down" />
        </div>
      )}
    </section>
  );
}
