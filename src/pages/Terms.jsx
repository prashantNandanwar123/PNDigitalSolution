import LegalPage from '../components/common/LegalPage';
export default function Terms() {
  return <LegalPage title="Terms & Conditions" path="/terms-and-conditions" sections={[
    ['Use of this website', 'The content on this website is for general information about PN Digital Solution and its services.'],
    ['Quotations and projects', 'Project scope, timelines and fees are agreed in writing before work begins. Quotations are valid for the period stated in them.'],
    ['Intellectual property', 'Website content and branding belong to PN Digital Solution. Ownership of project deliverables is defined in the project agreement.'],
    ['Limitation of liability', 'We make reasonable efforts to keep information accurate but provide this website without warranties. [ADD LEGAL TERMS]'],
  ]} />;
}
