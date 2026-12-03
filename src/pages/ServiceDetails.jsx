import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';
import CTASection from '../components/common/CTASection';
import { services } from '../data/services';
import { processSteps } from '../data/site';
import NotFound from './NotFound';

export default function ServiceDetails() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  useSEO({ title: s?.title || 'Service', description: s?.overview || 'Service details', path: `/services/${slug}` });
  if (!s) return <NotFound />;
  return (
    <>
      <PageHero title={s.title} text={s.short} />
      <section className="pb-10">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2"><h2 className="text-2xl font-bold">Overview</h2><p className="mt-3 text-lg leading-relaxed text-slate-600">{s.overview}</p>
            <h2 className="mt-10 text-2xl font-bold">What we deliver</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">{s.items.map((i) => <div key={i} className="glass flex items-center gap-3 p-4"><s.icon className="text-brand-link" size={20} />{i}</div>)}</div>
            <h2 className="mt-10 text-2xl font-bold">Benefits</h2>
            <ul className="mt-4 space-y-3">{s.benefits.map((b) => <li key={b} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-brand-link" size={18} />{b}</li>)}</ul>
          </Reveal>
          <aside className="glass h-fit p-6">
            <h3 className="font-bold">Other services</h3>
            <ul className="mt-3 space-y-2 text-sm">{services.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link className="text-slate-600 hover:text-brand-link" to={`/services/${x.slug}`}>{x.title}</Link></li>)}</ul>
            <Link to={`/contact?service=${s.slug}`} className="btn-primary mt-6 w-full">Request this service</Link>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading title="How we deliver" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{processSteps.map((p, i) => <Reveal key={p.n} delay={i * 0.05} className="glass p-5"><span className="text-sm font-bold text-brand-link">{p.n}</span><h3 className="mt-1 font-bold">{p.title}</h3><p className="mt-1 text-xs text-slate-600">{p.text}</p></Reveal>)}</div>
        </div>
      </section>
      <CTASection title={`Need ${s.title.toLowerCase()}?`} />
    </>
  );
}
