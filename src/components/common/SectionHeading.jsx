import Reveal from './Reveal';
export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-3 text-sm font-semibold text-brand-link">{eyebrow}</p>}
      <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-slate-600 sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
