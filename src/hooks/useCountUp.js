import { useEffect, useState } from 'react';
export default function useCountUp(target, active, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf; const start = performance.now();
    const tick = (t) => { const p = Math.min((t - start) / duration, 1); setN(Math.round(target * p)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return n;
}
