import { useState } from 'react';
import { CONTACT_DETAILS, PAGE_META, SITE, SOCIAL_LINKS } from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import Icon, { IconBadge } from '../components/ui/Icon';

const MESSAGE_LIMIT = 1200;
const FIELD =
  'w-full rounded-lg border border-brand-line bg-white px-4 py-3 font-sans text-brand-deep placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none';

export default function Contact() {
  usePageMeta(PAGE_META.contact, '/contact');
  const [message, setMessage] = useState('');
  /* 'idle' | 'sending' | 'success' | 'error' */
  const [status, setStatus] = useState('idle');

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setMessage('');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <main className="overflow-x-hidden bg-brand-light">
      <PageHero
        eyebrow="Get in touch"
        title="Let’s talk"
        text="Whether it’s an internship, a freelance build, or a question about something I’ve shipped — I read everything and reply within a day or two."
        buttons={[
          { label: 'Email me', href: `mailto:${SITE.email}` },
          { label: 'View CV', to: SITE.cvUrl, variant: 'outline' },
        ]}
      />

      <section className="py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Send a message"
              title="Tell me about your project"
              text="I’ll get back to you within a day or two."
            />

            <form onSubmit={onSubmit} className="space-y-6">
              <input type="hidden" name="_subject" value="Portfolio Website Message" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-sans text-sm font-semibold">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={FIELD}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-sans text-sm font-semibold">
                    Your email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={FIELD}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-sans text-sm font-semibold">
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  maxLength={MESSAGE_LIMIT}
                  placeholder="What are you working on?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className={FIELD}
                />
                <p className="mt-1 text-right font-sans text-xs text-brand-muted">
                  {message.length} / {MESSAGE_LIMIT}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-sans text-xs text-brand-muted">
                  <Icon className="fa-solid fa-lock mr-2" aria-hidden="true" />
                  Your details are only used to reply to you.
                </p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Icon
                    className={
                      status === 'sending' ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'
                    }
                    aria-hidden="true"
                  />
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </div>

              <div aria-live="polite">
                {status === 'success' && (
                  <p className="rounded-lg border border-brand-green bg-brand-green/10 px-4 py-3 font-sans text-sm text-brand-icon-strong">
                    Message sent — thanks for reaching out. I usually reply within a day or two.
                  </p>
                )}
                {status === 'error' && (
                  <p className="rounded-lg border border-brand-accent bg-brand-accent/10 px-4 py-3 font-sans text-sm text-brand-accent">
                    Something went wrong sending your message. Please try again, or email me
                    directly at{' '}
                    <a className="underline" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="card p-8">
              <p className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-brand-icon-strong">
                <span className="h-2 w-2 bg-brand-green" aria-hidden="true" />
                Available for new work
              </p>
              <h2 className="mt-3 text-2xl font-bold">Reach me directly</h2>
              <ul className="mt-6 space-y-4">
                {CONTACT_DETAILS.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <IconBadge icon={item.icon} />
                    <div className="min-w-0">
                      <p className="font-sans text-xs uppercase tracking-widest text-brand-muted">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-words font-semibold hover:text-brand-accent"
                          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-semibold">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold">Find me online</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      title={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-line bg-white text-brand-deep transition hover:border-brand-accent hover:text-brand-accent"
                    >
                      <Icon className={social.icon} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Navy band: where I'm based (no street address or map is published) */}
      <section className="bg-brand-deep py-24 text-white">
        <div className="container-page grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow eyebrow-dark">Based in</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{SITE.location}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              Working with clients and teams in Nairobi and across Kenya, and remotely anywhere
              else.
            </p>
          </div>
          <div className="md:col-span-5 md:text-right">
            <a href={SITE.cvUrl} className="btn-outline">
              <Icon className="fa-solid fa-file-lines" aria-hidden="true" />
              View my CV
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
