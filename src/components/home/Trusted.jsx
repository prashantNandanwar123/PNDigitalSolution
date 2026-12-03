import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import { services } from '../../data/services';

export default function Trusted() {
  return (
    <section className="section pt-4">
      <div className="container-x">
        <SectionHeading eyebrow="What we do" title="Trusted Digital Solutions" subtitle="Four core areas to help your business build, automate and grow." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.07}>
              <Link to={`/services/${s.slug}`} className="glass group block h-full p-6 transition hover:-translate-y-1 hover:border-brand-cyan/50">
                <span className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${s.color} p-3 text-white`}><s.icon size={24} /></span>
                <h3 className="text-lg font-bold">{s.title}</h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
