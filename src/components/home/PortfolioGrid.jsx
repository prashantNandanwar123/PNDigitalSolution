import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';
import { projects } from '../../data/projects';

function Mockup({ p }) {
  return (
    <div className={`relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${p.color}`}>
      <div className="absolute inset-x-6 top-5 rounded-lg bg-white/15 p-2 backdrop-blur"><div className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/70" /><i className="h-1.5 w-1.5 rounded-full bg-white/70" /><i className="h-1.5 w-1.5 rounded-full bg-white/70" /></div><div className="mt-3 space-y-1.5"><div className="h-2 w-2/3 rounded bg-slate-1000" /><div className="h-2 w-1/2 rounded bg-white/30" /><div className="h-8 rounded bg-white/20" /></div></div>
      <p.icon size={40} className="absolute bottom-4 right-5 text-white/80" />
      <span className="absolute left-3 top-1.5 rounded bg-black/40 px-2 py-0.5 text-[10px] font-semibold text-white">DEMO PROJECT</span>
    </div>
  );
}

export default function PortfolioGrid({ title = 'Our Portfolio / Projects', showAll = false }) {
  const [sel, setSel] = useState(null);
  return (
    <section className="section">
      <div className="container-x">
        {title && <SectionHeading eyebrow="Portfolio" title={title} subtitle="Demo projects showing what we can build. Real client work will be added here." />}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.07}>
              <article className="glass flex h-full flex-col p-4 transition hover:-translate-y-1 hover:border-brand-cyan/50">
                <Mockup p={p} />
                <div className="flex flex-1 flex-col p-2 pt-4">
                  <p className="text-xs font-semibold text-brand-link">{p.category}</p>
                  <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{p.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">{p.tech.map((t) => <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs">{t}</span>)}</div>
                  <button onClick={() => setSel(p)} className="btn-ghost mt-4 !py-2">View Project</button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {!showAll && <div className="mt-10 text-center"><Link to="/portfolio" className="btn-ghost">See Full Portfolio</Link></div>}
      </div>
      {sel && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4" onClick={() => setSel(null)} role="dialog" aria-modal="true" aria-label={sel.title}>
          <div className="glass relative max-h-[90vh] w-full max-w-lg overflow-auto !bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSel(null)} aria-label="Close" className="absolute right-4 top-4 text-slate-600 hover:text-slate-900"><X /></button>
            <Mockup p={sel} />
            <h3 className="mt-4 text-xl font-bold">{sel.title}</h3>
            <p className="text-sm text-brand-link">{sel.category}</p>
            <p className="mt-3 text-slate-600">{sel.desc}</p>
            <p className="mt-3 text-sm text-slate-500">This is a demo project used to showcase capability. Full case studies will be added once client projects are published.</p>
            <Link to="/contact" className="btn-primary mt-5">Discuss a Similar Project</Link>
          </div>
        </div>
      )}
    </section>
  );
}
