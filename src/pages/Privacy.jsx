import LegalPage from '../components/common/LegalPage';
export default function Privacy() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy" sections={[
    ['Information we collect', 'When you submit our contact form we collect your name, email, mobile number, company name and project details so we can respond to your enquiry.'],
    ['How we use it', 'We use your information to reply to enquiries, prepare quotations and provide our services. We do not sell your personal information.'],
    ['Data retention and security', 'We keep enquiry data only as long as needed and take reasonable steps to protect it. [ADD RETENTION DETAILS]'],
    ['Your rights', 'You may ask us to access, correct or delete your information by contacting us at the email listed on this website.'],
  ]} />;
}
