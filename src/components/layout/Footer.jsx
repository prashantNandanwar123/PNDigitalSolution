import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Facebook, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { site, whatsappLink } from '../../data/site';

const quick = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['Contact', '/contact']];
const svc = [['Website Development', 'website-development'], ['Software Development', 'custom-software-development'], ['AI Automation', 'ai-automation-solutions'], ['Fintech Solutions', 'fintech-solutions'], ['Digital Marketing', 'digital-marketing']];

export default function Footer() {
  const social = [[Linkedin, site.social.linkedin, 'LinkedIn'], [Instagram, site.social.instagram, 'Instagram'], [Facebook, site.social.facebook, 'Facebook'], [MessageCircle, whatsappLink(), 'WhatsApp']];
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3"><img src="/images/logo.png" alt="" loading="lazy" className="h-10 w-10 rounded-full bg-white" /><span className="text-lg font-extrabold text-slate-900">{site.name}</span></div>
          <p className="mt-4 text-sm text-slate-600">{site.tagline}</p>
          <div className="mt-5 flex gap-3">
            {social.map(([Icon, href, label]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:border-brand-cyan hover:text-slate-900"><Icon size={18} /></a>
            ))}
          </div>
        </div>
        <div><h3 className="mb-4 font-bold">Quick Links</h3><ul className="space-y-2 text-sm">{quick.map(([l, t]) => <li key={t}><Link className="hover:text-slate-900" to={t}>{l}</Link></li>)}</ul></div>
        <div><h3 className="mb-4 font-bold">Our Services</h3><ul className="space-y-2 text-sm">{svc.map(([l, s]) => <li key={s}><Link className="hover:text-slate-900" to={`/services/${s}`}>{l}</Link></li>)}</ul></div>
        <div><h3 className="mb-4 font-bold">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-brand-link" />{site.email}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-brand-link" />{site.phone}</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-link" />{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-5"><Link className="hover:text-slate-900" to="/privacy-policy">Privacy Policy</Link><Link className="hover:text-slate-900" to="/terms-and-conditions">Terms & Conditions</Link></div>
        </div>
      </div>
    </footer>
  );
}
