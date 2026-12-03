import { Target, Eye, CheckCircle2 } from 'lucide-react';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const points = ['Custom-built, not one-size-fits-all', 'Business strategy plus technology', 'Transparent process and communication', 'Support after launch'];

export default function About() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="glass relative overflow-hidden p-4 shadow-glow">
            <img src="/images/banner.png" alt="PN Digital Solutions: build, automate and scale your business" loading="lazy" className="w-full rounded-xl" />
          </div>
        </Reveal>
        <div>
          <SectionHeading center={false} eyebrow="About PN Digital Solution" title="Your Technology Partner for Digital Growth"
            subtitle="PN Digital Solution helps startups, entrepreneurs, and established businesses transform their ideas into powerful digital products. We combine technology, creativity, and business strategy to deliver scalable digital experiences." />
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal className="glass p-5"><Target className="mb-2 text-brand-link" /><h3 className="font-bold">Our Mission</h3><p className="mt-1 text-sm text-slate-600">To make powerful digital technology accessible and useful for businesses of every size.</p></Reveal>
            <Reveal delay={0.08} className="glass p-5"><Eye className="mb-2 text-brand-purple" /><h3 className="font-bold">Our Vision</h3><p className="mt-1 text-sm text-slate-600">To be the complete digital transformation partner businesses rely on to grow.</p></Reveal>
          </div>
          <ul className="mt-6 space-y-2">
            {points.map((p) => <li key={p} className="flex items-center gap-2 text-sm"><CheckCircle2 size={18} className="text-brand-link" />{p}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
