import { Link } from 'react-router-dom';
import { Bot, Check } from 'lucide-react';
import Reveal from '../common/Reveal';
import { expectations, assurances } from '../../data/expect';
import { openChat } from '../../utils/chat';

export default function WhatToExpect() {
  return (
    <section className="section" id="what-to-expect">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="mb-3 text-sm font-semibold text-brand-link">Our commitment</p>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">What clients can expect</h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              From the first call to long after launch, here is what working with us looks like at every stage of your project.
            </p>
            <ul className="mt-6 space-y-3">
              {assurances.map((a) => (
                <li key={a} className="flex items-start gap-3 text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check size={13} strokeWidth={3} /></span>
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">Book a free consultation</Link>
              <button onClick={() => openChat({ quote: true })} className="btn-ghost"><Bot size={18} /> Ask our AI assistant</button>
            </div>
          </Reveal>
        </div>

        <ol className="relative space-y-4">
          <span className="absolute bottom-8 left-[1.65rem] top-8 w-px bg-slate-200" aria-hidden="true" />
          {expectations.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.05}>
              <li className="glass relative flex gap-4 p-5 sm:p-6">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple text-white shadow-glow">
                  <e.icon size={22} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">{e.stage}</p>
                  <h3 className="mt-0.5 text-lg font-bold">{e.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.text}</p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="What you get">
                    {e.gets.map((g) => <li key={g} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{g}</li>)}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
