import { Link } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';
import { plans, planRows } from '../../data/site';

export default function Pricing() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Engagement Models" title="Flexible plans for every stage" subtitle="Every project is different. Contact us for pricing or request a custom quotation." />
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className={`glass relative flex h-full flex-col p-7 ${p.popular ? 'border-brand-cyan/60 shadow-glow' : ''}`}>
                {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{p.for}</p>
                <p className="mt-5 text-2xl font-extrabold text-slate-900">Request a Quote</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {planRows.map((r) => (
                    <li key={r[0]} className={`flex items-center gap-2 ${r[p.col] ? '' : '@'}`}>
                      {r[p.col] ? <Check size={16} className="text-brand-link" /> : <Minus size={16} />}{r[0]}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`${p.popular ? 'btn-primary' : 'btn-ghost'} mt-7`}>Get Started</Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-600">Need something different? <Link to="/contact" className="font-semibold text-brand-link hover:underline">Contact us for a custom quotation</Link>.</p>
      </div>
    </section>
  );
}
