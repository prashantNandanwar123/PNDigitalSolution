import SectionHeading from '../common/SectionHeading';
import ServiceCard from '../services/ServiceCard';
import { services } from '../../data/services';

export default function ServicesGrid() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Our Services" title="Everything you need to build, automate and grow" subtitle="Six service areas, one team." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
      </div>
    </section>
  );
}
