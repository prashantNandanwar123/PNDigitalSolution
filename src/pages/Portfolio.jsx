import useSEO from '../hooks/useSEO';
import PageHero from '../components/common/PageHero';
import PortfolioGrid from '../components/home/PortfolioGrid';
import CTASection from '../components/common/CTASection';

export default function Portfolio() {
  useSEO({ title: 'Portfolio', description: 'Demo projects showcasing PN Digital Solution capabilities in web, software, fintech and AI.', path: '/portfolio' });
  return (<><PageHero title="Our Portfolio" text="Demo projects that show what we can build for you. Client case studies will be added soon." /><PortfolioGrid title="" showAll /><CTASection /></>);
}
