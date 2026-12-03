import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Bot, ShieldCheck } from 'lucide-react';

function Float({ className, delay = 0, children }) {
  return (
    <motion.div className={`glass absolute p-3 shadow-glow ${className}`} animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, delay, ease: 'easeInOut' }}>
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const dots = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ id: i, x: (i * 37) % 100, y: (i * 53) % 100, d: 2 + (i % 4), s: 1 + (i % 3) * 0.6 })), []);
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(47,123,255,.28),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(139,92,246,.25),transparent_40%)]" />
      {dots.map((d) => (
        <motion.span key={d.id} className="pointer-events-none absolute rounded-full bg-brand-cyan/70" style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s * 3, height: d.s * 3 }}
          animate={{ opacity: [0.15, 0.8, 0.15] }} transition={{ duration: 3 + d.d, repeat: Infinity, delay: d.id * 0.2 }} />
      ))}
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="glass mb-6 inline-block px-4 py-1.5 text-sm text-brand-link">Innovate. Develop. Automate. Grow.</p>
          <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">Transform Your Business with <span className="gradient-text">Smart Digital Solutions</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600">From powerful websites and custom software to AI automation and fintech innovation, we help businesses build, automate, and scale in the digital world.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">Get Free Consultation <ArrowRight size={18} /></Link>
            <Link to="/services" className="btn-ghost">Explore Our Services</Link>
          </div>
        </div>
        <div className="relative mx-auto h-[400px] w-full max-w-lg sm:h-[460px]" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>
            <circle cx="200" cy="200" r="150" fill="none" stroke="url(#hg)" strokeWidth="1" strokeDasharray="4 8" opacity=".6" />
            <circle cx="200" cy="200" r="100" fill="none" stroke="url(#hg)" strokeWidth="1" opacity=".4" />
            {[[200, 50], [330, 120], [350, 270], [200, 350], [60, 270], [70, 120]].map(([x, y], i) => (
              <g key={i}><line x1="200" y1="200" x2={x} y2={y} stroke="url(#hg)" strokeWidth="1" opacity=".5" /><circle cx={x} cy={y} r="6" fill="#38bdf8" /></g>
            ))}
            <circle cx="200" cy="200" r="46" fill="url(#hg)" opacity=".9" />
            <text x="200" y="212" textAnchor="middle" fontSize="32" fontWeight="800" fill="#fff">PN</text>
          </svg>
          <Float className="left-0 top-6" delay={0}><div className="flex items-center gap-2 text-sm text-slate-900"><TrendingUp className="text-emerald-400" size={18} /> Growth dashboard</div><div className="mt-2 flex h-10 items-end gap-1">{[30, 50, 40, 70, 60, 90].map((h, i) => <span key={i} className="w-3 rounded-sm bg-gradient-to-t from-brand-blue to-brand-cyan" style={{ height: `${h}%` }} />)}</div></Float>
          <Float className="right-0 top-24" delay={1}><div className="flex items-center gap-2 text-sm text-slate-900"><Bot className="text-brand-purple" size={18} /> AI assistant online</div></Float>
          <Float className="bottom-10 left-6" delay={2}><div className="flex items-center gap-2 text-sm text-slate-900"><ShieldCheck className="text-brand-link" size={18} /> Secure payments</div></Float>
        </div>
      </div>
    </section>
  );
}
