import useSEO from '../hooks/useSEO';
import PageHero from '../components/common/PageHero';
import BusinessSolutions from '../components/home/BusinessSolutions';
import Pricing from '../components/home/Pricing';
import CTASection from '../components/common/CTASection';

export default function Solutions() {
  useSEO({ title: 'Business Solutions', description: 'CRM, HRMS, ERP, AI lead generation, fintech and automation products for growing businesses.', path: '/solutions' });
  return (<><PageHero title="Business Solutions" text="Ready-to-customise digital products for growing businesses." /><BusinessSolutions cta={false} /><Pricing /><CTASection /></>);
}
