import { useRef } from 'react';
import { useInView } from 'framer-motion';
import useCountUp from '../../hooks/useCountUp';

function Counter({ to, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const n = useCountUp(to, inView);
  return (
    <div ref={ref} className="glass p-6 text-center">
      <div className="text-4xl font-extrabold text-slate-900">{n}{suffix}</div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}

// Figures reflect what is listed on this site (not business achievements). Replace with verified stats when available.
export default function Counters() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Counter to={6} label="Service categories" />
        <Counter to={24} suffix="+" label="Solution types" />
        <Counter to={5} label="Step delivery process" />
        <Counter to={20} suffix="+" label="Technologies" />
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">Demo figures based on our service list. Replace with verified company stats.</p>
    </div>
  );
}
