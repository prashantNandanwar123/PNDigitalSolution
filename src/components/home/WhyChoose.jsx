import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';
import { whyChoose } from '../../data/site';

export default function WhyChoose() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Why us" title="Why Choose PN Digital Solution?" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.07}>
              <div className="glass h-full p-6 transition hover:border-brand-purple/50">
                <w.icon className="mb-3 text-brand-link" size={26} />
                <h3 className="font-bold">{w.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
