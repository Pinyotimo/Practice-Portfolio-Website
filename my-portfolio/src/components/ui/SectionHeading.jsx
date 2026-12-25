import { IconBadge } from './Icon';

export default function SectionHeading({ icon, eyebrow, title, text, dark = false, center = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {icon && <IconBadge icon={icon} dark={dark} size="lg" className="mb-4" />}
      <p className={dark ? 'eyebrow eyebrow-dark' : 'eyebrow'}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${dark ? 'text-white' : 'text-brand-deep'}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-lg ${dark ? 'text-white/80' : 'text-brand-muted'}`}>{text}</p>
      )}
    </div>
  );
}
