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
      <div ref={dot} className="fixed pointer-events-none z-[9999]" style={{ width: 6, height: 6, background: '#fff', borderRadius: '50%', transform: 'translate(-50%,-50%)', transition: 'width .15s,height .15s' }} />
      <div ref={ring} className="fixed pointer-events-none z-[9998]" style={{ width: hovered ? 40 : 28, height: hovered ? 40 : 28, border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', transform: 'translate(-50%,-50%)', transition: 'width .3s,height .3s,opacity .3s', mixBlendMode: 'difference' }} />
    </>);

}

// ── Scroll Animation Hook ──────────────────────────────────────
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {if (e.isIntersecting) {setVisible(true);obs.disconnect();}}, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── Count Up ───────────────────────────────────────────────────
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

// ── Floating Card ──────────────────────────────────────────────
const floatStyle = (dur) => ({ animation: dur ? `floatCard ${dur}s ease-in-out infinite` : 'none' });

// ── Progress Bar ───────────────────────────────────────────────
function ProgressBar({ pct, color, active }) {
  return (
    <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', marginTop: 8 }}>
      <div style={{ height: '100%', borderRadius: 2, background: color, width: active ? `${pct}%` : '0%', transition: 'width 1.2s ease' }} />
    </div>);

}

// ── Section Label ──────────────────────────────────────────────
function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', fontFamily: "'DM Sans',sans-serif", marginBottom: 20 }}>{text}</div>;
}

// ── Pill ───────────────────────────────────────────────────────
function Pill({ children, gold, blue, green, sm }) {
  const bg = gold ? 'rgba(201,169,110,0.12)' : blue ? 'rgba(0,87,255,0.12)' : green ? 'rgba(0,255,136,0.12)' : 'rgba(255,255,255,0.06)';
  const color = gold ? '#C9A96E' : blue ? '#0057FF' : green ? '#00FF88' : 'rgba(255,255,255,0.75)';
  const border = gold ? '1px solid rgba(201,169,110,0.4)' : blue ? '1px solid rgba(0,87,255,0.4)' : green ? '1px solid rgba(0,255,136,0.3)' : '1px solid rgba(255,255,255,0.1)';
  return (
    <span style={{ background: bg, color, border, borderRadius: 100, padding: sm ? '5px 12px' : '6px 16px', fontSize: sm ? 11 : 13, fontFamily: "'DM Sans',sans-serif", whiteSpace: 'nowrap', display: 'inline-block' }}>
      {children}
    </span>);

}

const geist = { fontFamily: "'Geist','DM Sans',system-ui,sans-serif" };
const dm = { fontFamily: "'DM Sans',sans-serif" };

const glass = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: 20
};

export default function GrangeCaseStudy() {
  const [heroActive, setHeroActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroActive(true), 400);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => {clearTimeout(t);window.removeEventListener('scroll', onScroll);};
  }, []);

  // Reveal refs
  const [overviewRef, overviewVisible] = useReveal();
  const [challengeRef, challengeVisible] = useReveal();
  const [researchRef, researchVisible] = useReveal();
  const [strategyRef, strategyVisible] = useReveal();
  const [execRef, execVisible] = useReveal();
  const [galleryRef, galleryVisible] = useReveal();
  const [resultsRef, resultsVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  return (
    <div className="film-grain" style={{ background: '#080808', minHeight: '100vh', color: '#fff', cursor: 'none' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap');
        html { scroll-behavior: smooth; scrollbar-width: none; }
        html::-webkit-scrollbar { display: none; }
        * { cursor: none !important; box-sizing: border-box; }
        @keyframes floatCard { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
        @keyframes countIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .challenge-card:hover { border-color: rgba(201,169,110,0.5) !important; transform: translateX(4px); }
        .overview-card:hover { border-color: rgba(201,169,110,0.4) !important; transform: translateY(-4px); }
        .strategy-card:hover { border-color: rgba(201,169,110,0.3) !important; transform: translateY(-4px); }
        .challenge-card, .overview-card, .strategy-card { transition: all 0.3s ease; }
      `}</style>

      <Cursor />

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        padding: '0 40px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.4s ease'
      }}>
        <span style={{ ...geist, fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>XENARIQ</span>
        <Link to="/#work" style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}
        data-hover>
          ← Back to Work
        </Link>
      </nav>

      {/* ══════════════════════════════════════
               01. HERO
            ══════════════════════════════════════ */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 40px 80px', position: 'relative', overflow: 'hidden', maxWidth: 1280, margin: '0 auto' }}>
        {/* Orbs */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: 'radial-gradient(circle, #C9A96E, transparent)', opacity: 0.07, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 100, right: 100, width: 400, height: 400, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.06, borderRadius: '50%', pointerEvents: 'none' }} />

        {/* Top label row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48, flexWrap: 'wrap', gap: 12, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.1s' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Pill gold>Skincare & Beauty</Pill>
            <Pill gold>Completed Project</Pill>
            <Pill gold>2024</Pill>
          </div>
          <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>Case Study 002</span>
        </div>

        {/* Headline */}
        <div style={{ opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s ease', transitionDelay: '0.2s' }}>
          <h1 style={{ ...geist, fontWeight: 800, fontSize: 'clamp(72px,12vw,160px)', lineHeight: 0.88, letterSpacing: '-0.04em', margin: 0, color: '#fff' }}>
            Grange
          </h1>
          <div style={{ width: 120, height: 2, background: 'linear-gradient(90deg, #C9A96E, transparent)', marginTop: 24, marginBottom: 24 }} />
          <p style={{ ...geist, fontSize: 'clamp(18px,2.5vw,32px)', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, maxWidth: 760 }}>
            How a skincare brand grew from invisible to industry-recognized through content, community, and conversion strategy.
          </p>
        </div>

        {/* Services row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 36, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.4s' }}>
          {['Social Media Marketing', 'Content Strategy', 'Meta Ads', 'Influencer Partnerships', 'Brand Identity', 'SEO'].map((s) =>
          <Pill key={s}>{s}</Pill>
          )}
        </div>

        {/* Hero metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: 16, marginTop: 56 }}>
          {[
          { num: 380, suffix: '%', label: 'Growth in Online Sales', gold: true },
          { num: 2.4, suffix: 'M', label: 'Total Impressions', decimals: 1 },
          { num: 67, suffix: '%', label: 'Lower Cost Per Sale' },
          { num: 4.1, suffix: 'X', label: 'Return on Ad Spend', gold: true, decimals: 1 }].
          map((m, i) =>
          <div key={i} style={{
            ...glass,
            border: '1px solid rgba(201,169,110,0.3)',
            borderRadius: 20,
            padding: '28px 28px',
            opacity: heroActive ? 1 : 0,
            transform: heroActive ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease',
            transitionDelay: `${0.5 + i * 0.15}s`
          }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 52, lineHeight: 1, color: m.gold ? '#C9A96E' : '#fff' }}>
                <CountUp target={m.num} suffix={m.suffix} decimals={m.decimals} active={heroActive} />
              </div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>{m.label}</div>
            </div>
          )}
        </div>

        {/* Hero Browser Mockup */}
        <div style={{ marginTop: 80, position: 'relative', opacity: heroActive ? 1 : 0, transition: 'opacity 1s ease', transitionDelay: '1s' }}>
          {/* Floating metric cards */}
          <div style={{ position: 'absolute', top: -24, right: -12, zIndex: 10, ...floatStyle(7), background: 'rgba(15,15,15,0.9)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,169,110,0.25)', borderRadius: 16, padding: '20px 24px', minWidth: 200 }}>
            <div style={{ ...dm, fontSize: 10, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 6 }}>Monthly Revenue</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 28, color: '#fff' }}>$84,200</div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', margin: '10px 0 8px' }}>
              {[30, 45, 38, 60, 75, 68, 90].map((h, i) =>
              <div key={i} style={{ width: 14, height: h * 0.6, background: '#C9A96E', borderRadius: 3, opacity: 0.7 + i * 0.04 }} />
              )}
            </div>
            <div style={{ ...dm, fontSize: 12, color: '#00FF88' }}>+380% vs campaign start</div>
          </div>

          <div style={{ position: 'absolute', top: '40%', right: -12, zIndex: 10, ...floatStyle(11), background: 'rgba(15,15,15,0.9)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px 20px' }}>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Engagement Rate</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff' }}>8.4%</div>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Industry avg: 1.2%</div>
          </div>

          <div style={{ position: 'absolute', bottom: 20, left: -12, zIndex: 10, ...floatStyle(9), background: 'rgba(15,15,15,0.9)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '18px 22px' }}>
            <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 4 }}>Avg. Order Value</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 24, color: '#fff' }}>$112</div>
            <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginTop: 4 }}>↑ 43% increase</div>
          </div>

          {/* Browser frame with uploaded image */}
          <div style={{ borderRadius: 24, border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,0.6)' }}>
            <img
              src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/ce6477176_Untitleddesign4.png"
              alt="Grange website"
              style={{ width: '100%', height: '100%', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               02. CLIENT OVERVIEW
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={overviewRef}>
        <div style={{ opacity: overviewVisible ? 1 : 0, transform: overviewVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Client Overview" />

          {/* Brand identity block */}
          <div style={{ background: '#0f0f0f', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 24, padding: '48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 24 }}>
            <div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 64, color: '#C9A96E', lineHeight: 1 }}>GRANGE</div>
              <div style={{ ...dm, fontSize: 18, fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', marginTop: 12, marginBottom: 24 }}>Clean Beauty. Visible Results.</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[80, 50, 30].map((w, i) =>
                <div key={i} style={{ width: w, height: 2, background: '#C9A96E', opacity: [0.3, 0.2, 0.1][i], borderRadius: 2 }} />
                )}
              </div>
            </div>
            <div>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, margin: 0 }}>
                Grange is an independent skincare brand built around one belief — that clean, science-backed ingredients should be accessible to everyone.
                <br /><br />
                Founded by a skincare enthusiast turned formulator, the brand launched with 3 hero products and a vision to build a community around intentional skincare routines.
              </p>
            </div>
          </div>

          {/* Overview cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {[
            { icon: '✦', label: 'Industry', val: 'Skincare & Clean Beauty', gold: true },
            { icon: '◷', label: 'Project Duration', val: '8 Months' },
            { icon: '◎', label: 'Market', val: 'Direct to Consumer' },
            { icon: '▲', label: 'Primary Goal', val: 'Online Sales Growth' },
            { icon: '◈', label: 'Deliverables', val: 'Brand · Content · Ads · SEO' }].
            map((c) =>
            <div key={c.label} className="overview-card" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 20, color: c.gold ? '#C9A96E' : 'rgba(255,255,255,0.6)', marginBottom: 10 }}>{c.icon}</div>
                <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{c.label}</div>
                <div style={{ ...dm, fontSize: 15, color: '#fff', fontWeight: 500 }}>{c.val}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               03. THE CHALLENGE
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={challengeRef}>
        <div style={{ opacity: challengeVisible ? 1 : 0, transform: challengeVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Challenge" />
          <div style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 64, alignItems: 'start' }}>
            <div>
              <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 36px' }}>
                A skincare brand<br />with real results.<br />A digital presence<br />that had none.
              </h2>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                Grange had something rare — a genuinely effective product line with loyal early customers who swore by the results.
                <br /><br />
                But outside of a small organic following and word-of-mouth referrals, the brand was essentially invisible.
                <br /><br />
                No paid strategy. No content system. No clear brand voice. No infrastructure to scale what was already working on a small scale.
                <br /><br />
                The skincare market is saturated and brutally competitive. Without a defined positioning and a system to reach and convert the right audience, even a great product gets lost.
                <br /><br />
                That's where Xenariq came in.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
              { n: '01', title: 'No Brand Positioning', body: 'The brand had no clear voice, visual identity, or defined audience. It looked like every other indie skincare brand online.' },
              { n: '02', title: 'Zero Paid Strategy', body: 'No advertising had ever been run. No data existed on what messaging, audiences, or creatives would convert.' },
              { n: '03', title: 'Weak Content System', body: 'Posts were inconsistent, unplanned, and not converting followers into customers.' },
              { n: '04', title: 'No SEO Foundation', body: 'The website had virtually no organic search presence for any skincare-related keywords.' }].
              map((c) =>
              <div key={c.n} className="challenge-card" style={{ background: '#111', borderLeft: '2px solid #C9A96E', borderTop: '1px solid rgba(255,255,255,0.04)', borderRight: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)', borderRadius: 12, padding: 24 }}>
                  <div style={{ ...dm, fontSize: 12, color: '#C9A96E', marginBottom: 6 }}>{c.n} — {c.title}</div>
                  <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{c.body}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               04. RESEARCH & DISCOVERY
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={researchRef}>
        <div style={{ opacity: researchVisible ? 1 : 0, transform: researchVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Research & Discovery" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            We didn't guess.<br />We researched.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', fontStyle: 'italic', marginBottom: 60 }}>
            Eight weeks of deep research before a single piece of content was created or a single dollar of ad spend committed.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Card 1 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 24, color: '#C9A96E', marginBottom: 16 }}>◎</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Audience Research</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Identified 3 core customer personas based on skincare concern, age range, purchase behavior, and platform usage. Mapped content preferences, trust signals, and buying triggers for each segment.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['Skincare Minimalists (22–30)', 'Results-Driven Professionals (28–40)', 'Clean Beauty Advocates (25–45)'].map((p) =>
                <span key={p} style={{ background: 'rgba(201,169,110,0.08)', border: '1px solid rgba(201,169,110,0.3)', borderRadius: 100, padding: '8px 20px', ...dm, fontSize: 13, color: '#C9A96E', display: 'inline-block' }}>{p}</span>
                )}
              </div>
            </div>

            {/* Card 2 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 24, color: '#C9A96E', marginBottom: 16 }}>◈</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Competitive Landscape</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Analyzed 8 direct competitors — their positioning, content strategy, ad approach, pricing, and community engagement. Found significant gaps in educational content and ingredient transparency.
              </p>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>Market Gap Found:</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Ingredient Education', 'Before/After Content', 'Routine Building'].map((t) =>
                <Pill key={t} gold sm>{t}</Pill>
                )}
              </div>
            </div>

            {/* Card 3 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 24, color: '#C9A96E', marginBottom: 16 }}>✦</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Search Intent Mapping</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Identified 60+ target keywords across informational, navigational, and transactional intent. Discovered high-volume low-competition terms competitors had completely ignored.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['best serum for dry skin', 'clean skincare routine', 'barrier repair moisturiser', 'skincare for sensitive skin', 'science backed skincare', 'best face oil for glow'].map((k) =>
                <span key={k} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '5px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{k}</span>
                )}
              </div>
            </div>

            {/* Card 4 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 24, color: '#C9A96E', marginBottom: 16 }}>◷</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Content & Channel Audit</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 24 }}>
                Reviewed 6 months of existing social content — identifying what resonated, what flopped, and what was entirely missing. Mapped the full customer journey from discovery to purchase.
              </p>
              {/* Journey flow */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                {['Discover', 'Learn', 'Trust', 'Buy', 'Return'].map((step, i, arr) =>
                <div key={step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#C9A96E', marginBottom: 6 }} />
                      <span style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap' }}>{step}</span>
                    </div>
                    {i < arr.length - 1 && <div style={{ height: 1, flex: 1, borderTop: '1px dashed rgba(201,169,110,0.4)', marginBottom: 16 }} />}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               05. STRATEGY
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={strategyRef}>
        <div style={{ opacity: strategyVisible ? 1 : 0, transform: strategyVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Strategy" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            Built for a brand<br />that deserved to be seen.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', marginBottom: 60 }}>
            A complete brand and growth system — identity, content, community, paid acquisition, and retention. All connected. All intentional.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: 20 }}>
            {[
            { n: '01', title: 'Brand Positioning & Identity', body: "Defined Grange's voice, visual direction, and core positioning — 'clean science for visible results.' Created brand guidelines covering tone, typography, color, and content personality.", outcome: '→ Distinct Brand Identity Created', gold: true },
            { n: '02', title: 'Content System & Strategy', body: 'Built a full content calendar — educational posts, ingredient spotlights, skin transformation content, and routine guides. Designed to build trust before asking for a purchase.', outcome: '→ 8.4% Avg Engagement Rate' },
            { n: '03', title: 'Meta Advertising', body: 'Launched a full-funnel Meta campaign — cold audience awareness with educational content at the top, social proof and product benefits in the middle, strong conversion offers at the bottom.', outcome: '→ 4.1X ROAS Achieved' },
            { n: '04', title: 'Influencer Partnerships', body: 'Identified and partnered with 14 micro-influencers in the clean beauty space — authentic reviews, unboxing content, and 30-day skin transformation series.', outcome: '→ 2.4M Impressions Generated' },
            { n: '05', title: 'SEO & Content Marketing', body: 'Built a skincare journal on the website — educational articles targeting high-intent keywords. Optimized all product pages for search and conversion.', outcome: '→ Page 1 for 22 Keywords' },
            { n: '06', title: 'Email & Retention', body: 'Built automated email sequences — welcome series, educational drips, abandoned cart recovery, and post-purchase follow-up to drive repeat orders.', outcome: '→ 34% Repeat Purchase Rate' }].
            map((c, i) =>
            <div key={c.n} className="strategy-card" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ background: c.gold ? '#C9A96E' : 'transparent', border: c.gold ? 'none' : '1px solid rgba(201,169,110,0.5)', color: c.gold ? '#0a0806' : '#C9A96E', borderRadius: 100, padding: '4px 14px', ...geist, fontSize: 13, fontWeight: 700, alignSelf: 'flex-start' }}>{c.n}</span>
                <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff' }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{c.body}</div>
                <span style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.25)', color: '#00FF88', borderRadius: 100, padding: '5px 14px', ...dm, fontSize: 12, alignSelf: 'flex-start', marginTop: 'auto' }}>{c.outcome}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               06. EXECUTION
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={execRef}>
        <div style={{ opacity: execVisible ? 1 : 0, transform: execVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Execution" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            How we built it.<br />Step by step.
          </h2>

          {/* Block A */}
          <div style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 64, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(201,169,110,0.1)', marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>A — Brand & Identity</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 48, lineHeight: 1.0, color: '#fff', margin: '0 0 28px' }}>First we gave<br />Grange a voice.</h3>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                The brand had a great product but no personality that could cut through a saturated market.
                <br /><br />
                We spent the first three weeks defining everything — the tone (warm but scientific), the visual direction (minimal, clean, luxurious), and the positioning statement that would anchor every piece of content.
                <br /><br />
                The result was a brand that felt premium without feeling cold, and approachable without feeling cheap.
              </p>
            </div>
            <div style={{ background: 'rgba(201,169,110,0.04)', border: '1px solid rgba(201,169,110,0.2)', borderRadius: 20, padding: 40 }}>
              <div style={{ ...dm, fontSize: 10, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 24 }}>Brand System</div>
              <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                {[['#C9A96E', 'Primary'], ['#F5EDE0', 'Cream'], ['#1a1a1a', 'Dark'], ['#0057FF', 'Digital'], ['#00FF88', 'Success']].map(([c, l]) =>
                <div key={c} style={{ textAlign: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: c, marginBottom: 6, border: c === '#1a1a1a' ? '1px solid rgba(255,255,255,0.2)' : 'none' }} />
                    <div style={{ ...dm, fontSize: 9, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>{l}</div>
                  </div>
                )}
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 20, marginBottom: 20 }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 28, color: '#C9A96E' }}>Geist Bold</div>
                <div style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>DM Sans Regular</div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Scientific', 'Warm', 'Minimal', 'Honest'].map((t) =>
                <Pill key={t} gold sm>{t}</Pill>
                )}
              </div>
            </div>
          </div>

          {/* Block B */}
          <div style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 64, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(201,169,110,0.1)', marginBottom: 80 }}>
            {/* Phone mockup */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 220, background: '#0d0d0d', borderRadius: 40, border: '3px solid rgba(255,255,255,0.1)', padding: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 16, color: '#C9A96E', textAlign: 'center', letterSpacing: '0.15em', marginBottom: 12 }}>GRANGE</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 3 }}>
                  {Array.from({ length: 9 }).map((_, i) =>
                  <div key={i} style={{ aspectRatio: 1, background: ['#1a1208', '#0f0d0a', '#1a1510', '#141008', '#0f0f0f', '#1a1510', '#0f0d0a', '#1a1208', '#141008'][i], border: '1px solid rgba(201,169,110,0.08)', borderRadius: 4 }} />
                  )}
                </div>
                <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 12 }}>❤ 4.2K avg &nbsp; 💬 312 avg &nbsp; ↗ 890 avg</div>
              </div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>B — Content & Community</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 48, lineHeight: 1.0, color: '#fff', margin: '0 0 28px' }}>We built content<br />that educated first,<br />sold second.</h3>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                The biggest mistake in skincare marketing is leading with a product. Customers need to trust the brand before they trust the formula.
                <br /><br />
                We built a content system around three content pillars: education (ingredient deep dives, skincare science), transformation (before/after journeys, routine results), and community (customer stories, skin positivity).
                <br /><br />
                Within 90 days, the brand's engagement rate hit 8.4% — nearly 7X the industry average.
              </p>
            </div>
          </div>

          {/* Block C */}
          <div style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 64, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(201,169,110,0.1)', marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>C — Meta Advertising</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 48, lineHeight: 1.0, color: '#fff', margin: '0 0 28px' }}>Ads that felt<br />like content.</h3>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                The most effective ads we ran didn't look like ads at all.
                <br /><br />
                We led with educational content — ingredient explainer posts, dermatologist-style tips, and honest skin transformation stories. These built awareness and trust at the top of the funnel.
                <br /><br />
                At the bottom, strong product offers with urgency and clear outcomes converted warm audiences into first-time buyers.
                <br /><br />
                The result was a 4.1X ROAS across the full 8-month campaign period.
              </p>
            </div>
            <div style={{ ...glass, border: '1px solid rgba(201,169,110,0.2)', padding: 36 }}>
              <div style={{ ...dm, fontSize: 10, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 24 }}>Meta Ads Performance</div>
              {[
              { label: 'Return on Ad Spend', val: '4.1X', pct: 85, color: '#C9A96E' },
              { label: 'Click Through Rate', val: '3.8%', pct: 70, color: '#0057FF' },
              { label: 'Cost Per Purchase', val: '-67%', pct: 65, color: '#00FF88' }].
              map((r) =>
              <div key={r.label} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{r.label}</span>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 15, color: '#fff' }}>{r.val}</span>
                  </div>
                  <ProgressBar pct={r.pct} color={r.color} active={execVisible} />
                </div>
              )}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, marginTop: 8 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                  { label: 'Awareness — 2.4M Reached', w: '100%', opacity: 0.15 },
                  { label: 'Consideration — 186K Engaged', w: '70%', opacity: 0.3 },
                  { label: 'Converted — 4,200 Purchases', w: '40%', opacity: 1, solid: true }].
                  map((f) =>
                  <div key={f.label} style={{ background: f.solid ? '#C9A96E' : `rgba(201,169,110,${f.opacity})`, width: f.w, borderRadius: 8, padding: '10px 16px', ...dm, fontSize: 12, color: f.solid ? '#0a0806' : 'rgba(255,255,255,0.7)', fontWeight: f.solid ? 600 : 400, alignSelf: 'flex-start', transition: 'width 1s ease' }}>
                      {f.label}
                    </div>
                  )}
                </div>
                <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>4.1X average return</div>
              </div>
            </div>
          </div>

          {/* Block D */}
          <div style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 64, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div style={{ background: '#111', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 16, padding: 24, zIndex: 1 }}>
                <div style={{ ...dm, fontSize: 10, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Influencer Results</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginBottom: 16 }}>14 Partnerships</div>
                {[['Total Reach', '2.4M'], ['Avg Engagement', '6.8%'], ['Content Pieces', '84']].map(([l, v]) =>
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{l}</span>
                    <span style={{ ...dm, fontSize: 14, color: '#fff', fontWeight: 500 }}>{v}</span>
                  </div>
                )}
              </div>
              <div style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20, marginTop: -12, marginLeft: 20 }}>
                <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>SEO Rankings Achieved</div>
                {[['best clean face serum', '#1'], ['barrier repair skincare', '#2'], ['science skincare routine', '#3']].map(([kw, rank]) =>
                <div key={kw} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{kw}</span>
                    <span style={{ ...geist, fontSize: 13, fontWeight: 700, color: '#00FF88' }}>{rank}</span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>D — Influencer & SEO</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 48, lineHeight: 1.0, color: '#fff', margin: '0 0 28px' }}>Borrowed trust.<br />Built authority.</h3>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                We identified 14 micro-influencers in the clean beauty space with highly engaged niche audiences between 8K and 80K followers.
                <br /><br />
                The brief was simple: be honest. No scripts. No forced enthusiasm. Just genuine 30-day skin journeys using Grange products documented authentically.
                <br /><br />
                These partnerships generated 2.4M impressions and — more importantly — content that continued converting for months after posting.
                <br /><br />
                Simultaneously, we built a skincare journal on the website targeting 60+ high-intent keywords, moving Grange to Page 1 for 22 of them within the first 4 months.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               07. GALLERY
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={galleryRef}>
        <div style={{ opacity: galleryVisible ? 1 : 0, transform: galleryVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Work" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px' }}>
            Eight months.<br />Every detail.
          </h2>
          <div style={{ columns: '3 280px', gap: 16 }}>
            {/* Instagram post */}
            <div style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, marginBottom: 16, breakInside: 'avoid', overflow: 'hidden' }}>
              <img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/7406721aa_1000164047.png" alt="Grange Vitamin C Serum" style={{ width: '100%', display: 'block' }} />
              <div style={{ background: '#0a0806', padding: '12px 16px' }}>
                <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>❤ 6.1K &nbsp; 💬 423 &nbsp; ↗ 1.2K</div>
              </div>
            </div>

            {/* SEO card */}
            <div style={{ background: '#111', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Organic Search Growth</div>
              <svg viewBox="0 0 200 80" style={{ width: '100%', marginBottom: 12 }}>
                <defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C9A96E" stopOpacity="0.3" /><stop offset="100%" stopColor="#C9A96E" stopOpacity="0" /></linearGradient></defs>
                <path d="M0,70 L30,62 L60,50 L90,40 L120,28 L150,18 L180,10 L200,6" stroke="#C9A96E" strokeWidth="2" fill="none" />
                <path d="M0,70 L30,62 L60,50 L90,40 L120,28 L150,18 L180,10 L200,6 L200,80 L0,80Z" fill="url(#gr)" />
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Month 1</span>
                <span style={{ ...geist, fontWeight: 700, fontSize: 16, color: '#00FF88' }}>+340% Organic</span>
                <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Month 8</span>
              </div>
            </div>

            {/* Meta performance card */}
            <div style={{ background: 'rgba(0,87,255,0.06)', border: '1px solid rgba(0,87,255,0.2)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Meta Campaign</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 48, color: '#fff' }}>4.1X</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginTop: 4, marginBottom: 20 }}>Return on Ad Spend</div>
              <div style={{ display: 'flex', gap: 10 }}>
                <Pill blue sm>380% Sales Growth</Pill>
                <Pill sm>-67% Cost/Sale</Pill>
              </div>
            </div>

            {/* Brand guide */}
            <div style={{ background: 'rgba(201,169,110,0.04)', border: '1px solid rgba(201,169,110,0.2)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Brand Color Palette</div>
              <div style={{ display: 'flex', gap: 0, borderRadius: 12, overflow: 'hidden', height: 60, marginBottom: 16 }}>
                {['#C9A96E', '#F5EDE0', '#1a1208', '#0057FF', '#00FF88'].map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
              </div>
              <div style={{ ...geist, fontSize: 28, fontWeight: 700, color: '#C9A96E' }}>Aa</div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Geist Bold · DM Sans Regular</div>
            </div>

            {/* Influencer metric */}
            <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Influencer Program</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff' }}>14</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 16 }}>Micro-influencer partnerships</div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>2.4M total impressions · 84 content pieces · 6.8% avg engagement</div>
            </div>

            {/* Email retention */}
            <div style={{ background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.15)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#00FF88', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Email & Retention</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff' }}>34%</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>Repeat purchase rate achieved</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               08. FINAL RESULTS
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={resultsRef}>
        <div style={{ opacity: resultsVisible ? 1 : 0, transform: resultsVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Results" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px' }}>
            Eight months.<br />
            <span style={{ color: '#C9A96E' }}>Transformative results.</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 2 }}>
            {[
            { n: '380%', label: 'Growth in Online Sales', sub: 'From baseline to close of campaign', gold: true },
            { n: '2.4M', label: 'Total Impressions', sub: 'Across social & influencer content' },
            { n: '4.1X', label: 'Return on Ad Spend', sub: 'Across full 8-month Meta campaign', gold: true },
            { n: '67%', label: 'Lower Cost Per Sale', sub: 'vs initial benchmarks' },
            { n: '8.4%', label: 'Engagement Rate', sub: '7X the industry average' },
            { n: '22', label: 'Page 1 Keywords', sub: 'In under 4 months' },
            { n: '34%', label: 'Repeat Purchase Rate', sub: 'Driven by email automation', gold: true },
            { n: '14', label: 'Influencer Partners', sub: '84 content pieces created' }].
            map((r, i) =>
            <div key={r.label} style={{
              background: r.gold ? 'rgba(201,169,110,0.06)' : '#0d0d0d',
              border: r.gold ? '1px solid rgba(201,169,110,0.25)' : '1px solid rgba(255,255,255,0.04)',
              padding: '36px 28px',
              borderRadius: 4
            }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 52, color: r.gold ? '#C9A96E' : '#fff', lineHeight: 1 }}>{r.n}</div>
                <div style={{ ...dm, fontSize: 15, color: '#fff', fontWeight: 500, marginTop: 10, marginBottom: 6 }}>{r.label}</div>
                <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{r.sub}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
               CTA
            ══════════════════════════════════════ */}
      <section style={{ padding: '100px 40px 120px', textAlign: 'center', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(0,87,255,0.1), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative' }}>
          <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 20 }}>Ready to Grow?</div>
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,7vw,88px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Your brand could<br />be the next story.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 48, maxWidth: 520, margin: '0 auto 48px' }}>
            Let's build something that grows, converts, and lasts.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...dm, fontSize: 16, fontWeight: 600, textDecoration: 'none', display: 'inline-block' }}>
              Start Your Project
            </Link>
            <Link to="/#work" data-hover style={{ background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 100, padding: '16px 40px', ...dm, fontSize: 16, textDecoration: 'none', display: 'inline-block' }}>
              ← Back to Work
            </Link>
          </div>
        </div>
      </section>

      {/* Footer line */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '24px 40px', display: 'flex', justifyContent: 'space-between', ...dm, fontSize: 13, color: 'rgba(255,255,255,0.3)', maxWidth: 1280, margin: '0 auto' }}>
        <span>XENARIQ · Case Study 002 — Grange</span>
        <span>© 2024 Xenariq. All rights reserved.</span>
      </div>
    </div>);

}