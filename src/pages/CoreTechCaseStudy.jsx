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
      <div ref={dot} style={{ position: 'fixed', width: 8, height: 8, background: '#fff', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9999 }} />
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
function CountUp({ target, suffix = '', decimals = 0, active }) {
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
  return <>{display}{suffix}</>;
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
const purple = '#7B2FBE';
const purpleLight = '#9B4FDE';

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

function Pill({ children, blue, green, accent, sm }) {
  const bg = blue ? 'rgba(0,87,255,0.12)' : green ? 'rgba(0,255,136,0.12)' : accent ? `${purple}20` : 'rgba(255,255,255,0.06)';
  const color = blue ? '#0057FF' : green ? '#00FF88' : accent ? purpleLight : 'rgba(255,255,255,0.75)';
  const border = blue ? '1px solid rgba(0,87,255,0.4)' : green ? '1px solid rgba(0,255,136,0.3)' : accent ? `1px solid ${purple}60` : '1px solid rgba(255,255,255,0.1)';
  return (
    <span style={{ background: bg, color, border, borderRadius: 100, padding: sm ? '5px 12px' : '6px 16px', fontSize: sm ? 11 : 13, ...dm, whiteSpace: 'nowrap', display: 'inline-block' }}>
      {children}
    </span>);

}

export default function CoreTechCaseStudy() {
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
        .hcard{transition:all 0.3s ease}.hcard:hover{transform:translateY(-4px);border-color:${purple}80!important}
        .scard{transition:all 0.3s ease}.scard:hover{transform:translateY(-4px);border-color:${purple}50!important}
        .ccard{transition:all 0.3s ease}.ccard:hover{transform:translateX(4px)}
        .gcard{transition:all 0.3s ease}.gcard:hover{transform:scale(1.02);border-color:${purple}50!important}
        @media(max-width:768px){.two-col{grid-template-columns:1fr!important}.four-col{grid-template-columns:1fr 1fr!important}.exec-grid{grid-template-columns:1fr!important}}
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
        <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: `radial-gradient(circle, ${purple}, transparent)`, opacity: 0.07, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 100, right: 80, width: 400, height: 400, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.05, borderRadius: '50%', pointerEvents: 'none' }} />

        {/* Top label row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48, flexWrap: 'wrap', gap: 12, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['B2B Software', 'Completed Project', '2024'].map((t) =>
            <span key={t} style={{ background: '#1a1a1a', border: `1px solid ${purple}60`, borderRadius: 100, padding: '6px 16px', fontSize: 12, ...dm, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>{t}</span>
            )}
          </div>
          <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>Case Study 003</span>
        </div>

        {/* Headline */}
        <div style={{ opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s ease', transitionDelay: '0.15s' }}>
          <h1 style={{ ...geist, fontWeight: 800, fontSize: 'clamp(56px,10vw,130px)', lineHeight: 0.9, letterSpacing: '-0.04em', margin: '0 0 4px', color: '#fff' }}>CoreTech</h1>
          <div style={{ width: 120, height: 2, background: `linear-gradient(90deg, ${purple}, transparent)`, margin: '20px 0 24px' }} />
          <p style={{ ...geist, fontSize: 'clamp(16px,2.5vw,30px)', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, maxWidth: 720, margin: '0 0 32px' }}>
            How a B2B SaaS company built a scalable pipeline machine — tripling demo bookings and turning LinkedIn into their highest-converting acquisition channel.
          </p>
        </div>

        {/* Services pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 56, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.3s' }}>
          {['LinkedIn Marketing', 'Email Automation', 'Content Strategy', 'Thought Leadership', 'Lead Nurturing', 'CRO'].map((s) =>
          <span key={s} style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '6px 16px', fontSize: 13, ...dm, color: 'rgba(255,255,255,0.8)' }}>{s}</span>
          )}
        </div>

        {/* Hero metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 16, marginBottom: 80 }}>
          {[
          { num: 180, suffix: '%', label: 'More Demo Bookings', accent: true },
          { num: 3.2, suffix: 'X', label: 'Email ROI', decimals: 1 },
          { num: 12, suffix: 'K', label: 'LinkedIn Reach' },
          { num: 42, suffix: '%', label: 'Lower Cost Per Lead', accent: true }].
          map((m, i) =>
          <div key={i} style={{ ...glass, border: `1px solid ${m.accent ? purple + '50' : 'rgba(255,255,255,0.07)'}`, borderRadius: 16, padding: '28px 24px', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease', transitionDelay: `${0.4 + i * 0.15}s` }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 52, lineHeight: 1, color: m.accent ? purpleLight : '#fff' }}>
                <CountUp target={m.num} suffix={m.suffix} decimals={m.decimals} active={heroActive} />
              </div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>{m.label}</div>
            </div>
          )}
        </div>

        {/* Hero mockup */}
        <div style={{ position: 'relative', opacity: heroActive ? 1 : 0, transition: 'opacity 1s ease', transitionDelay: '0.9s' }}>
          {/* Floating cards */}
          <div style={{ position: 'absolute', top: -20, right: -8, zIndex: 10, animation: 'floatA 7s ease-in-out infinite', background: 'rgba(12,12,12,0.92)', backdropFilter: 'blur(20px)', border: `1px solid ${purple}40`, borderRadius: 16, padding: '20px 24px', minWidth: 200 }}>
            <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 6 }}>Pipeline Generated</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 28, color: '#fff', marginBottom: 8 }}>$2.4M</div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', marginBottom: 8 }}>
              {[30, 45, 55, 70, 90].map((h, i) =>
              <div key={i} style={{ width: 14, height: h * 0.5, background: purple, borderRadius: 3, opacity: 0.5 + i * 0.1 }} />
              )}
            </div>
            <div style={{ ...dm, fontSize: 12, color: '#00FF88' }}>+180% demo bookings</div>
          </div>

          <div style={{ position: 'absolute', bottom: 24, left: -8, zIndex: 10, animation: 'floatB 9s ease-in-out infinite', background: 'rgba(12,12,12,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '18px 22px' }}>
            <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Email Open Rate</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 26, color: '#fff', marginBottom: 4 }}>48.3%</div>
            <div style={{ ...dm, fontSize: 12, color: '#00FF88' }}>↑ Industry avg: 21.5%</div>
          </div>

          

          

          <div style={{ position: 'absolute', top: '40%', right: -8, zIndex: 10, animation: 'floatC 11s ease-in-out infinite', background: 'rgba(12,12,12,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px 20px' }}>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>LinkedIn SSI Score</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff' }}>78/100</div>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Top 5% in industry</div>
          </div>

          {/* Browser frame */}
          <div style={{ borderRadius: 24, border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,0.6)', aspectRatio: '16/9' }}>
            <img
              src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/27ad950c1_Untitleddesign2.png"
              alt="CoreTech website"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
            
          </div>
        </div>
      </section>

      {/* ══ 02. CLIENT OVERVIEW ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={overviewRef}>
        <div style={{ opacity: overviewVisible ? 1 : 0, transform: overviewVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Client Overview" />

          {/* Brand block */}
          <div style={{ background: '#0f0f0f', border: `1px solid ${purple}25`, borderRadius: 24, padding: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 24 }}>
            <div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 56, color: purpleLight, lineHeight: 1 }}>CoreTech</div>
              <div style={{ ...dm, fontSize: 18, fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', marginTop: 12, marginBottom: 24 }}>Close Deals Faster. Scale Without Limits.</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[80, 50, 30].map((w, i) =>
                <div key={i} style={{ width: w, height: 2, background: purple, opacity: [0.4, 0.25, 0.12][i], borderRadius: 2 }} />
                )}
              </div>
            </div>
            <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, margin: 0 }}>
              CoreTech is a B2B SaaS company offering a sales intelligence and pipeline management platform built for mid-market and enterprise teams.
              <br /><br />
              Founded in 2021, the product was technically strong with genuine traction — but the company had no systematic approach to demand generation, relying entirely on referrals and inbound leads from word-of-mouth.
            </p>
          </div>

          {/* Overview cards */}
          <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
            {[
            { icon: '◈', label: 'Industry', val: 'B2B SaaS / Sales Tech', accent: true },
            { icon: '◷', label: 'Project Duration', val: '9 Months' },
            { icon: '◎', label: 'Market', val: 'Mid-Market & Enterprise' },
            { icon: '▲', label: 'Primary Goal', val: 'Pipeline & Demo Growth' },
            { icon: '✦', label: 'Channels', val: 'LinkedIn · Email · Content' }].
            map((c) =>
            <div key={c.label} className="hcard" style={{ background: '#111', border: `1px solid ${c.accent ? purple + '40' : 'rgba(255,255,255,0.06)'}`, borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 20, color: c.accent ? purpleLight : 'rgba(255,255,255,0.6)', marginBottom: 10 }}>{c.icon}</div>
                <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{c.label}</div>
                <div style={{ ...dm, fontSize: 14, color: '#fff', fontWeight: 500 }}>{c.val}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ 03. THE CHALLENGE ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={challengeRef}>
        <div style={{ opacity: challengeVisible ? 1 : 0, transform: challengeVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Challenge" />
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'start' }}>
            <div>
              <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 32px' }}>
                A powerful product.<br />An invisible brand.
              </h2>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                CoreTech had built something genuinely valuable — a sales platform that enterprise teams loved once they saw it. The product practically sold itself in demos.
                <br /><br />
                The problem was getting people to the demo. The company had no content presence, no LinkedIn strategy, and no email nurture system. Every lead was reactive.
                <br /><br />
                In B2B SaaS, trust is earned before a call is ever booked. Without thought leadership, educational content, and a systematic outreach approach, even the best product stays invisible.
                <br /><br />
                That's the problem Xenariq was brought in to solve.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
              { n: '01', title: 'No Content Presence', body: 'Zero thought leadership content. No blog, no LinkedIn strategy, no articles positioning the team as experts in their space.' },
              { n: '02', title: 'Referral Dependency', body: 'Over 80% of new business came from referrals — high quality but completely unpredictable and unscalable.' },
              { n: '03', title: 'No Email Infrastructure', body: 'No automated sequences, no nurture flows, and no system for turning cold leads into warm pipeline.' },
              { n: '04', title: 'Long Sales Cycle with No Support', body: 'A 60–90 day sales cycle with no content to support prospects during the consideration phase.' }].
              map((c) =>
              <div key={c.n} className="ccard" style={{ background: '#111', borderLeft: `2px solid ${purple}`, border: `1px solid rgba(255,255,255,0.04)`, borderLeftWidth: 2, borderLeftColor: purple, borderRadius: 12, padding: '20px 24px' }}>
                  <div style={{ ...dm, fontSize: 12, color: purpleLight, marginBottom: 6 }}>{c.n} — {c.title}</div>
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
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            We didn't guess.<br />We researched.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', fontStyle: 'italic', marginBottom: 60 }}>
            Six weeks of deep B2B research before writing a single word of content or sending a single email.
          </p>
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Card 1 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 22, color: purpleLight, marginBottom: 16 }}>◎</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>ICP & Buyer Research</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Defined 3 core Ideal Customer Profiles — mapped by company size, tech stack, pain points, and buying committee structure. Identified the real decision-makers and their content preferences.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['VP of Sales (50–500 headcount)', 'RevOps Leaders (Enterprise)', 'Founders / Sales-led GTM Teams'].map((p) =>
                <span key={p} style={{ background: `${purple}15`, border: `1px solid ${purple}40`, borderRadius: 100, padding: '8px 18px', ...dm, fontSize: 13, color: purpleLight, display: 'inline-block' }}>{p}</span>
                )}
              </div>
            </div>

            {/* Card 2 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 22, color: purpleLight, marginBottom: 16 }}>◈</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Competitive Landscape</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Audited 10 direct competitors — their LinkedIn presence, content pillars, email sequences, positioning, and community strategy. Found significant gaps in authentic, non-salesy thought leadership.
              </p>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>Content Gaps Identified:</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Real Deal Stories', 'Framework Content', 'Anti-hype Positioning'].map((t) =>
                <Pill key={t} accent sm>{t}</Pill>
                )}
              </div>
            </div>

            {/* Card 3 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 22, color: purpleLight, marginBottom: 16 }}>✦</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Keyword & SEO Research</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>
                Mapped 50+ B2B intent keywords across decision-stage searches. Identified high-value comparison and alternative queries that competitors had ignored entirely.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['best sales intelligence tool', 'CRM alternatives for enterprise', 'pipeline management software', 'sales forecasting platform', 'B2B prospecting tools'].map((k) =>
                <span key={k} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '5px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{k}</span>
                )}
              </div>
            </div>

            {/* Card 4 */}
            <div style={{ ...glass, padding: 36 }}>
              <div style={{ fontSize: 22, color: purpleLight, marginBottom: 16 }}>◷</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>Buyer Journey Mapping</div>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 24 }}>
                Mapped the full B2B buying journey — from problem awareness to internal approval. Identified exactly where prospects stalled and what content would move them forward.
              </p>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {['Aware', 'Educate', 'Evaluate', 'Demo', 'Close'].map((s, i, arr) =>
                <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: purple, marginBottom: 6 }} />
                      <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap' }}>{s}</span>
                    </div>
                    {i < arr.length - 1 && <div style={{ height: 1, flex: 1, borderTop: `1px dashed ${purple}60`, marginBottom: 16 }} />}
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
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            Built to earn trust<br />before the first call.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.7)', marginBottom: 60 }}>
            A complete B2B demand generation system — authority, awareness, nurture, and conversion. All working together.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {[
            { n: '01', title: 'Thought Leadership Content', body: "Built a LinkedIn content system around CoreTech's founders — frameworks, real deal breakdowns, and contrarian takes that resonated with VP Sales audiences.", outcome: '→ 12K Monthly LinkedIn Reach', first: true },
            { n: '02', title: 'Email Nurture Architecture', body: 'Designed a full email infrastructure — cold outreach sequences, demo follow-up flows, and long-cycle nurture tracks for prospects who went cold.', outcome: '→ 48.3% Average Open Rate' },
            { n: '03', title: 'Content Marketing & SEO', body: 'Published high-intent blog content targeting comparison and alternative keywords. Built pillar pages that captured decision-stage traffic.', outcome: '→ Page 1 for 18 Keywords' },
            { n: '04', title: 'LinkedIn Outreach System', body: 'Built a structured outreach system targeting ICPs with value-first messaging — no pitch, no features. Led with insight.', outcome: '→ 34% Connection Acceptance Rate' },
            { n: '05', title: 'Sales Enablement Content', body: 'Created a library of case studies, ROI calculators, and objection-handling content to support the sales team during the 60–90 day cycle.', outcome: '→ 22% Faster Sales Cycle' },
            { n: '06', title: 'Conversion Optimization', body: "Rebuilt the demo booking flow — cleaner value proposition, social proof placement, and a frictionless calendar embed that tripled the landing page's conversion rate.", outcome: '→ 3.1X Landing Page CVR' }].
            map((c) =>
            <div key={c.n} className="scard" style={{ background: '#111', border: `1px solid ${c.first ? purple + '40' : 'rgba(255,255,255,0.06)'}`, borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ background: c.first ? purple : 'transparent', border: c.first ? 'none' : `1px solid ${purple}60`, color: c.first ? '#fff' : purpleLight, borderRadius: 100, padding: '4px 14px', ...geist, fontSize: 13, fontWeight: 700, alignSelf: 'flex-start' }}>{c.n}</span>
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
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            How we built it.<br />Step by step.
          </h2>

          {/* Block A */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>A — LinkedIn & Thought Leadership</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>We made the<br />founders the product.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                In B2B SaaS, people buy from people they trust. We turned CoreTech's founders into recognizable voices in the sales tech space — posting 4x per week with frameworks, real stories, and sharp takes.
                <br /><br />
                Content was structured around three pillars: insight (what most sales leaders get wrong), evidence (real pipeline data and outcomes), and frameworks (actionable tools readers could use immediately).
                <br /><br />
                Within 4 months, the founders had become the most-followed voices in their specific niche — and inbound requests for demos started arriving directly through LinkedIn DMs.
              </p>
            </div>
            <div style={{ ...glass, border: `1px solid ${purple}30`, padding: 32 }}>
              <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>LinkedIn Performance</div>
              {[
              { label: 'Profile Views Growth', val: '+340%', pct: 88, color: purple },
              { label: 'Post Impressions/Mo', val: '12K', pct: 72, color: '#0057FF' },
              { label: 'Inbound DM Leads', val: '+220%', pct: 65, color: '#00FF88' }].
              map((r) =>
              <div key={r.label} style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{r.label}</span>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: '#fff' }}>{r.val}</span>
                  </div>
                  <ProgressBar pct={r.pct} color={r.color} active={execVisible} />
                </div>
              )}
              <div style={{ marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Pill accent sm>4 Posts/Week</Pill>
                <Pill sm>3 Content Pillars</Pill>
                <Pill blue sm>Top 5% SSI</Pill>
              </div>
            </div>
          </div>

          {/* Block B */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 80 }}>
            {/* Email mockup */}
            <div style={{ background: '#0f0f0f', border: `1px solid ${purple}20`, borderRadius: 20, overflow: 'hidden' }}>
              <div style={{ background: '#141414', padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                📧 Email Sequence — Day 1 of 7
              </div>
              <div style={{ padding: 28 }}>
                <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>
                  <span>From: </span><span style={{ color: purpleLight }}>james@coretech.io</span>
                  <br /><span>Subject: </span><span style={{ color: '#fff' }}>The pipeline metric most sales leaders ignore</span>
                </div>
                <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  Hi [First Name],<br /><br />
                  Most sales leaders obsess over deal count. The ones who consistently hit quota obsess over <em style={{ color: purpleLight }}>deal velocity</em>.<br /><br />
                  I wrote a breakdown of how 3 enterprise teams we've worked with cut their sales cycle by 30%+ without changing their headcount...<br /><br />
                  <span style={{ color: purpleLight, textDecoration: 'underline' }}>Read the full breakdown →</span>
                </div>
                <div style={{ marginTop: 20, padding: '12px 16px', background: `${purple}15`, border: `1px solid ${purple}30`, borderRadius: 10, ...dm, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                  Open Rate: <span style={{ color: '#00FF88', fontWeight: 600 }}>52.4%</span> &nbsp;·&nbsp; Reply Rate: <span style={{ color: '#00FF88', fontWeight: 600 }}>8.1%</span>
                </div>
              </div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>B — Email Infrastructure</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Emails that felt<br />like conversations.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                Every email sequence was built on one principle: give value before you ask for anything.
                <br /><br />
                Cold outreach led with insight — sharing frameworks and data points relevant to the prospect's specific role. Follow-up sequences delivered educational content that built trust over time.
                <br /><br />
                We built 6 distinct sequences: cold outreach, demo no-show re-engagement, post-demo nurture, long-cycle follow-up, win-back, and referral request.
                <br /><br />
                The result was a 48.3% average open rate across all sequences — more than double the B2B industry average.
              </p>
            </div>
          </div>

          {/* Block C */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>C — Content & SEO</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Content that<br />ranked and converted.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                We built CoreTech's blog into a genuine demand-generation asset — not vanity content, but articles targeting the exact searches their buyers made during evaluation.
                <br /><br />
                Every article had two jobs: rank for a high-intent keyword and guide the reader to book a demo. Pillar pages on "best sales intelligence tools" and "CRM alternatives" captured comparison-stage traffic that converted at 4.2%.
                <br /><br />
                Within 6 months, 18 articles were ranking on Page 1, and organic became the company's second-largest source of qualified leads.
              </p>
            </div>
            <div style={{ ...glass, border: `1px solid ${purple}20`, padding: 32 }}>
              <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>SEO Rankings Achieved</div>
              {[['best sales intelligence software', '#2'], ['pipeline management platform', '#1'], ['CRM alternative enterprise', '#3'], ['sales forecasting tool B2B', '#4']].map(([kw, r]) =>
              <div key={kw} style={{ display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{kw}</span>
                  <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: '#00FF88' }}>{r}</span>
                </div>
              )}
              <div style={{ marginTop: 20 }}>
                <svg viewBox="0 0 220 50" style={{ width: '100%', height: 50 }}>
                  <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={purple} stopOpacity="0.3" /><stop offset="100%" stopColor={purple} stopOpacity="0" /></linearGradient></defs>
                  <path d="M0,48 L40,38 L80,28 L120,18 L160,10 L220,3" stroke={purple} strokeWidth="2" fill="none" />
                  <path d="M0,48 L40,38 L80,28 L120,18 L160,10 L220,3 L220,50 L0,50Z" fill="url(#pg)" />
                </svg>
                <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginTop: 4 }}>+340% Organic Traffic Growth</div>
              </div>
            </div>
          </div>

          {/* Block D */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 60, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div style={{ background: '#111', border: `1px solid ${purple}25`, borderRadius: 16, padding: 24, zIndex: 1 }}>
                <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Sales Enablement Library</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 28, color: '#fff', marginBottom: 16 }}>24 Assets Created</div>
                {[['Case Studies', '8 published'], ['ROI Calculators', '3 built'], ['Objection Guides', '6 documents'], ['Comparison Pages', '7 live']].map(([l, v]) =>
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{l}</span>
                    <span style={{ ...dm, fontSize: 13, color: '#fff', fontWeight: 500 }}>{v}</span>
                  </div>
                )}
              </div>
              <div style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20, marginTop: -12, marginLeft: 20 }}>
                <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Sales Cycle Impact</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 28, color: '#fff' }}>-22%</div>
                <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Faster time to close</div>
              </div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>D — Sales Enablement</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Content that<br />closed deals.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                A long B2B sales cycle is only a problem if prospects go quiet. We built a library of assets that gave the sales team something valuable to send at every stage of the funnel.
                <br /><br />
                Case studies answered "does this work for companies like ours?" ROI calculators answered "what's the business case?" Objection guides equipped the sales team for every stall.
                <br /><br />
                The result was a 22% reduction in sales cycle length — not from rushing prospects, but from giving them everything they needed to build internal consensus faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 07. GALLERY ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={galleryRef}>
        <div style={{ opacity: galleryVisible ? 1 : 0, transform: galleryVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Work" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px' }}>
            Nine months.<br />Every detail.
          </h2>
          <div style={{ columns: '3 260px', gap: 16 }}>
            <div className="gcard" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, marginBottom: 16, breakInside: 'avoid', overflow: 'hidden', background: '#111' }}>
              <img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/a3f3eb12e_1000164080.png" alt="CoreTech Ad" style={{ width: '100%', display: 'block' }} />
              <div style={{ display: 'flex', gap: 16, padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, ...dm, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                  23.8K
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, ...dm, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  2.2K
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, ...dm, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                  80
                </div>
              </div>
            </div>

            <div className="gcard" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Demo Booking Rate</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 40, color: '#fff', marginBottom: 4 }}>3.1X</div>
              <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginBottom: 16 }}>Landing page conversion increase</div>
              <svg viewBox="0 0 200 60" style={{ width: '100%', height: 60 }}>
                <defs><linearGradient id="pg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={purple} stopOpacity="0.3" /><stop offset="100%" stopColor={purple} stopOpacity="0" /></linearGradient></defs>
                <path d="M0,55 L40,44 L80,34 L120,22 L160,12 L200,4" stroke={purple} strokeWidth="2" fill="none" />
                <path d="M0,55 L40,44 L80,34 L120,22 L160,12 L200,4 L200,60 L0,60Z" fill="url(#pg2)" />
              </svg>
            </div>

            <div className="gcard" style={{ background: `${purple}10`, border: `1px solid ${purple}30`, borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Pipeline Generated</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 44, color: '#fff' }}>$2.4M</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginTop: 4, marginBottom: 16 }}>Total qualified pipeline</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Pill accent sm>+180% Demos</Pill>
                <Pill blue sm>3.2X Email ROI</Pill>
              </div>
            </div>

            <div className="gcard" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Content Performance</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80, marginBottom: 16 }}>
                {[0.3, 0.48, 0.6, 0.74, 0.88, 1].map((h, i) =>
                <div key={i} style={{ flex: 1, height: 80 * h, background: purple, borderRadius: '4px 4px 0 0', opacity: 0.4 + h * 0.6 }} />
                )}
              </div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>18 articles ranking Page 1 within 6 months</div>
            </div>

            <div className="gcard" style={{ background: '#0f0f0f', border: `1px solid ${purple}20`, borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Email Program</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff' }}>48.3%</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 12 }}>Average open rate across all sequences</div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>6 sequences · 24 emails · 3.2X ROI</div>
            </div>

            <div className="gcard" style={{ background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.15)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#00FF88', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Sales Cycle</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff' }}>-22%</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>Faster time to close with enablement content</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 08. RESULTS ══ */}
      <section style={{ padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={resultsRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, background: `radial-gradient(ellipse, ${purple}12, transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', opacity: resultsVisible ? 1 : 0, transform: resultsVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease', position: 'relative' }}>
          <SectionLabel text="The Results" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,7vw,88px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px', textAlign: 'center' }}>
            Numbers that<br /><span style={{ color: purpleLight }}>changed the business.</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 4, marginBottom: 48 }}>
            {[
            { n: 180, s: '%', label: 'More Demo Bookings', ctx: 'From 40 to 112 demos per month', acc: true },
            { n: 3.2, s: 'X', label: 'Email ROI', ctx: 'Every $1 of email spend returned $3.20', dec: 1 },
            { n: 12, s: 'K', label: 'Monthly LinkedIn Reach', ctx: 'Organic, earned reach per month' },
            { n: 42, s: '%', label: 'Lower Cost Per Lead', ctx: 'Down from $340 to $197 CPL', acc: true },
            { n: 2.4, s: 'M', label: 'Pipeline Generated', ctx: '$2.4M in qualified opportunities', dec: 1, acc: true },
            { n: 22, s: '%', label: 'Faster Sales Cycle', ctx: 'Reduced from 82 to 64 days avg' }].
            map((r, i) =>
            <div key={i} className="hcard" style={{ background: r.acc ? `${purple}08` : '#0d0d0d', border: r.acc ? `1px solid ${purple}30` : '1px solid rgba(255,255,255,0.04)', borderRadius: 4, padding: '36px 28px' }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 56, lineHeight: 1, color: r.acc ? purpleLight : '#fff' }}>
                  <CountUp target={r.n} suffix={r.s} decimals={r.dec} active={resultsVisible} />
                </div>
                <div style={{ ...dm, fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 12, marginBottom: 6 }}>{r.label}</div>
                <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{r.ctx}</div>
              </div>
            )}
          </div>
          {/* Monthly chart */}
          <div style={{ ...glass, border: `1px solid ${purple}20`, borderRadius: 20, padding: 40 }}>
            <div style={{ ...dm, fontSize: 13, color: purpleLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 24 }}>Monthly Demo Bookings Growth</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', height: 120 }}>
              {[0.28, 0.38, 0.52, 0.65, 0.8, 0.9, 0.95, 1, 1].map((h, i) =>
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: '100%', height: 120 * h, background: purple, borderRadius: '6px 6px 0 0', opacity: 0.4 + h * 0.6 }} />
                  <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>M{i + 1}</span>
                </div>
              )}
            </div>
            <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 16 }}>Demos: 40 → 112/month &nbsp;·&nbsp; +180% over 9 months</div>
          </div>
        </div>
      </section>

      {/* ══ 09. KEY INSIGHTS ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={insightsRef}>
        <div style={{ opacity: insightsVisible ? 1 : 0, transform: insightsVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Key Insights" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,64px)', lineHeight: 0.92, color: '#fff', margin: '0 0 48px' }}>What we learned.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
            {[
            { n: '01', title: 'Founders Are the Best Content', body: 'LinkedIn content from real founders with real opinions outperformed branded content by 6X. Authenticity is the only algorithm that matters in B2B.' },
            { n: '02', title: 'Email Is Still King in B2B', body: 'A well-constructed email sequence outperformed every other channel for demo conversion. The key was leading with insight, not features.' },
            { n: '03', title: 'Long Cycles Need Content Support', body: 'Every week without a touchpoint is a week a competitor fills. Sales enablement content kept CoreTech top-of-mind through a 60-day cycle.' },
            { n: '04', title: 'SEO Is Demand Capture, Not Creation', body: "People searching 'best sales intelligence platform' are already ready to buy. Ranking for those terms was the highest-ROI investment of the entire program." }].
            map((c) =>
            <div key={c.n} style={{ background: '#111', borderLeft: `2px solid ${purple}`, border: '1px solid rgba(255,255,255,0.04)', borderLeftWidth: 2, borderLeftColor: purple, borderRadius: 16, padding: 32 }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: purpleLight, marginBottom: 16 }}>{c.n}</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 18, color: '#fff', marginBottom: 12 }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>{c.body}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ 10. TESTIMONIAL ══ */}
      <section style={{ padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={testRef}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, background: `radial-gradient(ellipse, ${purple}10, transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', opacity: testVisible ? 1 : 0, transition: 'all 0.9s ease', position: 'relative', textAlign: 'center' }}>
          <div style={{ ...geist, fontSize: 120, color: purple, opacity: 0.2, lineHeight: 0.8, marginBottom: 32, position: 'absolute', top: -20, left: 0 }}>"</div>
          <blockquote style={{ ...geist, fontWeight: 700, fontStyle: 'italic', fontSize: 'clamp(18px,2.5vw,30px)', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6, margin: '0 0 48px', position: 'relative' }}>
            We had a product that closed at 60% once people got into a demo. The problem was getting them there.
            <br /><br />
            Xenariq built us a demand generation engine from scratch — LinkedIn, email, content, the full stack. Within 6 months our demo volume had nearly tripled and we were getting inbound requests from exactly the companies we wanted to work with.
            <br /><br />
            The pipeline they helped us build closed deals that paid for the entire program many times over.
          </blockquote>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '14px 28px' }}>
            <div className="w-28 h-28 rounded-full overflow-hidden flex-shrink-0"><img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/f77a70eeb_Untitleddesign21.png" alt="Claire Bennett" className="w-full h-full object-cover" /></div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 17, color: '#fff' }}>Claire Bennett</div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>CMO, CoreTech</div>
              <div style={{ color: purpleLight, fontSize: 14 }}>★★★★★</div>
            </div>
            <div style={{ background: `${purple}20`, border: `1px solid ${purple}50`, borderRadius: 100, padding: '5px 14px', ...geist, fontSize: 13, color: purpleLight, marginLeft: 8 }}>CoreTech</div>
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

      {/* ══ 12. CTA ══ */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: `radial-gradient(ellipse, ${purple}12, transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <SectionLabel text="Ready to Grow?" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(44px,7vw,88px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Ready to build<br />your growth story?
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', marginBottom: 48, maxWidth: 520, margin: '0 auto 48px' }}>
            Let's discuss how Xenariq can help your business attract more customers, generate more pipeline, and scale predictably.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 17, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 40px rgba(0,87,255,0.3)' }}>
              Book a Strategy Call
            </Link>
            <Link to="/#contact" data-hover style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 17, textDecoration: 'none' }}>
              Send a Message
            </Link>
          </div>
          <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
            No pitch. No pressure. Just a conversation about your growth.
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${purple}30`, padding: '24px 40px', display: 'flex', justifyContent: 'space-between', ...dm, fontSize: 13, color: 'rgba(255,255,255,0.35)', maxWidth: 1280, margin: '0 auto' }}>
        <span style={{ ...geist, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>XENARIQ</span>
        <span>© 2025 Xenariq. All rights reserved.</span>
      </footer>
    </div>);

}