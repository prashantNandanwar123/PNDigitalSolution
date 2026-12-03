import useSEO from '../hooks/useSEO';
import PageHero from '../components/common/PageHero';
import About from '../components/home/About';
import Founder from "../components/home/Founder";
import Counters from '../components/home/Counters';
import WhyChoose from '../components/home/WhyChoose';
import Process from '../components/home/Process';
import CTASection from '../components/common/CTASection';

export default function AboutPage() {
  useSEO({ title: 'About Us', description: 'Learn about PN Digital Solution, your complete digital transformation partner for websites, software, AI automation and fintech.', path: '/about' });
  return (
    <>
      <PageHero title="About PN Digital Solution" text="Your complete digital transformation partner. Innovate. Develop. Automate. Grow." />
      <About /><Founder />
      <div className="container-x"><Counters /></div>
      <WhyChoose /><Process /><CTASection />
    </>
  );
}
