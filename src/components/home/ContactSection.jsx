import SectionHeading from '../common/SectionHeading';
import ContactForm from './ContactForm';

export default function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="container-x max-w-4xl">
        <SectionHeading eyebrow="Get in touch" title="Let's Build Something Amazing Together" subtitle="Tell us about your idea. Our team will help you find the right digital solution." />
        <ContactForm />
      </div>
    </section>
  );
}
