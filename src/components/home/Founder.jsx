import { Quote, ShieldCheck } from 'lucide-react';
import Reveal from '../common/Reveal';
import { founder } from '../../data/site';

export default function Founder() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal className="relative grid items-center gap-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(47,123,255,0.25)] sm:p-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-14 lg:p-14">
          <Quote className="absolute right-8 top-8 hidden text-sky-100 md:block" size={88} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-[340px]">
            <div className="overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-b from-sky-50 to-sky-200/70">
              <img src={founder.photo} alt={`${founder.name}, ${founder.role}`} loading="lazy" width="640" height="640" className="aspect-square w-full object-cover object-top" />
            </div>
            <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-md">
              <i className="h-2 w-2 rounded-full bg-emerald-500" /> Built & tested at PN Digital
            </span>
          </div>
          <div className="relative">
            <span className="inline-block rounded-md bg-sky-100 px-3 py-1 text-xs font-bold text-brand-link">PN DIGITAL SOLUTION</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">Built by Experts, <span className="text-brand-link">for Growing Businesses.</span></h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">“{founder.quote}”</p>
            <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="font-bold text-slate-900">{founder.name}</p><p className="text-sm text-slate-500">{founder.role}</p></div>
              <p className="flex items-center gap-2 rounded-lg border border-dashed border-sky-300 bg-sky-50 px-4 py-2 text-sm font-semibold text-brand-link"><ShieldCheck size={16} /> Built around real business needs</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
