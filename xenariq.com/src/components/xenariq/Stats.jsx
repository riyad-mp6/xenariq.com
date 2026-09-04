import { useEffect, useState } from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const stats = [
  { target: 50, suffix: '+', label: 'Projects Completed' },
  { target: 500, suffix: 'K+', label: 'Impressions Generated' },
  { target: 300, suffix: '%', label: 'Avg. Growth Achieved' },
  { target: 4.9, suffix: '', label: '/5 Stars', decimals: 1 },
];

function CountUp({ target, suffix, decimals = 0, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,87,255,0.15), transparent 60%)' }}
      />

      <div
        ref={ref}
        className={`max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {stats.map((s, i) => (
          <div key={i} className={`text-center ${i > 0 ? 'md:border-l md:border-white/10' : ''}`}>
            <div className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-2">
              <CountUp target={s.target} suffix={s.suffix} decimals={s.decimals} active={visible} />
            </div>
            <div className="text-sm text-white/40 font-body">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="absolute top-8 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        05
      </div>
    </section>
  );
}