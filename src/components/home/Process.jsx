import { useState } from 'react';
import SectionHeading from '../common/SectionHeading';
import { processSteps } from '../../data/site';

export default function Process() {
  const [a, setA] = useState(0);
  const cur = processSteps[a];
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="How we work" title="Our Working Process" subtitle="Select a step to see what happens." />
        <ol className="relative flex flex-col gap-4 lg:flex-row lg:gap-0">
          <div className="absolute bottom-6 left-6 top-6 w-px bg-slate-100 lg:inset-x-6 lg:bottom-auto lg:top-6 lg:h-px lg:w-auto" aria-hidden="true" />
          {processSteps.map((s, i) => (
            <li key={s.n} className="relative flex-1">
              <button onClick={() => setA(i)} aria-current={a === i} className="flex w-full items-center gap-4 text-left lg:flex-col lg:text-center">
                <span className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition ${i <= a ? 'border-transparent bg-gradient-to-br from-brand-blue to-brand-purple text-white shadow-glow' : 'border-slate-300 bg-slate-50 text-slate-600'}`}>{s.n}</span>
                <span><span className={`block font-bold ${a === i ? 'text-slate-900' : 'text-slate-600'}`}>{s.title}</span><span className="mt-1 block text-xs text-slate-500 lg:px-3">{s.text}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="glass mt-10 flex items-start gap-4 p-6" aria-live="polite">
          <cur.icon className="mt-1 shrink-0 text-brand-link" size={28} />
          <div><h3 className="text-xl font-bold">{cur.n}. {cur.title}</h3><p className="mt-1 text-slate-600">{cur.detail}</p></div>
        </div>
      </div>
    </section>
  );
}
