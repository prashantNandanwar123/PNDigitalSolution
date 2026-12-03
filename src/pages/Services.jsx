import useSEO from '../hooks/useSEO';
import PageHero from '../components/common/PageHero';
import ServiceCard from '../components/services/ServiceCard';
import CTASection from '../components/common/CTASection';
import { services } from '../data/services';

export default function Services() {
  useSEO({ title: 'Services', description: 'Website development, custom software, AI automation, fintech, digital marketing and UI/UX branding from PN Digital Solution.', path: '/services' });
  return (
    <>
      <PageHero title="Our Services" text="Complete digital services to build, automate and grow your business." />
      <section className="pb-10"><div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div></section>
      <CTASection />
    </>
  );
}
