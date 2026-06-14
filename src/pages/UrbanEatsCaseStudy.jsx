import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

// ── Custom Cursor ──────────────────────────────────────────────
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    const move = (e) => {
      if (dot.current) {dot.current.style.left = e.clientX + 'px';dot.current.style.top = e.clientY + 'px';}
      if (ring.current) {ring.current.style.left = e.clientX + 'px';ring.current.style.top = e.clientY + 'px';}
    };
    const over = (e) => {if (e.target.closest('a,button,[data-hover]')) setHovered(true);};
    const out = () => setHovered(false);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => {document.removeEventListener('mousemove', move);document.removeEventListener('mouseover', over);document.removeEventListener('mouseout', out);};
  }, []);
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;
  return (
    <>
      <div ref={dot} style={{ position: 'fixed', width: 8, height: 8, background: '#fff', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9999, transition: 'width .15s,height .15s' }} />
      <div ref={ring} style={{ position: 'fixed', width: hovered ? 40 : 28, height: hovered ? 40 : 28, border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9998, transition: 'width .3s,height .3s', mixBlendMode: 'difference' }} />
    </>);

}

// ── Scroll Reveal ──────────────────────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {if (e.isIntersecting) {setVisible(true);obs.disconnect();}}, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── Count Up ──────────────────────────────────────────────────
function CountUp({ target, suffix = '', prefix = '', decimals = 0, active }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (1600 / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) {setVal(target);clearInterval(t);} else
      setVal(start);
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  const display = decimals ? val.toFixed(decimals) : Math.floor(val);
  return <>{prefix}{display}{suffix}</>;
}

// ── Progress Bar ──────────────────────────────────────────────
function ProgressBar({ pct, color, active }) {
  return (
    <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', marginTop: 8 }}>
      <div style={{ height: '100%', borderRadius: 2, background: color, width: active ? `${pct}%` : '0%', transition: 'width 1.2s ease' }} />
    </div>);

}

const geist = { fontFamily: "'Geist','DM Sans',system-ui,sans-serif" };
const dm = { fontFamily: "'DM Sans',sans-serif" };
const glass = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20 };
const orange = '#FF6B35';

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

function Pill({ children, blue, green, orange: isOrange, sm }) {
  const bg = blue ? 'rgba(0,87,255,0.12)' : green ? 'rgba(0,255,136,0.12)' : isOrange ? 'rgba(255,107,53,0.12)' : 'rgba(255,255,255,0.06)';
  const color = blue ? '#0057FF' : green ? '#00FF88' : isOrange ? orange : 'rgba(255,255,255,0.75)';
  const border = blue ? '1px solid rgba(0,87,255,0.4)' : green ? '1px solid rgba(0,255,136,0.3)' : isOrange ? `1px solid ${orange}60` : '1px solid rgba(255,255,255,0.1)';
  return (
    <span style={{ background: bg, color, border, borderRadius: 100, padding: sm ? '5px 12px' : '6px 16px', fontSize: sm ? 11 : 13, ...dm, whiteSpace: 'nowrap', display: 'inline-block' }}>
      {children}
    </span>);

}

export default function UrbanEatsCaseStudy() {
  const [heroActive, setHeroActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroActive(true), 300);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => {clearTimeout(t);window.removeEventListener('scroll', onScroll);};
  }, []);

  const [overviewRef, overviewVisible] = useReveal();
  const [challengeRef, challengeVisible] = useReveal();
  const [researchRef, researchVisible] = useReveal();
  const [strategyRef, strategyVisible] = useReveal();
  const [execRef, execVisible] = useReveal();
  const [galleryRef, galleryVisible] = useReveal();
  const [resultsRef, resultsVisible] = useReveal();
  const [insightsRef, insightsVisible] = useReveal();
  const [testRef, testVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  return (
    <div className="film-grain" style={{ background: '#080808', minHeight: '100vh', color: '#fff', cursor: 'none' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap');
        html{scroll-behavior:smooth;scrollbar-width:none}
        html::-webkit-scrollbar{display:none}
        *{cursor:none!important;box-sizing:border-box}
        @keyframes floatA{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
        @keyframes floatC{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .hover-card{transition:all 0.3s ease}
        .hover-card:hover{transform:translateY(-4px);border-color:rgba(0,87,255,0.5)!important}
        .gallery-card{transition:all 0.3s ease}
        .gallery-card:hover{transform:scale(1.02);border-color:rgba(0,87,255,0.4)!important}
        .challenge-card{transition:all 0.3s ease}
        .challenge-card:hover{transform:translateX(4px)}
        @media(max-width:768px){.exec-grid{grid-template-columns:1fr!important}.hero-headline{font-size:56px!important}.section-headline{font-size:42px!important}.cards-grid{grid-template-columns:1fr!important}.research-grid{grid-template-columns:1fr!important}}
      `}</style>

      <Cursor />

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, padding: '0 40px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none', transition: 'all 0.4s ease' }}>
        <span style={{ ...geist, fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>XENARIQ</span>
        <Link to="/#work" style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }} data-hover>← Back to Work</Link>
      </nav>

      {/* ══ 01. HERO ══ */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 40px 80px', position: 'relative', overflow: 'hidden', maxWidth: 1280, margin: '0 auto' }}>
        {/* Orbs */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.06, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 80, right: 80, width: 400, height: 400, background: `radial-gradient(circle, ${orange}, transparent)`, opacity: 0.05, borderRadius: '50%', pointerEvents: 'none' }} />

        {/* Top label row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48, flexWrap: 'wrap', gap: 12, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['Restaurant & Food Delivery', '6 Month Campaign', '2024'].map((t) =>
            <span key={t} style={{ background: '#1a1a1a', border: '1px solid rgba(0,87,255,0.4)', borderRadius: 100, padding: '6px 16px', fontSize: 12, ...dm, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>{t}</span>
            )}
          </div>
          <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>Case Study 001</span>
        </div>

        {/* Headline */}
        <div style={{ opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s ease', transitionDelay: '0.15s' }}>
          <h1 className="hero-headline" style={{ ...geist, fontWeight: 800, fontSize: 'clamp(56px,10vw,130px)', lineHeight: 0.9, letterSpacing: '-0.04em', margin: '0 0 24px', color: '#fff' }}>UrbanEats</h1>
          <p style={{ ...geist, fontSize: 'clamp(16px,2.5vw,30px)', fontStyle: 'italic', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4, maxWidth: 680, margin: '0 0 32px' }}>
            How a restaurant increased online orders by 220% through paid advertising and local SEO.
          </p>
        </div>

        {/* Services row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 56, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.3s' }}>
          {['Meta Ads', 'Google Ads', 'Local SEO', 'Content Marketing', 'CRO'].map((s) =>
          <span key={s} style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '6px 16px', fontSize: 13, ...dm, color: 'rgba(255,255,255,0.8)' }}>{s}</span>
          )}
        </div>

        {/* Hero metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 16, marginBottom: 80 }}>
          {[
          { num: 220, suffix: '%', label: 'Online Orders' },
          { num: 2.8, suffix: 'X', label: 'ROAS Achieved', decimals: 1 },
          { num: 180, suffix: '%', label: 'Organic Traffic' },
          { num: 35, suffix: '%', label: 'Lower CAC' }].
          map((m, i) =>
          <div key={i} style={{ ...glass, border: '1px solid rgba(0,87,255,0.25)', borderRadius: 16, padding: '28px 24px', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease', transitionDelay: `${0.4 + i * 0.15}s` }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 52, lineHeight: 1, color: '#fff' }}>
                <CountUp target={m.num} suffix={m.suffix} decimals={m.decimals} active={heroActive} />
              </div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>{m.label}</div>
            </div>
          )}
        </div>

        {/* Hero mockup */}
        <div style={{ position: 'relative', opacity: heroActive ? 1 : 0, transition: 'opacity 1s ease', transitionDelay: '0.9s' }}>
          {/* Floating cards */}
          <div style={{ position: 'absolute', top: -20, right: -8, zIndex: 10, animation: 'floatA 6s ease-in-out infinite', background: 'rgba(12,12,12,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '18px 22px', minWidth: 190 }}>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Orders Today</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginBottom: 8 }}>284</div>
            <svg viewBox="0 0 100 32" style={{ width: 100, height: 32 }}>
              <polyline points="0,28 20,22 40,18 60,12 80,8 100,4" stroke="#00FF88" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
            <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginTop: 4 }}>+18% vs yesterday</div>
          </div>

          <div style={{ position: 'absolute', bottom: 24, left: -8, zIndex: 10, animation: 'floatB 8s ease-in-out infinite', background: 'rgba(12,12,12,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '18px 22px' }}>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Avg. Order Value</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 26, color: '#fff', marginBottom: 10 }}>$47.20</div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
              {[40, 55, 48, 70, 82].map((h, i) =>
              <div key={i} style={{ width: 14, height: h * 0.5, background: orange, borderRadius: 3, opacity: 0.6 + i * 0.08 }} />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', top: 18, left: 18, zIndex: 10, background: '#111', border: '1px solid rgba(0,255,136,0.3)', borderRadius: 100, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#00FF88' }} />
            <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>Campaigns Live</span>
          </div>

          {/* Browser frame */}
          <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,0.6)' }}>
            




            
            <img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/4d5b1e8d5_Untitleddesign.png" alt="UrbanEats website" style={{ width: '100%', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* ══ 02. CLIENT OVERVIEW ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={overviewRef}>
        <div style={{ opacity: overviewVisible ? 1 : 0, transform: overviewVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Client Overview" />
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12, marginBottom: 32 }}>
            {[
            { icon: '🍴', label: 'Industry', val: 'Restaurant & Food Delivery' },
            { icon: '📅', label: 'Campaign Duration', val: '6 Months' },
            { icon: '📍', label: 'Market', val: 'Local & Regional' },
            { icon: '📊', label: 'Ad Budget Range', val: '$3,000–$5,000/mo' },
            { icon: '🎯', label: 'Primary Goal', val: 'Direct Online Orders' }].
            map((c) =>
            <div key={c.label} className="hover-card" style={{ background: '#111', border: '1px solid rgba(0,87,255,0.2)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{c.label}</div>
                <div style={{ ...dm, fontSize: 14, color: '#fff', fontWeight: 500 }}>{c.val}</div>
              </div>
            )}
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '14px 28px' }}>
            <span style={{ fontSize: 20 }}>🍔</span>
            <div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: orange }}>UrbanEats</div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Client Since 2024</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 03. THE CHALLENGE ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={challengeRef}>
        <div style={{ opacity: challengeVisible ? 1 : 0, transform: challengeVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Challenge" />
          <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: 60, alignItems: 'start' }}>
            <div>
              <h2 className="section-headline" style={{ ...geist, fontWeight: 700, fontSize: 'clamp(38px,5.5vw,72px)', lineHeight: 0.95, color: '#fff', margin: '0 0 32px' }}>
                A great restaurant.<br />Almost invisible online.
              </h2>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                UrbanEats had everything a great restaurant needs — quality food, loyal customers, and strong reviews.
                <br /><br />
                What it didn't have was a digital presence that matched its quality.
                <br /><br />
                Over 70% of its orders came through third-party delivery platforms, eating into margins and removing direct customer relationships.
                <br /><br />
                The brand had no paid advertising, weak local SEO, and no system for turning website visitors into paying customers.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
              { n: '01', title: 'Low Online Visibility', body: 'Virtually invisible on Google for local food searches.' },
              { n: '02', title: 'Platform Dependency', body: '73% of orders through third-party apps with 30% fees.' },
              { n: '03', title: 'No Direct Acquisition', body: 'No system to convert website visitors into direct orders.' },
              { n: '04', title: 'Inconsistent Revenue', body: 'No paid strategy meant unpredictable monthly revenue.' }].
              map((c) =>
              <div key={c.n} className="challenge-card" style={{ background: '#111', borderLeft: `2px solid ${orange}`, borderTop: '1px solid rgba(255,255,255,0.04)', borderRight: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)', borderRadius: 12, padding: '20px 24px' }}>
                  <div style={{ ...dm, fontSize: 12, color: orange, marginBottom: 6 }}>{c.n} — {c.title}</div>
                  <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{c.body}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 04. RESEARCH ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={researchRef}>
        <div style={{ opacity: researchVisible ? 1 : 0, transform: researchVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Research & Discovery" />
          <h2 className="section-headline" style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,64px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px' }}>
            Before we ran a single ad —<br />we did the work.
          </h2>
          <div className="research-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Card 1 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>👥 Audience Research</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Mapped target customer profiles — age, location, ordering behavior, peak hours, device usage.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['Busy Professionals', 'Families (25–40)', 'Late Night Students'].map((p) =>
                <span key={p} style={{ background: 'rgba(0,87,255,0.08)', border: '1px solid rgba(0,87,255,0.3)', borderRadius: 100, padding: '7px 18px', ...dm, fontSize: 13, color: '#0057FF', display: 'inline-block' }}>{p}</span>
                )}
              </div>
            </div>

            {/* Card 2 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>📊 Competitor Analysis</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Audited 6 local competitors — their ad spend, keywords, content strategy, and weaknesses.
              </p>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Ad Presence Score</div>
              {[{ label: 'UrbanEats (after)', pct: 88, color: orange }, { label: 'Competitor Avg', pct: 42, color: 'rgba(255,255,255,0.2)' }].map((b) =>
              <div key={b.label} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{b.label}</span>
                    <span style={{ ...dm, fontSize: 12, color: '#fff' }}>{b.pct}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }}>
                    <div style={{ height: '100%', borderRadius: 4, width: `${b.pct}%`, background: b.color }} />
                  </div>
                </div>
              )}
            </div>

            {/* Card 3 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>🔍 Keyword Opportunities</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Identified 40+ high-intent local keywords with low competition and strong conversion potential.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['order food near me', 'best burger delivery', 'local restaurant online order', 'food delivery city', 'restaurant near me open now'].map((k) =>
                <span key={k} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '5px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{k}</span>
                )}
              </div>
            </div>

            {/* Card 4 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>🗺️ Customer Journey Mapping</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 24 }}>
                Mapped every touchpoint from first impression to repeat order — identifying where customers dropped off.
              </p>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {['Awareness', 'Interest', 'Visit', 'Order', 'Return'].map((s, i, arr) =>
                <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#0057FF', marginBottom: 6 }} />
                      <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap' }}>{s}</span>
                    </div>
                    {i < arr.length - 1 && <div style={{ height: 1, flex: 1, borderTop: '1px dashed rgba(0,87,255,0.4)', marginBottom: 16 }} />}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 05. STRATEGY ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={strategyRef}>
        <div style={{ opacity: strategyVisible ? 1 : 0, transform: strategyVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Strategy" />
          <h2 className="section-headline" style={{ ...geist, fontWeight: 700, fontSize: 'clamp(38px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            A full-funnel system.<br />Built to convert.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.7)', marginBottom: 60 }}>
            Not a single campaign. A complete growth architecture — awareness, consideration, conversion, and retention.
          </p>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {[
            { n: '01', title: 'Local SEO Domination', body: 'Optimized Google Business Profile, built local citations, and targeted 40+ high-intent local keywords.', outcome: '→ Page 1 Rankings in 60 Days' },
            { n: '02', title: 'Meta Advertising', body: 'Launched targeted campaigns across Facebook and Instagram — video-first creative strategy focused on hunger-trigger content.', outcome: '→ 2.8X ROAS Achieved' },
            { n: '03', title: 'Google Search Ads', body: "Captured high-intent searches with conversion-optimized ads targeting 'order food near me' and local delivery keywords.", outcome: '→ 40% Lower Cost Per Click' },
            { n: '04', title: 'Retargeting System', body: 'Re-engaged website visitors who didn\'t order with dynamic food ads and limited-time offers.', outcome: '→ 3X Higher Conversion Rate' },
            { n: '05', title: 'Content Marketing', body: 'Created a weekly content system — food photography direction, reels strategy, and story-driven posts that built community.', outcome: '→ 180% Organic Reach Growth' },
            { n: '06', title: 'Landing Page Optimization', body: 'Rebuilt the online ordering flow — removing friction, adding social proof, and optimizing for mobile checkout.', outcome: '→ 62% Higher Conversion Rate' }].
            map((c) =>
            <div key={c.n} className="hover-card" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '4px 14px', ...geist, fontSize: 13, fontWeight: 700, alignSelf: 'flex-start' }}>{c.n}</span>
                <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff' }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{c.body}</div>
                <span style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.25)', color: '#00FF88', borderRadius: 100, padding: '5px 14px', ...dm, fontSize: 12, alignSelf: 'flex-start', marginTop: 'auto' }}>{c.outcome}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ 06. EXECUTION ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={execRef}>
        <div style={{ opacity: execVisible ? 1 : 0, transform: execVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Execution" />
          <h2 className="section-headline" style={{ ...geist, fontWeight: 700, fontSize: 'clamp(38px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            How we turned<br />strategy into results.
          </h2>

          {/* Block A */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>A — Local SEO</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Owning the<br />local search results.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                We rebuilt the Google Business Profile from scratch — optimized categories, added weekly posts, responded to every review, and built 60+ local citations across directories.
                <br /><br />
                Combined with on-page SEO targeting local keywords, UrbanEats went from invisible to top 3 in local search results within 8 weeks.
              </p>
            </div>
            <div style={{ ...glass, border: '1px solid rgba(0,87,255,0.2)', padding: 32 }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>Local Search Rankings</div>
              {[['order food near me', '#2'], ['best restaurant delivery', '#1'], ['food delivery city', '#3']].map(([kw, r]) =>
              <div key={kw} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{kw}</span>
                  <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: '#00FF88' }}>{r}</span>
                </div>
              )}
              <div style={{ marginTop: 24 }}>
                <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Google Business Views</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
                  {[30, 50, 70, 90].map((h, i) =>
                  <div key={i} style={{ flex: 1, height: h * 0.7, background: '#0057FF', borderRadius: 4, opacity: 0.5 + i * 0.15 }} />
                  )}
                </div>
              </div>
              <div style={{ marginTop: 16, background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 100, padding: '7px 16px', display: 'inline-block', ...dm, fontSize: 12, color: '#00FF88' }}>
                +340% Profile Views
              </div>
            </div>
          </div>

          {/* Block B */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 80 }}>
            <div style={{ ...glass, border: '1px solid rgba(0,87,255,0.2)', padding: 32 }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>Campaign Performance</div>
              {[
              { label: 'Meta Ads ROAS', val: '2.8X', pct: 85, color: '#0057FF' },
              { label: 'Google CTR', val: '8.4%', pct: 70, color: '#0057FF' },
              { label: 'Cost Per Order', val: '-35%', pct: 65, color: '#00FF88' }].
              map((r) =>
              <div key={r.label} style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{r.label}</span>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: '#fff' }}>{r.val}</span>
                  </div>
                  <ProgressBar pct={r.pct} color={r.color} active={execVisible} />
                </div>
              )}
              <div style={{ marginTop: 20 }}>
                <svg viewBox="0 0 220 50" style={{ width: '100%', height: 50 }}>
                  <path d="M0,45 L40,36 L80,28 L120,20 L160,12 L220,4" stroke="#0057FF" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div style={{ background: 'rgba(0,87,255,0.1)', border: '1px solid rgba(0,87,255,0.3)', borderRadius: 100, padding: '6px 14px', display: 'inline-block', ...dm, fontSize: 12, color: '#0057FF', marginTop: 8 }}>
                12 Ads Tested · 3 Scaled
              </div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>B — Paid Advertising</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Ads that made<br />people hungry.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                Our Meta strategy led with video — short, high-quality clips of food being prepared and delivered. We tested 12 different ad variations in week one, identified the top 3 performers, and scaled them aggressively.
                <br /><br />
                Google campaigns captured bottom-of-funnel intent with single keyword ad groups targeting high-converting local searches.
              </p>
            </div>
          </div>

          {/* Block C */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>C — Content Creation</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Content that<br />built community.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                We developed a weekly content system — Monday planning, Wednesday shoot direction, Friday publishing. Every post served a purpose.
                <br /><br />
                Awareness reels drove reach, story posts drove saves, and UGC reposts built trust. Within 3 months, organic reach grew 180% and the brand developed a genuine local following.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
              { h: 280, img: 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/af78aff6c_1781080834770.png' },
              { h: 220, img: 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/1f9417537_IMG_20260610_181253.png' },
              { h: 260, img: 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/22635122c_1781082035651.png' }].
              map((c, i) =>
              <div key={i} style={{ flex: 1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, height: c.h, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative', overflow: 'hidden' }}>
                  {/* Background image */}
                  <img src={c.img} alt="UrbanEats content" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', borderRadius: 8 }} />
                  {/* Bottom gradient overlay */}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', background: 'linear-gradient(transparent, rgba(0,0,0,0.6))', borderRadius: '0 0 8px 8px' }} />
                  {/* Top bar */}
                  <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 1, ...dm, fontSize: 10, color: orange, fontWeight: 600 }}>🍔 UrbanEats</div>
                  {/* Engagement strip */}
                  <div style={{ position: 'relative', zIndex: 1, padding: 14, ...dm, fontSize: 11, color: 'rgba(255,255,255,0.9)' }}>❤ 2.4K &nbsp; 💬 186 &nbsp; ↗ 340</div>
                </div>
              )}
            </div>
          </div>

          {/* Block D */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 60, alignItems: 'center' }}>
            <div>
              <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Retargeting Funnel</div>
              {[
              { label: 'Website Visitors — 12,400', w: '100%', opacity: 0.2 },
              { label: 'Menu Viewers — 4,200', w: '68%', opacity: 0.4 },
              { label: 'Converted — 1,890', w: '38%', opacity: 1 }].
              map((f, i) =>
              <div key={i} style={{ background: `rgba(0,87,255,${f.opacity})`, width: f.w, borderRadius: 8, padding: '12px 18px', ...dm, fontSize: 13, color: '#fff', marginBottom: 6, transition: 'width 1s ease' }}>{f.label}</div>
              )}
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>28% of total campaign revenue</div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>D — Retargeting</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Turning browsers<br />into buyers.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                We built a 3-layer retargeting system: website visitors (7 days), menu page viewers (3 days), and cart abandoners (24 hours).
                <br /><br />
                Each layer received different creative — urgency-driven offers, social proof ads, and personalized menu highlights. This alone accounted for 28% of total campaign revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 07. GALLERY ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={galleryRef}>
        <div style={{ opacity: galleryVisible ? 1 : 0, transform: galleryVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Campaign Visuals" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px' }}>The work.</h2>
          <div style={{ columns: '3 260px', gap: 16 }}>
            {/* Visual 1 — Instagram post */}
            <div className="gallery-card hidden" style={{ background: 'linear-gradient(135deg,#2d1200,#1a0800)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid', minHeight: 300 }}>
              <div style={{ ...dm, fontSize: 14, color: orange, fontWeight: 600, marginBottom: 12 }}>🍔 UrbanEats</div>
              <div style={{ height: 160, background: 'rgba(255,107,53,0.08)', borderRadius: 12, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 48 }}>🍔</span>
              </div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>❤ 3.2K &nbsp; 💬 241</div>
            </div>

            {/* Visual 2 — Google Ad */}
            <div className="gallery-card" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ background: '#0057FF', color: '#fff', borderRadius: 4, padding: '2px 8px', ...dm, fontSize: 10, display: 'inline-block', marginBottom: 10 }}>Ad</div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(0,255,136,0.8)', marginBottom: 4 }}>urbaneats.com</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 16, color: '#0057FF', marginBottom: 6 }}>Order Fresh Food Near You</div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>Fast Delivery, Best Prices — Order in 2 mins online.</div>
            </div>

            {/* Visual 3 — Analytics */}
            <div className="gallery-card" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Website Sessions</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff', marginBottom: 4 }}>12,400</div>
              <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginBottom: 16 }}>+180% vs previous period</div>
              <svg viewBox="0 0 200 60" style={{ width: '100%', height: 60 }}>
                <defs><linearGradient id="blueGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0057FF" stopOpacity="0.3" /><stop offset="100%" stopColor="#0057FF" stopOpacity="0" /></linearGradient></defs>
                <path d="M0,55 L40,42 L80,32 L120,20 L160,12 L200,5" stroke="#0057FF" strokeWidth="2" fill="none" />
                <path d="M0,55 L40,42 L80,32 L120,20 L160,12 L200,5 L200,60 L0,60Z" fill="url(#blueGr)" />
              </svg>
            </div>

            {/* Visual 4 — Mobile mockup */}
            <div className="gallery-card" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, marginBottom: 16, breakInside: 'avoid', overflow: 'hidden' }}>
              <img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/e6416bb89_file_0000000063fc7206af088d148e557150.png" alt="UrbanEats mobile app" style={{ width: '100%', display: 'block', borderRadius: 16 }} />
              <div style={{ width: 180, background: '#0d0d0d', borderRadius: 32, border: '3px solid rgba(255,255,255,0.1)', padding: 14, position: 'relative', display: 'none' }} className="hidden">
                <div style={{ background: `rgba(255,107,53,0.15)`, borderRadius: 20, overflow: 'hidden' }}>
                  <div style={{ padding: '10px 14px', borderBottom: `1px solid ${orange}20` }}>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: orange }}>🍔 UrbanEats</span>
                  </div>
                  <div style={{ padding: 14 }}>
                    {['Classic Burger — $14', 'BBQ Wings — $12', 'Loaded Fries — $8'].map((item) =>
                    <div key={item} style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.7)', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{item}</div>
                    )}
                    <button style={{ background: orange, color: '#fff', border: 'none', borderRadius: 100, padding: '10px 0', width: '100%', ...geist, fontSize: 13, fontWeight: 700, marginTop: 12 }}>Order Now</button>
                  </div>
                </div>
                <div style={{ position: 'absolute', top: -10, right: -10, background: '#00FF88', color: '#080808', borderRadius: 100, padding: '4px 10px', ...dm, fontSize: 10, fontWeight: 700 }}>284 Today</div>
              </div>
            </div>

            {/* Visual 5 — Meta Ad */}
            <div className="gallery-card" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, marginBottom: 16, breakInside: 'avoid', overflow: 'hidden' }}>
              <img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/950af189e_Untitleddesign1.png" alt="UrbanEats Meta Ad" style={{ width: '100%', display: 'block', borderRadius: 16 }} />
            </div>

            {/* Visual 6 — Revenue chart */}
            <div className="gallery-card" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Revenue Growth</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#00FF88', marginBottom: 20 }}>+220% Over 6 Months</div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 80 }}>
                {[0.3, 0.42, 0.55, 0.68, 0.82, 1].map((h, i) =>
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: '100%', height: 80 * h, background: '#0057FF', borderRadius: '4px 4px 0 0', opacity: 0.4 + h * 0.6 }} />
                    <span style={{ ...dm, fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>{['M1', 'M2', 'M3', 'M4', 'M5', 'M6'][i]}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 08. RESULTS ══ */}
      <section style={{ padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={resultsRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, background: 'radial-gradient(ellipse, rgba(0,87,255,0.08), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', opacity: resultsVisible ? 1 : 0, transform: resultsVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease', position: 'relative' }}>
          <SectionLabel text="The Results" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,7vw,96px)', lineHeight: 0.92, color: '#fff', textAlign: 'center', margin: '0 0 60px' }}>
            Numbers that<br />changed the business.
          </h2>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16, marginBottom: 48 }}>
            {[
            { n: 220, s: '%', label: 'Increase in Online Orders', ctx: 'From 89 to 284 daily orders', blue: true },
            { n: 2.8, s: 'X', label: 'Return on Ad Spend', ctx: 'Every $1 spent returned $2.80', dec: 1 },
            { n: 180, s: '%', label: 'Organic Traffic Growth', ctx: 'From 1,200 to 3,360 monthly' },
            { n: 35, s: '%', label: 'Lower Customer Acquisition Cost', ctx: 'Down from $18.40 to $11.96', blue: true },
            { n: 12400, s: '+', label: 'New Website Visitors', ctx: 'In the first 90 days' },
            { n: 4500, s: '+', label: 'New Local Customers', ctx: 'Through local SEO and ads', blue: true }].
            map((r, i) =>
            <div key={i} className="hover-card" style={{ ...glass, borderTop: `2px solid ${r.blue ? '#0057FF' : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '36px 28px' }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 56, lineHeight: 1, color: r.blue ? '#0057FF' : '#fff', textShadow: r.blue ? '0 0 40px rgba(0,87,255,0.4)' : 'none' }}>
                  <CountUp target={r.n} suffix={r.s} decimals={r.dec} active={resultsVisible} />
                </div>
                <div style={{ ...dm, fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 12, marginBottom: 6 }}>{r.label}</div>
                <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{r.ctx}</div>
              </div>
            )}
          </div>
          {/* Chart */}
          <div style={{ ...glass, border: '1px solid rgba(0,87,255,0.15)', borderRadius: 20, padding: 40 }}>
            <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 24 }}>Monthly Order Growth</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 120 }}>
              {[0.3, 0.42, 0.55, 0.68, 0.82, 1].map((h, i) =>
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: '100%', height: 120 * h, background: '#0057FF', borderRadius: '6px 6px 0 0', opacity: 0.4 + h * 0.6 }} />
                  <span style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}</span>
                </div>
              )}
            </div>
            <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 16 }}>Orders: 89 → 284 &nbsp;·&nbsp; +220% over 6 months</div>
          </div>
        </div>
      </section>

      {/* ══ 09. KEY INSIGHTS ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={insightsRef}>
        <div style={{ opacity: insightsVisible ? 1 : 0, transform: insightsVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Key Insights" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,64px)', lineHeight: 0.92, color: '#fff', margin: '0 0 48px' }}>What we learned.</h2>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
            {[
            { n: '01', title: 'Video Wins Every Time', body: 'Video ads outperformed static images by 340% in click-through rate. Food in motion triggers an immediate hunger response that drives action.' },
            { n: '02', title: 'Local SEO Is Underrated', body: 'Within 60 days, organic local search became the highest converting traffic source — with zero ongoing ad spend required.' },
            { n: '03', title: 'Retargeting Compounds ROI', body: 'Visitors who saw retargeting ads converted at 3X the rate of cold audiences — proving warm traffic is always more valuable.' },
            { n: '04', title: 'Direct Orders Changed the Business', body: 'Reducing platform dependency from 73% to 31% increased profit margins significantly — the real hidden win of the campaign.' }].
            map((c) =>
            <div key={c.n} style={{ background: '#111', borderLeft: '2px solid #0057FF', borderTop: '1px solid rgba(255,255,255,0.04)', borderRight: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)', borderRadius: 16, padding: 32 }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#0057FF', marginBottom: 16 }}>{c.n}</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 18, color: '#fff', marginBottom: 12 }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>{c.body}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ 10. TESTIMONIAL ══ */}
      <section style={{ padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={testRef}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(0,87,255,0.08), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', opacity: testVisible ? 1 : 0, transition: 'all 0.9s ease', position: 'relative', textAlign: 'center' }}>
          <div style={{ ...geist, fontSize: 120, color: '#0057FF', opacity: 0.25, lineHeight: 0.8, marginBottom: 32, position: 'absolute', top: -20, left: 0 }}>"</div>
          <blockquote style={{ ...geist, fontWeight: 700, fontStyle: 'italic', fontSize: 'clamp(18px,2.5vw,32px)', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6, margin: '0 0 48px', position: 'relative' }}>
            Before Xenariq, we were completely dependent on delivery apps and had no real digital presence.
            <br /><br />
            Within 6 months, our direct orders tripled, our Google ranking went from nowhere to top 3, and we finally own our customer relationships.
            <br /><br />
            The ROI was clear from month two. This wasn't just marketing — it was a complete transformation of how our business acquires customers.
          </blockquote>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '14px 28px' }}>
            <div className="w-28 h-28 rounded-full overflow-hidden flex-shrink-0"><img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/5266a8cd4_Untitleddesign41.png" alt="Ryan Mitchell" className="w-full h-full object-cover" /></div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 17, color: '#fff' }}>Ryan Mitchell</div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Owner & Founder, UrbanEats</div>
              <div style={{ color: orange, fontSize: 14 }}>★★★★★</div>
            </div>
            <div style={{ background: `${orange}20`, border: `1px solid ${orange}50`, borderRadius: 100, padding: '5px 14px', ...geist, fontSize: 13, color: orange, marginLeft: 8 }}>UrbanEats</div>
          </div>
        </div>
      </section>

      {/* ══ 11. NEXT CASE STUDY ══ */}
      <section style={{ padding: '60px 40px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: '40px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Next Case Study →</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 44, color: '#fff', marginBottom: 8 }}>Grange</div>
            <div style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.55)', marginBottom: 20 }}>Skincare & Beauty · +380% Sales Growth</div>
            <Link to="/case-study/grange" style={{ color: '#0057FF', ...dm, fontSize: 15, textDecoration: 'none' }} data-hover>View Case Study →</Link>
          </div>
          <div style={{ background: 'linear-gradient(135deg,#1a1208,#0a0806)', border: '1px solid rgba(201,169,110,0.2)', borderRadius: 16, width: 180, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 40 }}>✨</span>
          </div>
        </div>
      </section>

      {/* ══ 12. FINAL CTA ══ */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, rgba(0,87,255,0.1), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <SectionLabel text="Ready to Grow?" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(44px,7vw,96px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Ready to build<br />your growth story?
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', marginBottom: 48, maxWidth: 520, margin: '0 auto 48px' }}>
            Let's discuss how Xenariq can help your business attract more customers, generate more leads, and scale sustainably.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 17, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 40px rgba(0,87,255,0.3)' }}>
              Book a Strategy Call
            </Link>
            <Link to="/#contact" data-hover style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 17, textDecoration: 'none' }}>
              Send a Message
            </Link>
            <a href="https://wa.me/1234567890" data-hover style={{ background: '#25D366', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
              💬 Chat on WhatsApp
            </a>
          </div>
          <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
            No pitch. No pressure. Just a conversation about your growth.
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(0,87,255,0.2)', padding: '24px 40px', display: 'flex', justifyContent: 'space-between', ...dm, fontSize: 13, color: 'rgba(255,255,255,0.35)', maxWidth: 1280, margin: '0 auto' }}>
        <span style={{ ...geist, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>XENARIQ</span>
        <span>© 2025 Xenariq. All rights reserved.</span>
      </footer>
    </div>);

}