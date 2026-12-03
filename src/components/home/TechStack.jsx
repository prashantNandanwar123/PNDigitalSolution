import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';
import { techStack } from '../../data/site';

export default function TechStack() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Technology" title="Our Technology Stack" subtitle="Modern, proven tools chosen to fit your project." />
        <div className="space-y-4">
          {techStack.map((g) => (
            <Reveal key={g.group} className="glass flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-6">
              <h3 className="w-40 shrink-0 font-bold text-brand-link">{g.group}</h3>
              <div className="flex flex-wrap gap-2">{g.items.map((t) => <span key={t} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm text-slate-900 transition hover:border-brand-cyan">{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
