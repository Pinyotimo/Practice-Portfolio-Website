import { Link } from 'react-router-dom';

export default function CtaBand({
  title = 'Have an idea worth building?',
  text = 'Tell me about it — I read everything and reply within a day or two.',
  label = 'Get in Touch',
  to = '/contact',
}) {
  return (
    <section className="bg-brand-accent py-20 text-center text-white">
      <div className="container-page">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">{text}</p>
        <Link
          to={to}
          className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-brand-accent transition hover:bg-brand-deep hover:text-white active:scale-95"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}
