import { useEffect, useState } from 'react';
import MagneticButton from './MagneticButton';
import { WHATSAPP_URL, EMAIL_URL, syne, fira, dm } from './constants';

const headlineLines = [
  ['Get', 'More'],
  ['Qualified', 'Leads.'],
  ['Stop', 'Wasting'],
  ['Money', 'on', 'Ads.'],
];

export default function LeadGenHero() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 1500);
    return () => clearTimeout(t);
  }, []);

  let wordIdx = 0;

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 40px 60px', position: 'relative', overflow: 'hidden', maxWidth: 1280, margin: '0 auto', width: '100%' }}>
      <div style={{ position: 'absolute', top: '25%', right: '8%', width: 280, height: 280, background: '#0057FF', filter: 'blur(110px)', opacity: 0.12, borderRadius: '50%', pointerEvents: 'none' }} />

      <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 40, alignItems: 'center', width: '100%' }}>
        {/* LEFT */}
        <div>
          <div style={{ ...dm, fontSize: 11, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.25em', marginBottom: 24, opacity: active ? 1 : 0, transition: 'opacity 0.8s ease' }}>
            FOR REMODELING · HVAC · ROOFING · REAL ESTATE
          </div>

          <h1 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(44px,7vw,80px)', lineHeight: 0.95, letterSpacing: '-0.03em', margin: '0 0 28px' }}>
            {headlineLines.map((line, li) => (
              <div key={li} style={{ display: 'block' }}>
                {line.map((word) => {
                  const i = wordIdx++;
                  return (
                    <span key={i} style={{ display: 'inline-block', marginRight: '0.2em', opacity: active ? 1 : 0, transform: active ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.6s ease', transitionDelay: `${0.2 + i * 0.15}s` }}>
                      {word}
                    </span>
                  );
                })}
              </div>
            ))}
          </h1>

          <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: 520, margin: '0 0 36px', opacity: active ? 1 : 0, transform: active ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease', transitionDelay: '1.6s' }}>
            Most local businesses don't have a lead problem. They have an offer and marketing problem. We'll show you how to fix it — free.
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 28, opacity: active ? 1 : 0, transform: active ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease', transitionDelay: '1.9s' }}>
            <MagneticButton href={WHATSAPP_URL} target="_blank" className="btn-liquid" style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 32px', ...syne, fontWeight: 700, fontSize: 15, boxShadow: '0 0 30px rgba(0,87,255,0.3)' }}>
              📲 Book a Call on WhatsApp
            </MagneticButton>
            <MagneticButton href={EMAIL_URL} className="btn-liquid" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 100, padding: '16px 32px', ...syne, fontWeight: 700, fontSize: 15 }}>
              ✉️ Email to Book a Call
            </MagneticButton>
          </div>

          <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)', opacity: active ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '2.2s' }}>
            ★★★★★  Trusted by 50+ brands · 500K+ reach generated · 4.9/5 rated
          </div>
        </div>

        {/* RIGHT — Visual stack */}
        <div className="hero-visual" style={{ position: 'relative', height: 480, opacity: active ? 1 : 0, transition: 'opacity 1s ease', transitionDelay: '1.5s' }}>
          {/* Card A */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 40, animation: 'floatA 6s ease-in-out infinite', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 14, backdropFilter: 'blur(20px)', padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>LEAD FUNNEL PERFORMANCE</span>
              <span style={{ ...syne, fontWeight: 700, fontSize: 11, color: '#0057FF' }}>+312% Leads</span>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80, marginBottom: 8 }}>
              {[{h:30,o:0.3},{h:50,o:0.5},{h:45,o:0.4},{h:80,o:1},{h:65,o:0.6}].map((b,i) => (
                <div key={i} style={{ width: 6, height: `${b.h}%`, background: '#0057FF', opacity: b.o, borderRadius: '3px 3px 0 0' }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, ...dm, fontSize: 9, color: 'rgba(255,255,255,0.35)' }}>
              {['WK1','WK2','WK3','WK4','WK5'].map((w,i) => (<span key={i} style={{ width: 6, textAlign: 'center' }}>{w}</span>))}
            </div>
          </div>

          {/* Card B */}
          <div style={{ position: 'absolute', top: 140, right: 0, width: 240, animation: 'floatB 7s ease-in-out infinite', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 14, backdropFilter: 'blur(20px)', padding: '16px 20px' }}>
            <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>CONVERSION METRICS</div>
            {[['Cost Per Lead','↓ 64%'],['Lead Quality','↑ 89%'],['Booked Calls','4.8x']].map(([l,v],i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{l}</span>
                <span style={{ ...syne, fontWeight: 700, fontSize: 13, color: '#0057FF' }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Card C */}
          <div style={{ position: 'absolute', bottom: 50, left: 0, width: 260, animation: 'floatC 8s ease-in-out infinite', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 14, backdropFilter: 'blur(20px)', padding: '16px 20px' }}>
            <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>ACTIVE CAMPAIGNS</div>
            {[['Meta','Roofing Leads'],['Google','HVAC Local'],['Meta','Remodel Ready']].map(([p,n],i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
                <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}><span style={{ color: '#0057FF', fontWeight: 500 }}>[{p}]</span> {n}</span>
                <span style={{ ...dm, fontSize: 10, color: '#00FF88' }}>🟢 Live</span>
              </div>
            ))}
            <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.45)', marginTop: 8 }}>3 campaigns · 4.3x avg ROAS</div>
          </div>

          {/* Floating badge */}
          <div style={{ position: 'absolute', top: -12, right: 20, background: '#0057FF', color: '#fff', borderRadius: 100, padding: '8px 16px', ...syne, fontWeight: 700, fontSize: 12, transform: 'rotate(3deg)', boxShadow: '0 0 30px rgba(0,87,255,0.4)', zIndex: 5 }}>
            ↑ 89% More Qualified Leads
          </div>

          {/* Status dot */}
          <div style={{ position: 'absolute', bottom: 0, left: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00FF88', boxShadow: '0 0 10px #00FF88' }} />
            <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>All Systems Active</span>
          </div>
        </div>
      </div>
    </section>
  );
}