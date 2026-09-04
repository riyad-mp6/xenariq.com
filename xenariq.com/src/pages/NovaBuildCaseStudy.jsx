import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    const move = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + 'px'; dot.current.style.top = e.clientY + 'px'; }
      if (ring.current) { ring.current.style.left = e.clientX + 'px'; ring.current.style.top = e.clientY + 'px'; }
    };
    const over = (e) => { if (e.target.closest('a,button,[data-hover]')) setHovered(true); };
    const out = () => setHovered(false);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out); };
  }, []);
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;
  return (
    <>
      <div ref={dot} style={{ position: 'fixed', width: 8, height: 8, background: '#fff', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9999 }} />
      <div ref={ring} style={{ position: 'fixed', width: hovered ? 40 : 28, height: hovered ? 40 : 28, border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9998, transition: 'width .3s,height .3s', mixBlendMode: 'difference' }} />
    </>
  );
}

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function CountUp({ target, suffix = '', prefix = '', decimals = 0, active }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (1600 / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(start);
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  const display = decimals ? val.toFixed(decimals) : Math.floor(val);
  return <>{prefix}{display}{suffix}</>;
}

function ProgressBar({ pct, color, active }) {
  return (
    <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', marginTop: 8 }}>
      <div style={{ height: '100%', borderRadius: 2, background: color, width: active ? `${pct}%` : '0%', transition: 'width 1.2s ease' }} />
    </div>
  );
}

const geist = { fontFamily: "'Geist','DM Sans',system-ui,sans-serif" };
const dm = { fontFamily: "'DM Sans',sans-serif" };
const glass = { background: 'rgba(184,134,11,0.02)', border: '1px solid rgba(184,134,11,0.1)', borderRadius: 20 };
const gold = '#B8860B';
const goldLight = '#D4A017';
const goldPale = '#E8D5A3';

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

export default function NovaBuildCaseStudy() {
  const [heroActive, setHeroActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroActive(true), 300);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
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
        @keyframes floatD{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .hcard{transition:all 0.3s ease}.hcard:hover{transform:translateY(-4px);border-color:rgba(184,134,11,0.4)!important}
        .scard{transition:all 0.3s ease}.scard:hover{transform:translateY(-4px);border-color:rgba(184,134,11,0.3)!important}
        .ccard{transition:all 0.3s ease}.ccard:hover{transform:translateX(4px)}
        .gcard{transition:all 0.3s ease}.gcard:hover{transform:scale(1.02);border-color:rgba(184,134,11,0.4)!important}
        .rcard{transition:all 0.3s ease}.rcard:hover{border-color:rgba(184,134,11,0.3)!important;transform:translateY(-2px)}
        @media(max-width:768px){.two-col{grid-template-columns:1fr!important}.five-col{grid-template-columns:1fr 1fr!important}.exec-grid{grid-template-columns:1fr!important}.hero-h{font-size:60px!important}.sec-h{font-size:40px!important}}
      `}</style>

      <Cursor />

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, padding: '0 40px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled ? 'rgba(8,8,8,0.88)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none', transition: 'all 0.4s ease' }}>
        <span style={{ ...geist, fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>XENARIQ</span>
        <Link to="/#work" style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }} data-hover>← Back to Work</Link>
      </nav>

      {/* ══ 01. HERO ══ */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 40px 80px', position: 'relative', overflow: 'hidden', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ position: 'absolute', top: '45%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: `radial-gradient(circle, ${gold}, transparent)`, opacity: 0.06, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 100, right: 80, width: 380, height: 380, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.04, borderRadius: '50%', pointerEvents: 'none' }} />

        {/* Top label row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48, flexWrap: 'wrap', gap: 12, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['Luxury Real Estate', 'Completed Project', '2024'].map((t) => (
              <span key={t} style={{ background: '#1a1a12', border: `1px solid rgba(184,134,11,0.4)`, borderRadius: 100, padding: '6px 16px', fontSize: 12, ...dm, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>{t}</span>
            ))}
          </div>
          <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>Case Study 004</span>
        </div>

        {/* Headline */}
        <div style={{ opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s ease', transitionDelay: '0.15s' }}>
          <h1 className="hero-h" style={{ ...geist, fontWeight: 800, fontSize: 'clamp(60px,10vw,130px)', lineHeight: 0.9, letterSpacing: '-0.04em', margin: '0 0 16px', color: '#fff' }}>NovaBuild</h1>
          <div style={{ marginBottom: 24 }}>
            <div style={{ width: 160, height: 2, background: `linear-gradient(90deg, ${gold}, transparent)`, borderRadius: 2 }} />
            <div style={{ width: 80, height: 1, background: `linear-gradient(90deg, ${gold}, transparent)`, opacity: 0.4, marginTop: 6, borderRadius: 2 }} />
          </div>
          <p style={{ ...geist, fontSize: 'clamp(16px,2.2vw,28px)', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, maxWidth: 680, margin: '0 0 32px' }}>
            How a luxury real estate agency generated $34M in attributed property enquiries through strategic digital marketing in 7 months.
          </p>
        </div>

        {/* Services pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 56, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.3s' }}>
          {['Meta Advertising', 'Google Ads', 'SEO & Local Search', 'Content Marketing', 'Landing Page Optimisation', 'Email Marketing'].map((s) => (
            <span key={s} style={{ background: '#1a1a12', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '6px 16px', fontSize: 13, ...dm, color: 'rgba(255,255,255,0.8)' }}>{s}</span>
          ))}
        </div>

        {/* Hero metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 16, marginBottom: 80 }}>
          {[
            { prefix: '$', num: 34, suffix: 'M', label: 'Property Enquiry Value', gold: true },
            { num: 284, suffix: '%', label: 'Increase in Qualified Leads' },
            { num: 52, suffix: '%', label: 'Lower Cost Per Lead' },
            { num: 3.8, suffix: 'X', label: 'Return on Ad Spend', decimals: 1, gold: true },
          ].map((m, i) => (
            <div key={i} style={{ background: 'rgba(184,134,11,0.03)', border: `1px solid rgba(184,134,11,0.25)`, borderRadius: 20, padding: '32px 24px', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease', transitionDelay: `${0.4 + i * 0.15}s` }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 52, lineHeight: 1, color: m.gold ? gold : '#fff' }}>
                <CountUp target={m.num} suffix={m.suffix} prefix={m.prefix || ''} decimals={m.decimals} active={heroActive} />
              </div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Hero mockup */}
        <div style={{ position: 'relative', opacity: heroActive ? 1 : 0, transition: 'opacity 1s ease', transitionDelay: '0.9s' }}>
          {/* Floating cards */}
          <div style={{ position: 'absolute', top: -20, right: -8, zIndex: 10, animation: 'floatA 8s ease-in-out infinite', background: 'rgba(10,10,8,0.94)', backdropFilter: 'blur(20px)', border: `1px solid rgba(184,134,11,0.3)`, borderRadius: 16, padding: '20px 24px', minWidth: 200 }}>
            <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 6 }}>Monthly Enquiries</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 28, color: '#fff', marginBottom: 8 }}>847</div>
            <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', marginBottom: 8 }}>
              {[24, 36, 52, 68, 80].map((h, i) => (
                <div key={i} style={{ width: 14, height: h * 0.55, background: gold, borderRadius: 3, opacity: 0.45 + i * 0.11 }} />
              ))}
            </div>
            <div style={{ ...dm, fontSize: 12, color: '#00FF88' }}>+284% vs campaign start</div>
          </div>

          <div style={{ position: 'absolute', bottom: 24, left: -8, zIndex: 10, animation: 'floatB 10s ease-in-out infinite', background: 'rgba(10,10,8,0.94)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '18px 22px' }}>
            <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Avg. Property Value</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 26, color: '#fff', marginBottom: 4 }}>£3.4M</div>
            <div style={{ ...dm, fontSize: 11, color: '#00FF88' }}>↑ Top-tier enquiries only</div>
          </div>

          <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, background: '#1a1a12', border: `1px solid rgba(184,134,11,0.5)`, borderRadius: 100, padding: '8px 18px' }}>
            <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>✓ Project Completed</span>
          </div>

          <div style={{ position: 'absolute', top: '42%', right: -8, zIndex: 10, animation: 'floatD 12s ease-in-out infinite', background: 'rgba(10,10,8,0.94)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px 20px' }}>
            <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Cost Per Lead</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff' }}>£38.40</div>
            <div style={{ ...dm, fontSize: 11, color: '#00FF88' }}>↓ from £80.20</div>
          </div>

          {/* Browser frame */}
          <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 60px 160px rgba(0,0,0,0.8)' }}>
            <img
              src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/b0f0c3741_Untitleddesign3.png"
              alt="NovaBuild website"
              style={{ width: '100%', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* ══ 02. CLIENT OVERVIEW ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={overviewRef}>
        <div style={{ opacity: overviewVisible ? 1 : 0, transform: overviewVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Client Overview" />
          <div style={{ background: '#0d0d0a', border: `1px solid rgba(184,134,11,0.12)`, borderRadius: 24, padding: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 20 }} className="two-col">
            <div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 56, background: `linear-gradient(135deg, ${gold}, ${goldPale})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1 }}>NOVABUILD</div>
              <div style={{ ...dm, fontSize: 18, fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', marginTop: 12, marginBottom: 20 }}>Where Luxury Meets Legacy.</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                {[{ h: 60, o: 0.4 }, { h: 40, o: 0.25 }, { h: 24, o: 0.12 }].map((l, i) => (
                  <div key={i} style={{ width: 2, height: l.h, background: gold, opacity: l.o, borderRadius: 2 }} />
                ))}
              </div>
            </div>
            <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, margin: 0 }}>
              NovaBuild is a luxury real estate agency specialising in premium residential and commercial properties across prime UK and international markets.
              <br /><br />
              With a portfolio spanning central London, Dubai waterfront, and Singapore CBD, NovaBuild serves high-net-worth individuals, property investors, and international buyers seeking exceptional real estate opportunities.
              <br /><br />
              Despite an impressive property portfolio and strong offline reputation, the agency had no digital acquisition system — relying entirely on referrals and legacy broker relationships.
            </p>
          </div>
          <div className="five-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
            {[
              { icon: '◈', label: 'Industry', val: 'Luxury Real Estate', acc: true },
              { icon: '◷', label: 'Project Duration', val: '7 Months' },
              { icon: '◎', label: 'Market', val: 'UK, Dubai & Singapore' },
              { icon: '▲', label: 'Primary Goal', val: 'Qualified Lead Generation' },
              { icon: '✦', label: 'Deliverables', val: 'Ads · SEO · Content · Email' },
            ].map((c) => (
              <div key={c.label} className="hcard" style={{ background: '#111108', border: `1px solid rgba(184,134,11,${c.acc ? '0.25' : '0.1'})`, borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 20, color: c.acc ? gold : 'rgba(255,255,255,0.6)', marginBottom: 10 }}>{c.icon}</div>
                <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{c.label}</div>
                <div style={{ ...dm, fontSize: 14, color: '#fff', fontWeight: 500 }}>{c.val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 03. THE CHALLENGE ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={challengeRef}>
        <div style={{ opacity: challengeVisible ? 1 : 0, transform: challengeVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Challenge" />
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'start' }}>
            <div>
              <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 'clamp(38px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 32px' }}>
                A premium agency<br />with a premium portfolio.<br /><span style={{ color: 'rgba(255,255,255,0.45)', fontStyle: 'italic' }}>Invisible to the<br />buyers that matter.</span>
              </h2>
              <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                NovaBuild had spent 12 years building an exceptional reputation in luxury real estate — the kind that takes decades to earn and can't be faked.
                <br /><br />
                But reputation alone doesn't fill a pipeline. The agency's digital presence was almost nonexistent — a dated website, no paid strategy, and no system for reaching the new generation of high-net-worth buyers who research properties online before ever speaking to a broker.
                <br /><br />
                International buyers in particular — a critical segment for NovaBuild's Dubai and Singapore portfolios — had no reliable digital channel through which to discover the agency.
                <br /><br />
                Referrals were inconsistent. The pipeline was unpredictable. And the agency had no data on who its digital audience was, where they came from, or what made them enquire.
                <br /><br />
                That's the problem Xenariq was brought in to solve.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { n: '01', title: 'Referral-Only Pipeline', body: '100% of new business came through personal referrals and legacy broker relationships — with no scalable or predictable alternative.' },
                { n: '02', title: 'No Digital Presence', body: 'Website traffic averaged 840 monthly sessions with no SEO foundation and zero paid acquisition in place.' },
                { n: '03', title: 'International Reach Gap', body: 'Dubai and Singapore listings had no targeted strategy to reach overseas buyers actively searching for prime property.' },
                { n: '04', title: 'Unqualified Enquiries', body: 'The few inbound digital enquiries that existed were largely unqualified — wasting broker time on leads that never converted.' },
              ].map((c) => (
                <div key={c.n} className="ccard" style={{ background: '#111108', borderLeft: `2px solid ${gold}`, border: '1px solid rgba(255,255,255,0.04)', borderLeftWidth: 2, borderLeftColor: gold, borderRadius: 12, padding: '20px 24px' }}>
                  <div style={{ ...dm, fontSize: 12, color: goldLight, marginBottom: 6 }}>{c.n} — {c.title}</div>
                  <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{c.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 04. RESEARCH ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={researchRef}>
        <div style={{ opacity: researchVisible ? 1 : 0, transform: researchVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="Research & Discovery" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,64px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            Six weeks of research<br />before a single pound<br />was spent on ads.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', fontStyle: 'italic', marginBottom: 60 }}>
            Understanding the luxury property buyer — their behaviour, their triggers, and exactly where to reach them online.
          </p>
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              {
                icon: '◎', title: 'Buyer Persona Research',
                body: 'Mapped three distinct high-value buyer profiles — domestic investors, international relocators, and portfolio buyers — analysing their research behaviour, decision timelines, trust signals, and preferred digital platforms.',
                pills: ['UK Domestic Investors (35–55)', 'International HNW Relocators', 'Commercial Portfolio Buyers'],
              },
              {
                icon: '◈', title: 'Competitor Digital Audit',
                body: 'Audited the digital presence of 9 competing luxury agencies — analysing their paid ad strategy, organic rankings, content approach, and website conversion architecture. Identified significant gaps in international buyer targeting and property investment content.',
                gaps: ['Investment ROI Content', 'International Buyer Targeting', 'Virtual Property Showcases'],
              },
              {
                icon: '✦', title: 'Search Intent Mapping',
                body: 'Identified 70+ high-intent property search keywords across buyer intent stages — from early research through to active enquiry. Discovered valuable long-tail terms competitors had completely ignored in both UK and international markets.',
                keywords: ['luxury apartments london', 'prime property investment UK', 'buy property in dubai', 'central london penthouse for sale', 'high yield property investment', 'mayfair property agency'],
              },
              {
                icon: '◷', title: 'Digital Buyer Journey',
                body: 'Mapped the complete online journey of a luxury property buyer — from initial search through research, shortlisting, and enquiry — identifying exactly where NovaBuild needed to be present and what content was needed at each stage.',
                journey: ['Research', 'Compare', 'Trust', 'Enquire', 'View'],
              },
            ].map((card) => (
              <div key={card.title} style={{ ...glass, padding: 36, transition: 'border-color 0.3s ease' }} className="rcard">
                <div style={{ fontSize: 22, color: gold, marginBottom: 16 }}>{card.icon}</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 14 }}>{card.title}</div>
                <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 20 }}>{card.body}</p>
                {card.pills && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {card.pills.map((p) => (
                      <span key={p} style={{ background: 'rgba(184,134,11,0.08)', border: `1px solid rgba(184,134,11,0.3)`, borderRadius: 100, padding: '8px 18px', ...dm, fontSize: 13, color: goldLight, display: 'inline-block' }}>{p}</span>
                    ))}
                  </div>
                )}
                {card.gaps && (
                  <>
                    <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Untapped Opportunities Found:</div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {card.gaps.map((g) => (
                        <span key={g} style={{ background: 'rgba(184,134,11,0.08)', border: `1px solid rgba(184,134,11,0.3)`, borderRadius: 100, padding: '6px 14px', ...dm, fontSize: 12, color: goldLight }}>{g}</span>
                      ))}
                    </div>
                  </>
                )}
                {card.keywords && (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {card.keywords.map((k) => (
                      <span key={k} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '5px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{k}</span>
                    ))}
                  </div>
                )}
                {card.journey && (
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {card.journey.map((s, i, arr) => (
                      <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                          <div style={{ width: 10, height: 10, borderRadius: '50%', background: gold, marginBottom: 6 }} />
                          <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap' }}>{s}</span>
                        </div>
                        {i < arr.length - 1 && <div style={{ height: 1, flex: 1, borderTop: `1px dashed rgba(184,134,11,0.4)`, marginBottom: 16 }} />}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 05. STRATEGY ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={strategyRef}>
        <div style={{ opacity: strategyVisible ? 1 : 0, transform: strategyVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Strategy" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            Built to reach buyers<br />other agencies couldn't.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.7)', marginBottom: 60 }}>
            A full-funnel digital strategy designed specifically for high-value property buyers — precision targeting, premium content, and a qualification system that filtered leads before they reached the sales team.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {[
              { n: '01', title: 'Meta Advertising', body: 'Launched precision Meta campaigns targeting high-income demographics, property investor interests, and international location-based audiences for Dubai and Singapore listings. Creative led with architectural photography and investment return data.', outcome: '→ 3.8X ROAS Achieved', first: true },
              { n: '02', title: 'Google Search & Display', body: 'Captured active property searchers with intent-based Google campaigns targeting high-value search terms. Display remarketing kept NovaBuild visible to buyers across their extended research period.', outcome: '→ 52% Lower Cost Per Lead' },
              { n: '03', title: 'Local & International SEO', body: 'Built SEO authority for both UK local search and international property search terms. Created market-specific landing pages for Dubai and Singapore buyer segments with localised content and intent.', outcome: '→ Page 1 for 28 Keywords' },
              { n: '04', title: 'Content Marketing', body: "Developed a premium content programme — market reports, area guides, investment ROI articles, and property spotlight features. Positioned NovaBuild as the authoritative voice in luxury property across target markets.", outcome: '→ 340% Organic Traffic Growth' },
              { n: '05', title: 'Landing Page Optimisation', body: 'Built dedicated high-conversion landing pages for each property market and buyer segment. Every page included virtual tour previews, investment calculators, and social proof from completed sales.', outcome: '→ 68% Higher Enquiry Rate' },
              { n: '06', title: 'Email Lead Nurturing', body: 'Built a sophisticated email nurture system for property enquiries — automated sequences delivering market updates, new listings, and investment insights that kept NovaBuild top of mind through long buyer decision cycles.', outcome: '→ 42% Enquiry to Viewing Rate' },
            ].map((c) => (
              <div key={c.n} className="scard" style={{ background: '#0f0f0a', border: `1px solid ${c.first ? `rgba(184,134,11,0.3)` : 'rgba(255,255,255,0.06)'}`, borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ background: c.first ? gold : 'transparent', border: c.first ? 'none' : `1px solid rgba(184,134,11,0.5)`, color: c.first ? '#080808' : goldLight, borderRadius: 100, padding: '4px 14px', ...geist, fontSize: 13, fontWeight: 700, alignSelf: 'flex-start' }}>{c.n}</span>
                <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff' }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{c.body}</div>
                <span style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)', color: '#00FF88', borderRadius: 100, padding: '5px 14px', ...dm, fontSize: 12, alignSelf: 'flex-start', marginTop: 'auto' }}>{c.outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 06. EXECUTION ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={execRef}>
        <div style={{ opacity: execVisible ? 1 : 0, transform: execVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <SectionLabel text="The Execution" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            Seven months.<br />Every market.<br />Every detail.
          </h2>

          {/* Block A */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: `1px solid rgba(184,134,11,0.08)`, marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: goldLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>A — Paid Advertising</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Reaching buyers<br />with the means to buy.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                Luxury real estate advertising demands precision. Reaching the wrong audience at any budget is a wasted investment.
                <br /><br />
                We built a layered targeting architecture on Meta — combining high-income demographics, property investment interest signals, and geographic targeting across the UK, UAE, and Singapore to reach buyers actively in the market.
                <br /><br />
                Creative led with architectural visuals, area lifestyle content, and investment return data designed to attract serious buyers and naturally filter casual browsers.
                <br /><br />
                In the first 60 days alone, qualified enquiry volume tripled compared to NovaBuild's entire previous 12-month digital total.
              </p>
            </div>
            <div style={{ background: 'rgba(184,134,11,0.03)', border: `1px solid rgba(184,134,11,0.2)`, borderRadius: 20, padding: 36 }}>
              <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Paid Ads Performance</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <span>Meta Ads</span><span style={{ opacity: 0.4 }}>·</span><span>Google Ads</span>
              </div>
              {[
                { label: 'ROAS', val: '3.8X', pct: 88, color: gold },
                { label: 'Cost Per Lead', val: '£38.40', pct: 75, color: '#0057FF', note: '↓ from £80.20' },
                { label: 'Qualified Lead Rate', val: '74%', pct: 74, color: gold },
                { label: 'Click Through Rate', val: '4.2%', pct: 68, color: '#0057FF' },
                { label: 'Conversion Rate', val: '6.8%', pct: 60, color: '#00FF88' },
              ].map((r) => (
                <div key={r.label} style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{r.label}</span>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: '#fff' }}>{r.val}</span>
                  </div>
                  {r.note && <div style={{ ...dm, fontSize: 11, color: '#00FF88', marginBottom: 2 }}>{r.note}</div>}
                  <ProgressBar pct={r.pct} color={r.color} active={execVisible} />
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                {[['UK', '58%'], ['Dubai', '28%'], ['Singapore', '14%']].map(([loc, pct]) => (
                  <span key={loc} style={{ background: '#1a1a12', border: `1px solid rgba(184,134,11,0.3)`, borderRadius: 100, padding: '5px 14px', ...dm, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{loc} {pct}</span>
                ))}
              </div>
              <div style={{ marginTop: 16, background: 'rgba(184,134,11,0.08)', border: `1px solid rgba(184,134,11,0.25)`, borderRadius: 100, padding: '8px 18px', ...geist, fontSize: 13, fontWeight: 700, color: gold }}>847 qualified enquiries delivered</div>
            </div>
          </div>

          {/* Block B */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: `1px solid rgba(184,134,11,0.08)`, marginBottom: 80 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div style={{ background: '#0f0f0a', border: `1px solid rgba(184,134,11,0.15)`, borderRadius: 16, padding: 28, zIndex: 1, position: 'relative' }}>
                <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Organic Search Rankings</div>
                {[
                  ['luxury apartments london', '#1'],
                  ['prime property mayfair', '#2'],
                  ['buy property dubai investors', '#1'],
                  ['central london penthouse sale', '#3'],
                  ['high yield property investment UK', '#2'],
                  ['luxury real estate agency london', '#1'],
                ].map(([kw, r]) => (
                  <div key={kw} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>{kw}</span>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 13, color: '#00FF88' }}>{r}</span>
                  </div>
                ))}
                <div style={{ ...geist, fontWeight: 700, fontSize: 15, color: gold, marginTop: 16 }}>28 Page 1 Rankings Total</div>
              </div>
              <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20, marginTop: -12, marginLeft: 20, position: 'relative', zIndex: 2 }}>
                <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Content Results</div>
                {['Market Report Downloads: 2,400', 'Direct Enquiries from Content: 186', 'Organic Traffic Growth: +340%'].map((row) => (
                  <div key={row} style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)', padding: '7px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>{row}</div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: goldLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>B — SEO & Content</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Authority that attracts<br />buyers before<br />they search.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                High-net-worth property buyers don't make £3M decisions on impulse. They research extensively, read market reports, compare areas, and look for trusted voices before they ever make an enquiry.
                <br /><br />
                A quarterly London property market report became the agency's most shared piece of content — downloaded by 2,400 investors and generating 86 direct enquiries from a single publication.
                <br /><br />
                Area guides for Mayfair, Canary Wharf, and Chelsea moved to Page 1 within 16 weeks and drove 340% organic traffic growth.
                <br /><br />
                For Dubai and Singapore markets, we created international buyer guides addressing legal frameworks, tax implications, and investment yields — content no competitor had produced.
              </p>
            </div>
          </div>

          {/* Block C */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', paddingBottom: 80, borderBottom: `1px solid rgba(184,134,11,0.08)`, marginBottom: 80 }}>
            <div>
              <div style={{ ...dm, fontSize: 13, color: goldLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>C — Landing Page Optimisation</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Pages built to qualify<br />leads, not just<br />capture them.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                The biggest challenge in luxury real estate marketing is not generating enquiries — it's generating the right enquiries.
                <br /><br />
                We rebuilt every landing page around a single objective: attract serious buyers and naturally filter out casual browsers before they reached the sales team.
                <br /><br />
                Each page led with investment data — yield percentages, capital appreciation history, and area comparisons — content that immediately signals who the page is built for.
                <br /><br />
                Virtual tour previews, neighbourhood lifestyle content, and completed sale social proof created a buyer experience that felt premium before a single conversation had taken place.
                <br /><br />
                The result: a 68% increase in qualified enquiry rate and a 74% reduction in unqualified leads reaching the brokers.
              </p>
            </div>
            <div style={{ background: 'rgba(184,134,11,0.02)', border: `1px solid rgba(184,134,11,0.15)`, borderRadius: 20, overflow: 'hidden' }}>
              <div style={{ background: '#0d0d0a', padding: '12px 20px', borderBottom: `1px solid rgba(184,134,11,0.1)`, ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Landing Page — Mayfair Collection</div>
              <div style={{ padding: 28 }}>
                <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Investment Snapshot</div>
                {[
                  ['Avg. Rental Yield', '4.2% p.a.'],
                  ['10-Year Capital Growth', '+68%'],
                  ['Properties Available', '14 listings'],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{l}</span>
                    <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: gold }}>{v}</span>
                  </div>
                ))}
                <div style={{ margin: '20px 0 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Enquiry Qualification Rate</div>
                <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: execVisible ? '74%' : '0%', background: gold, borderRadius: 4, transition: 'width 1.4s ease' }} />
                </div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 24, color: '#fff', marginTop: 16 }}>74%</div>
                <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>of enquiries qualified for broker follow-up</div>
                <div style={{ marginTop: 16, background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 100, padding: '6px 14px', display: 'inline-block', ...dm, fontSize: 12, color: '#00FF88' }}>+68% Enquiry Rate</div>
              </div>
            </div>
          </div>

          {/* Block D */}
          <div className="exec-grid" style={{ display: 'grid', gridTemplateColumns: '45% 55%', gap: 60, alignItems: 'center' }}>
            <div>
              <div style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>Email Nurture Funnel</div>
              {[
                { label: 'Initial Enquiries — 847', w: '100%', opacity: 0.15 },
                { label: 'Nurtured (90 days) — 620', w: '73%', opacity: 0.3 },
                { label: 'Viewing Requests — 356', w: '42%', opacity: 0.6 },
                { label: 'Offers Made — 142', w: '17%', opacity: 1 },
              ].map((f, i) => (
                <div key={i} style={{ background: `rgba(184,134,11,${f.opacity})`, width: f.w, borderRadius: 8, padding: '11px 18px', ...dm, fontSize: 13, color: '#fff', marginBottom: 6 }}>{f.label}</div>
              ))}
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>42% enquiry-to-viewing conversion</div>
            </div>
            <div>
              <div style={{ ...dm, fontSize: 13, color: goldLight, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>D — Email Lead Nurturing</div>
              <h3 style={{ ...geist, fontWeight: 700, fontSize: 44, lineHeight: 1.0, color: '#fff', margin: '0 0 24px' }}>Keeping buyers warm<br />through long<br />decision cycles.</h3>
              <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.85 }}>
                Luxury property buyers rarely make decisions quickly. A £3M purchase requires time, research, and repeated exposure to the right agency before trust is established.
                <br /><br />
                We built a 90-day email nurture sequence for every enquiry — delivering new listings, market updates, area guides, and investment reports that kept NovaBuild front of mind through the entire decision cycle.
                <br /><br />
                Sequences were personalised by market interest (London, Dubai, or Singapore) and buyer type, ensuring every communication was relevant to that buyer's specific situation.
                <br /><br />
                The result was a 42% enquiry-to-viewing rate — turning initial interest into booked property viewings at a conversion level the agency had never seen before.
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
            Eight months.<br />Every detail.
          </h2>
          <div style={{ columns: '3 260px', gap: 16 }}>
            <div className="gcard" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, marginBottom: 16, breakInside: 'avoid', overflow: 'hidden' }}>
              <img src="https://media.base44.com/images/public/6a1d3e98e561333cec608133/2475b1102_ChatGPTImageJun10202611_33_39PM.png" alt="NovaBuild YouTube" style={{ width: '100%', display: 'block' }} />
            </div>

            <div className="gcard" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Organic Search Growth</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff', marginBottom: 4 }}>+340%</div>
              <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginBottom: 16 }}>Website traffic over 7 months</div>
              <svg viewBox="0 0 200 60" style={{ width: '100%', height: 60 }}>
                <defs><linearGradient id="goldGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={gold} stopOpacity="0.3" /><stop offset="100%" stopColor={gold} stopOpacity="0" /></linearGradient></defs>
                <path d="M0,55 L40,44 L80,32 L120,20 L160,10 L200,3" stroke={gold} strokeWidth="2" fill="none" />
                <path d="M0,55 L40,44 L80,32 L120,20 L160,10 L200,3 L200,60 L0,60Z" fill="url(#goldGr)" />
              </svg>
            </div>

            <div className="gcard" style={{ background: 'rgba(184,134,11,0.04)', border: `1px solid rgba(184,134,11,0.2)`, borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Pipeline Value</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 44, color: '#fff' }}>$34M</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginTop: 4, marginBottom: 16 }}>Attributed property enquiry value</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ background: 'rgba(184,134,11,0.15)', border: `1px solid rgba(184,134,11,0.3)`, borderRadius: 100, padding: '5px 12px', ...dm, fontSize: 11, color: goldLight }}>284% Lead Growth</span>
                <span style={{ background: 'rgba(0,87,255,0.1)', border: '1px solid rgba(0,87,255,0.3)', borderRadius: 100, padding: '5px 12px', ...dm, fontSize: 11, color: '#0057FF' }}>3.8X ROAS</span>
              </div>
            </div>

            <div className="gcard" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Monthly Enquiry Growth</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80, marginBottom: 16 }}>
                {[0.18, 0.32, 0.48, 0.62, 0.78, 0.9, 1].map((h, i) => (
                  <div key={i} style={{ flex: 1, height: 80 * h, background: gold, borderRadius: '4px 4px 0 0', opacity: 0.35 + h * 0.65 }} />
                ))}
              </div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Enquiries: 94 → 847/month over 7 months</div>
            </div>

            <div className="gcard" style={{ background: '#0f0f0a', border: `1px solid rgba(184,134,11,0.15)`, borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: gold, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 16 }}>Market Coverage</div>
              {[['London (UK)', '58%', 88], ['Dubai (UAE)', '28%', 55], ['Singapore', '14%', 32]].map(([m, p, w]) => (
                <div key={m} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{m}</span>
                    <span style={{ ...dm, fontSize: 13, color: gold }}>{p}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.05)' }}>
                    <div style={{ height: '100%', width: `${w}%`, background: gold, borderRadius: 3, opacity: 0.7 }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="gcard" style={{ background: 'rgba(0,255,136,0.03)', border: '1px solid rgba(0,255,136,0.12)', borderRadius: 16, padding: 24, marginBottom: 16, breakInside: 'avoid' }}>
              <div style={{ ...dm, fontSize: 10, color: '#00FF88', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Lead Quality</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff' }}>74%</div>
              <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>Qualified lead rate — up from 18%</div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 8 }}>52% lower cost per qualified lead</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 08. RESULTS ══ */}
      <section style={{ padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={resultsRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, background: `radial-gradient(ellipse, rgba(184,134,11,0.07), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', opacity: resultsVisible ? 1 : 0, transform: resultsVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease', position: 'relative' }}>
          <SectionLabel text="The Results" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,7vw,88px)', lineHeight: 0.92, color: '#fff', textAlign: 'center', margin: '0 0 60px' }}>
            Numbers that<br /><span style={{ color: gold }}>changed the business.</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 4, marginBottom: 48 }}>
            {[
              { prefix: '$', n: 34, s: 'M', label: 'Property Enquiry Value', ctx: 'Total attributed pipeline value', g: true },
              { n: 284, s: '%', label: 'More Qualified Leads', ctx: 'From 94 to 847 per month' },
              { n: 52, s: '%', label: 'Lower Cost Per Lead', ctx: 'Down from £80.20 to £38.40', g: true },
              { n: 3.8, s: 'X', label: 'Return on Ad Spend', ctx: 'Across all paid channels', dec: 1 },
              { n: 340, s: '%', label: 'Organic Traffic Growth', ctx: 'From SEO and content strategy', g: true },
              { n: 42, s: '%', label: 'Enquiry to Viewing Rate', ctx: 'Via email nurture programme' },
            ].map((r, i) => (
              <div key={i} className="rcard" style={{ background: r.g ? 'rgba(184,134,11,0.05)' : '#0d0d0a', border: r.g ? `1px solid rgba(184,134,11,0.2)` : '1px solid rgba(255,255,255,0.04)', borderRadius: 4, padding: '36px 28px' }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 56, lineHeight: 1, color: r.g ? gold : '#fff' }}>
                  <CountUp target={r.n} suffix={r.s} prefix={r.prefix || ''} decimals={r.dec} active={resultsVisible} />
                </div>
                <div style={{ ...dm, fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 12, marginBottom: 6 }}>{r.label}</div>
                <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{r.ctx}</div>
              </div>
            ))}
          </div>
          <div style={{ ...glass, border: `1px solid rgba(184,134,11,0.15)`, borderRadius: 20, padding: 40 }}>
            <div style={{ ...dm, fontSize: 13, color: gold, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 24 }}>Monthly Enquiry Growth</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', height: 120 }}>
              {[0.18, 0.3, 0.44, 0.58, 0.72, 0.88, 1].map((h, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: '100%', height: 120 * h, background: gold, borderRadius: '6px 6px 0 0', opacity: 0.3 + h * 0.7 }} />
                  <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>M{i + 1}</span>
                </div>
              ))}
            </div>
            <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 16 }}>Enquiries: 94 → 847/month &nbsp;·&nbsp; +284% over 7 months</div>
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
              { n: '01', title: 'Qualification Beats Volume', body: 'In luxury real estate, 100 unqualified leads are worth less than 10 qualified ones. Every element of the strategy was built to attract the right buyer, not just any buyer.' },
              { n: '02', title: 'Investment Data Converts', body: 'Content leading with rental yields, capital growth data, and area comparisons outperformed lifestyle-only content by 4X. Serious buyers want numbers, not just beautiful photography.' },
              { n: '03', title: 'International Requires Localisation', body: 'Dubai and Singapore campaigns required market-specific creative, legal context, and trust signals. Generic global campaigns produced a fraction of the results of localised approaches.' },
              { n: '04', title: 'Long Cycles Need Consistent Nurture', body: 'A £3M property decision takes months. The email nurture programme that kept NovaBuild front-of-mind through that cycle was the single highest-ROI investment of the entire engagement.' },
            ].map((c) => (
              <div key={c.n} style={{ background: '#111108', borderLeft: `2px solid ${gold}`, border: '1px solid rgba(255,255,255,0.04)', borderLeftWidth: 2, borderLeftColor: gold, borderRadius: 16, padding: 32 }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: gold, marginBottom: 16 }}>{c.n}</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 18, color: '#fff', marginBottom: 12 }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>{c.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 10. TESTIMONIAL ══ */}
      <section style={{ padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={testRef}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, background: `radial-gradient(ellipse, rgba(184,134,11,0.07), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', opacity: testVisible ? 1 : 0, transition: 'all 0.9s ease', position: 'relative', textAlign: 'center' }}>
          <div style={{ ...geist, fontSize: 120, color: gold, opacity: 0.15, lineHeight: 0.8, position: 'absolute', top: -20, left: 0 }}>"</div>
          <blockquote style={{ ...geist, fontWeight: 700, fontStyle: 'italic', fontSize: 'clamp(18px,2.4vw,30px)', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6, margin: '0 0 48px', position: 'relative' }}>
            We had spent 12 years building our reputation through relationships. We had no idea what a properly executed digital strategy could do.
            <br /><br />
            Within seven months, Xenariq had built us a lead pipeline we'd never had before — serious, qualified buyers from London, Dubai, and Singapore who had found us through content and advertising we hadn't even realised we needed.
            <br /><br />
            The $34M in attributed enquiries speaks for itself. But what I value most is that the quality of those enquiries matched the quality of our portfolio. No time wasted. Just the right conversations with the right buyers.
          </blockquote>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: '#111108', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, padding: '14px 28px' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${gold}, ${goldPale})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...geist, fontWeight: 700, fontSize: 16, color: '#080808' }}>AH</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 17, color: '#fff' }}>Alexander Hughes</div>
              <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Managing Director, NovaBuild</div>
              <div style={{ color: gold, fontSize: 14 }}>★★★★★</div>
            </div>
            <div style={{ background: 'rgba(184,134,11,0.1)', border: `1px solid rgba(184,134,11,0.35)`, borderRadius: 100, padding: '5px 14px', ...geist, fontSize: 13, color: gold, marginLeft: 8 }}>NovaBuild</div>
          </div>
        </div>
      </section>

      {/* ══ 11. NEXT CASE STUDY ══ */}
      <section style={{ padding: '60px 40px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ background: '#111108', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: '40px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Next Case Study →</div>
            <div style={{ ...geist, fontWeight: 700, fontSize: 44, color: '#fff', marginBottom: 8 }}>UrbanEats</div>
            <div style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.55)', marginBottom: 20 }}>Food & Restaurant · +220% Online Orders</div>
            <Link to="/case-study/urbaneats" style={{ color: '#0057FF', ...dm, fontSize: 15, textDecoration: 'none' }} data-hover>View Case Study →</Link>
          </div>
          <div style={{ background: 'linear-gradient(135deg,#1a0800,#0d0d0d)', border: '1px solid rgba(255,107,53,0.15)', borderRadius: 16, width: 180, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 40 }}>🍔</span>
          </div>
        </div>
      </section>

      {/* ══ 12. CTA ══ */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: `radial-gradient(ellipse, rgba(184,134,11,0.08), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <SectionLabel text="Ready to Grow?" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(44px,7vw,88px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Ready to build<br />your growth story?
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', marginBottom: 48, maxWidth: 520, margin: '0 auto 48px' }}>
            Let's discuss how Xenariq can help your business attract more customers, generate more leads, and scale sustainably.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 17, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 40px rgba(0,87,255,0.3)' }}>Book a Strategy Call</Link>
            <Link to="/#contact" data-hover style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 17, textDecoration: 'none' }}>Send a Message</Link>
          </div>
          <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>No pitch. No pressure. Just a conversation about your growth.</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid rgba(184,134,11,0.2)`, padding: '24px 40px', display: 'flex', justifyContent: 'space-between', ...dm, fontSize: 13, color: 'rgba(255,255,255,0.35)', maxWidth: 1280, margin: '0 auto' }}>
        <span style={{ ...geist, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>XENARIQ</span>
        <span>© 2025 Xenariq. All rights reserved.</span>
      </footer>
    </div>
  );
}