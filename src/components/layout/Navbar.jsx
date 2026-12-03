import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navLinks, site } from '../../data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const linkCls = ({ isActive }) => `rounded-full px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:text-slate-900'}`;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-slate-200 bg-white/85 backdrop-blur-lg' : ''}`}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <img src="/images/logo.png" alt="" className="h-10 w-10 rounded-full bg-white object-cover" width="40" height="40" />
          <span className="text-lg font-extrabold text-slate-900">PN Digital <span className="text-brand-link">Solution</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>)}
        </nav>
        <Link to="/contact" className="btn-primary hidden !px-5 !py-2.5 lg:inline-flex">Get Free Consultation</Link>
        <button className="rounded-lg p-2 text-slate-900 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container-x flex flex-col gap-1 pb-6 lg:hidden" aria-label="Mobile">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>)}
          <Link to="/contact" className="btn-primary mt-3">Get Free Consultation</Link>
        </nav>
      )}
    </header>
  );
}
