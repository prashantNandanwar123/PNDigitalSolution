import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function ServiceCard({ s, i = 0 }) {
  return (
    <Reveal delay={(i % 3) * 0.07} className="h-full">
      <div className="glass group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand-cyan/50 hover:shadow-glow">
        <span className={`mb-5 inline-flex w-fit rounded-xl bg-gradient-to-br ${s.color} p-3 text-white transition group-hover:scale-110`}><s.icon size={26} /></span>
        <h3 className="text-xl font-bold">{s.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{s.short}</p>
        <ul className="mt-4 space-y-1.5 text-sm">{s.items.map((it) => <li key={it} className="flex items-center gap-2"><Check size={15} className="text-brand-link" />{it}</li>)}</ul>
        <Link to={`/services/${s.slug}`} className="mt-6 inline-flex items-center gap-2 pt-2 text-sm font-semibold text-brand-link transition group-hover:gap-3">Explore Service <ArrowRight size={16} /></Link>
      </div>
    </Reveal>
  );
}
