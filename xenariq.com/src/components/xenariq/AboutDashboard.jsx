import { useState } from 'react';

const geist = { fontFamily: "'Geist', system-ui, sans-serif" };
const dm = { fontFamily: "'DM Sans', sans-serif" };

const glass = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(0,87,255,0.25)',
  borderRadius: 14,
  backdropFilter: 'blur(20px)',
  padding: '16px 20px',
};

const bars = [
  { h: '40%', op: 0.35, label: 'MON' },
  { h: '65%', op: 0.55, label: 'TUE' },
  { h: '50%', op: 0.40, label: 'WED' },
  { h: '85%', op: 1.00, label: 'THU' },
  { h: '70%', op: 0.65, label: 'FRI' },
];

const metrics = [
  { label: 'Revenue Growth', value: '↑ 127%' },
  { label: 'Lead Generation', value: '↑ 84%' },
  { label: 'ROAS', value: '4.2x' },
];

const igStats = [
  { label: 'Followers', value: '24.8K ↑12%' },
  { label: 'Reach', value: '180K  ↑34%' },
  { label: 'Engagement', value: '6.4%  ↑ 9%' },
];

const sparkline = [30, 50, 40, 70, 60];

export default function AboutDashboard() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative"
      style={{ minHeight: 520 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Orb */}
      <div style={{
        position: 'absolute', width: 280, height: 280,
        background: '#0057FF', filter: 'blur(110px)', opacity: 0.12,
        borderRadius: '50%', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Floating badge */}
      <div style={{
        position: 'absolute', top: -12, right: 0, zIndex: 30,
        background: '#0057FF', color: '#fff', ...geist, fontWeight: 700, fontSize: 12,
        borderRadius: 999, padding: '6px 12px',
        transform: `rotate(3deg) ${hovered ? 'scale(1.04)' : 'scale(1)'}`,
        transition: 'transform 0.4s ease',
        animation: 'float 6s ease-in-out infinite',
        whiteSpace: 'nowrap',
      }}>
        ↑ 312% Growth Achieved
      </div>

      {/* CARD 1 — Campaign Performance */}
      <div style={{
        ...glass, position: 'relative', zIndex: 10, marginBottom: 12,
        transform: hovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.4s ease',
        animation: 'float 6s ease-in-out infinite',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', ...dm }}>Campaign Performance</span>
          <span style={{ fontSize: 11, color: '#0057FF', ...geist, fontWeight: 700 }}>+85% this week</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 72, marginBottom: 8 }}>
          {bars.map((b, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
              <div style={{ width: 6, height: b.h, background: '#0057FF', opacity: b.op, borderRadius: '3px 3px 0 0' }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {bars.map((b, i) => (
            <span key={i} style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'rgba(255,255,255,0.35)', ...dm }}>{b.label}</span>
          ))}
        </div>
      </div>

      {/* Cards 2 & 3 side by side */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>

        {/* CARD 3 — Instagram Insights (left) */}
        <div style={{
          ...glass, flex: 1,
          transform: hovered ? 'scale(1.02) translateY(-2px)' : 'scale(1)',
          transition: 'transform 0.4s ease',
          animation: 'float 7s ease-in-out infinite',
          animationDelay: '0.5s',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.12em', ...dm }}>Instagram</span>
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>◉</span>
          </div>
          {igStats.map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', ...dm }}>{r.label}</span>
              <span style={{ fontSize: 11, color: '#0057FF', ...geist, fontWeight: 700 }}>{r.value}</span>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 24, marginTop: 8 }}>
            {sparkline.map((h, i) => (
              <div key={i} style={{ width: 4, height: `${h}%`, background: 'rgba(0,87,255,0.6)', borderRadius: 2 }} />
            ))}
          </div>
        </div>

        {/* CARD 2 — Growth Metrics (right) */}
        <div style={{
          ...glass, flex: 1,
          transform: hovered ? 'scale(1.02) translateY(-4px)' : 'scale(1)',
          transition: 'transform 0.4s ease',
          animation: 'float-slow 8s ease-in-out infinite',
          animationDelay: '1s',
        }}>
          <div style={{ fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.12em', ...dm, marginBottom: 12 }}>
            Growth Metrics
          </div>
          {metrics.map((m, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', ...dm }}>{m.label}</span>
                <span style={{ fontSize: 13, color: '#0057FF', ...geist, fontWeight: 700 }}>{m.value}</span>
              </div>
              {i < metrics.length - 1 && <div style={{ height: 1, background: 'rgba(255,255,255,0.08)' }} />}
            </div>
          ))}
        </div>
      </div>

      {/* CARD 4 — Active Ads */}
      <div style={{
        ...glass,
        transform: `rotate(-1.5deg) ${hovered ? 'scale(1.02)' : 'scale(1)'}`,
        transition: 'transform 0.4s ease',
        animation: 'float 6s ease-in-out infinite',
        animationDelay: '2s',
        position: 'relative', zIndex: 10,
      }}>
        <div style={{ fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.12em', ...dm, marginBottom: 10 }}>
          Active Ads
        </div>
        {[
          { tag: 'Meta', tagBg: 'rgba(0,87,255,0.15)', tagColor: '#0057FF', name: 'Summer Campaign' },
          { tag: 'Google', tagBg: 'rgba(0,255,136,0.1)', tagColor: '#00FF88', name: 'Brand Search' },
        ].map((ad, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: i === 0 ? 8 : 0 }}>
            <span style={{ fontSize: 10, background: ad.tagBg, color: ad.tagColor, borderRadius: 4, padding: '2px 6px', ...geist, fontWeight: 700 }}>
              {ad.tag}
            </span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', ...dm, flex: 1 }}>{ad.name}</span>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00FF88', flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', ...dm }}>Live</span>
          </div>
        ))}
        <div style={{ marginTop: 10, fontSize: 10, color: 'rgba(255,255,255,0.45)', ...dm }}>
          2 campaigns · $1,240 spent · 4.1x ROAS
        </div>
      </div>

      {/* Status bar */}
      <div style={{
        position: 'absolute', bottom: -16, left: -8, zIndex: 25,
        background: '#111', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 10, padding: '7px 12px',
        display: 'flex', alignItems: 'center', gap: 7,
        animation: 'float 7s ease-in-out infinite',
        animationDelay: '1.5s',
      }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00FF88', flexShrink: 0 }} />
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', ...dm, whiteSpace: 'nowrap' }}>All Campaigns Live</span>
      </div>
    </div>
  );
}