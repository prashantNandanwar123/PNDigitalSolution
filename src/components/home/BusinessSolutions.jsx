import { Link } from 'react-router-dom';
import { Boxes } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';
import { businessSolutions } from '../../data/site';

export default function BusinessSolutions({ cta = true }) {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Business Solutions" title="Smart Digital Products for Growing Businesses" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessSolutions.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 0.07}>
              <div className="glass flex h-full gap-4 p-6 transition hover:border-brand-cyan/50">
                <Boxes className="shrink-0 text-brand-purple" />
                <div><h3 className="font-bold">{b.title}</h3><p className="mt-1 text-sm text-slate-600">{b.text}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        {cta && <div className="mt-10 text-center"><Link to="/solutions" className="btn-primary">Explore Business Solutions</Link></div>}
      </div>
    </section>
  );
}
