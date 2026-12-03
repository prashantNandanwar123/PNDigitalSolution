import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % n), 6000); return () => clearInterval(t); }, [n]);
  const t = testimonials[i];
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <SectionHeading eyebrow="Testimonials" title="What clients can expect" subtitle="Sample testimonials for layout only. They are not real customer feedback." />
        <div className="glass relative p-8 sm:p-10" aria-live="polite">
          <span className="absolute right-6 top-6 rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">SAMPLE / DEMO</span>
          <Quote className="text-brand-purple" size={32} />
          <p className="mt-4 text-lg text-slate-900">{t.quote}</p>
          <p className="mt-5 font-bold">{t.name}</p><p className="text-sm text-slate-600">{t.role}</p>
        </div>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button aria-label="Previous testimonial" onClick={() => setI((i - 1 + n) % n)} className="rounded-full border border-slate-300 p-2 hover:bg-slate-100"><ChevronLeft /></button>
          <div className="flex gap-2">{testimonials.map((_, k) => <button key={k} aria-label={`Show testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? 'w-6 bg-brand-cyan' : 'w-2 bg-slate-300'}`} />)}</div>
          <button aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="rounded-full border border-slate-300 p-2 hover:bg-slate-100"><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}
