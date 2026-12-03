import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { whatsappLink } from '../../data/site';

export default function CTASection({ title = 'Ready to start your project?', text = 'Book a free consultation and get a clear plan for your idea.' }) {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-blue/30 via-white to-brand-purple/30 p-8 text-center sm:p-14">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">Get Free Consultation</Link>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-ghost"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
