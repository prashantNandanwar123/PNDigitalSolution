import useSEO from '../hooks/useSEO';
import { site } from '../data/site';
import Hero from '../components/home/Hero';
import Trusted from '../components/home/Trusted';
import About from '../components/home/About';
import Founder from "../components/home/Founder";
import Counters from '../components/home/Counters';
import ServicesGrid from '../components/home/ServicesGrid';
import WhyChoose from '../components/home/WhyChoose';
import TechStack from '../components/home/TechStack';
import PortfolioGrid from '../components/home/PortfolioGrid';
import Process from '../components/home/Process';
import BusinessSolutions from '../components/home/BusinessSolutions';
import Pricing from '../components/home/Pricing';
import WhatToExpect from '../components/home/WhatToExpect';
import FAQ from '../components/home/FAQ';
import ContactSection from '../components/home/ContactSection';

const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, slogan: site.tagline, url: site.url, logo: `${site.url}/images/logo.png` };

export default function Home() {
  useSEO({ title: '', description: 'PN Digital Solution: websites, custom software, AI automation, fintech and digital marketing to help your business build, automate and scale.', path: '/', jsonLd });
  return (
    <>
      <Hero /><Trusted /><About /><Founder />
      <div className="container-x"><Counters /></div>
      <ServicesGrid /><WhyChoose /><TechStack /><PortfolioGrid /><Process /><BusinessSolutions /><Pricing /><WhatToExpect /><FAQ /><ContactSection />
    </>
  );
}
