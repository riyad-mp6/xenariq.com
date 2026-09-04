import { useEffect, useState } from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import AboutDashboard from './AboutDashboard';

const geist = { fontFamily: "'Geist', system-ui, sans-serif" };
const dm = { fontFamily: "'DM Sans', sans-serif" };

const statsData = [
  { value: 50,  suffix: '+',  label: 'Projects' },
  { value: 500, suffix: 'K+', label: 'Impressions' },
  { value: 300, suffix: '%',  label: 'Avg Growth' },
  { value: 4.9, suffix: '★',  label: 'Rating', decimals: 1 },
];

function StatPill({ stat, index, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = stat.value / (1600 / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= stat.value) { setCount(stat.value); clearInterval(t); }
      else setCount(start);
    }, 16);
    return () => clearInterval(t);
  }, [active, stat.value]);

  return (
    <div
      className="transition-all duration-500"
      style={{
        background: '#111111',
        border: '1px solid rgba(0,87,255,0.25)',
        borderRadius: 10, padding: '12px 16px',
        transitionDelay: `${index * 150}ms`,
        opacity: active ? 1 : 0,
        transform: active ? 'translateY(0)' : 'translateY(12px)',
        cursor: 'default',
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#0057FF'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(0,87,255,0.25)'}
    >
      <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff' }}>
        {stat.decimals ? count.toFixed(1) : Math.floor(count)}{stat.suffix}
      </div>
      <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
        {stat.label}
      </div>
    </div>
  );
}

function ContentBlock({ headline, children, index }) {
  const [ref, visible] = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${index * 200}ms`,
      }}
    >
      <div style={{ ...geist, fontWeight: 700, fontSize: 24, color: '#0057FF', marginBottom: 12, lineHeight: 1.2 }}>
        {headline}
      </div>
      {children}
    </div>
  );
}

export default function About() {
  const [headRef, headVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();
  const [vizRef, vizVisible] = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-[55%_45%] gap-16 items-center">

          {/* LEFT — text content */}
          <div>
            {/* Section label + heading */}
            <div
              ref={headRef}
              className="transition-all duration-1000 mb-10"
              style={{ opacity: headVisible ? 1 : 0, transform: headVisible ? 'translateY(0)' : 'translateY(20px)' }}
            >
              <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 14 }}>
                About Xenariq
              </div>
              <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#fff' }}>
                The Thinking<br />
                <span className="italic">Behind The Growth.</span>
              </h2>
            </div>

            {/* Three sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

              <ContentBlock headline="01. WHAT WE BELIEVE" index={0}>
                <p style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
                  Marketing should be more than visibility and engagement. We believe every strategy should contribute to a larger goal—helping businesses grow, strengthen their brand, and create lasting value.
                </p>
              </ContentBlock>

              <ContentBlock headline="02. HOW WE OPERATE." index={1}>
                <p style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
                  Our process combines research, strategy, execution, and continuous optimization. By focusing on data and informed decision-making, we create marketing systems designed for sustainable growth.
                </p>
              </ContentBlock>

              <ContentBlock headline="03. WHY IT MATTERS" index={2}>
                <p style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: 16 }}>
                  A structured approach leads to better decisions, stronger campaigns, and more consistent results. When strategy and execution work together, growth becomes predictable rather than accidental.
                </p>
                <p style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginBottom: 8 }}>
                  Every strategy. Every campaign. Built for:
                </p>
                <div style={{ ...geist, fontWeight: 700, fontSize: 56, color: '#0057FF', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  Yours.
                </div>
              </ContentBlock>

            </div>

            {/* Stats pills */}
            <div ref={statsRef} className="flex flex-wrap gap-3 mt-10">
              {statsData.map((s, i) => (
                <StatPill key={i} stat={s} index={i} active={statsVisible} />
              ))}
            </div>
          </div>

          {/* RIGHT — visual */}
          <div
            ref={vizRef}
            className="transition-all duration-1000 relative pt-8 pb-6"
            style={{ opacity: vizVisible ? 1 : 0, transform: vizVisible ? 'translateX(0)' : 'translateX(40px)' }}
          >
            <AboutDashboard />
          </div>
        </div>
      </div>

      <div className="absolute top-16 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        02
      </div>
    </section>
  );
}