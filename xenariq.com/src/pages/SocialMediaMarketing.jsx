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

function CountUp({ target, suffix = '', active }) {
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
  return <>{Math.floor(val)}{suffix}</>;
}

const geist = { fontFamily: "'Geist','DM Sans',system-ui,sans-serif" };
const dm = { fontFamily: "'DM Sans',sans-serif" };

const comparisonRows = [
  ['Content Strategy', '✗ Template-based', '✓ Custom per brand'],
  ['Posting Consistency', '✗ Irregular', '✓ Planned & consistent'],
  ['Audience Research', '✗ Surface level', '✓ Deep persona mapping'],
  ['Platform Strategy', '✗ Same content everywhere', '✓ Platform-native approach'],
  ['Reporting', '✗ Vanity metrics only', '✓ Revenue-linked insights'],
  ['Messaging', '✗ Generic captions', '✓ Brand voice & strategy'],
  ['Goal Alignment', '✗ Follower counts', '✓ Business outcomes'],
  ['Long-term Value', '✗ Effort without compounding', '✓ System that scales'],
];

const problemRows = [
  { n: '01', title: 'Generic Content That Blends In', body: 'Content that could belong to any brand in any industry. No personality. No point of view. No reason for anyone to stop scrolling.' },
  { n: '02', title: 'Inconsistent Posting Schedules', body: 'Three posts this week. Nothing for two weeks. Then a burst of activity. Algorithms punish inconsistency — and so do audiences.' },
  { n: '03', title: 'Vanity Metrics Over Real Results', body: 'Celebrating follower counts and impression numbers while ignoring the metrics that actually connect to revenue — enquiries, clicks, conversions, sales.' },
  { n: '04', title: 'No Strategy. Just Content.', body: 'Posting without a plan is just noise. Without a defined audience, clear messaging, and a funnel behind the content — social media becomes a cost, not an investment.' },
];

const approachBlocks = [
  { n: '01', label: 'STRATEGIC CONTENT PLANNING', title: 'Every post has a purpose.', body: 'We build a monthly content strategy around your business goals — not a calendar filled with filler posts. Every piece of content has a defined objective: build awareness, generate trust, or drive action.', pill: 'Content mapped to funnel stage' },
  { n: '02', label: 'AUDIENCE-FOCUSED MESSAGING', title: "Speaking to your customer.\nNot at them.", body: 'We research your audience deeply — their language, their pain points, their aspirations, and what makes them trust a brand. Every caption, every hook, every CTA is written for your specific customer — not a generic demographic.' },
  { n: '03', label: 'PLATFORM-NATIVE EXECUTION', title: "What works on Instagram\nwon't work on LinkedIn.", body: 'Each platform has its own content language, algorithm logic, and audience behaviour. We create platform-specific strategies — not the same content resized and reposted everywhere.' },
  { n: '04', label: 'PERFORMANCE TRACKING', title: 'We measure what matters.', body: 'No vanity metrics. No fluff reports. Every month you receive a clear breakdown of what\'s working, what we\'re adjusting, and what it means for your business — in plain language, not agency jargon.' },
  { n: '05', label: 'GROWTH AS THE ONLY GOAL', title: 'Followers are a byproduct.\nRevenue is the point.', body: 'Our social media strategies are built backwards from your business goals — leads, enquiries, sales, brand authority. Everything we create is designed to move you closer to those outcomes.' },
];

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

function ReasonCard({ n, stat, title, body, visible, delay }) {
  return (
    <div
      data-hover
      style={{
        background: '#111111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 36,
        transition: 'all 0.3s ease', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transitionDelay: delay,
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,87,255,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ ...geist, fontWeight: 700, fontSize: 52, color: '#0057FF', lineHeight: 1 }}>{stat}</div>
      <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff', marginTop: 12, marginBottom: 12 }}>{title}</div>
      <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{body}</div>
    </div>
  );
}

export default function SocialMediaMarketing() {
  const [scrolled, setScrolled] = useState(false);
  const [heroActive, setHeroActive] = useState(false);
  const [chartDrawn, setChartDrawn] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroActive(true), 300);
    const t2 = setTimeout(() => setChartDrawn(true), 800);
    const t3 = setTimeout(() => setPulsing(true), 1000);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); window.removeEventListener('scroll', onScroll); };
  }, []);

  const [overviewRef, overviewVisible] = useReveal();
  const [whyRef, whyVisible] = useReveal();
  const [problemRef, problemVisible] = useReveal();
  const [approachRef, approachVisible] = useReveal();
  const [compRef, compVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  const chartPath = "M0,72 C20,68 40,58 60,50 C80,42 100,35 120,26 C140,17 160,10 180,5 L200,2";
  const chartLength = 320;

  return (
    <div className="film-grain" style={{ background: '#080808', minHeight: '100vh', color: '#fff', cursor: 'none' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap');
        html{scroll-behavior:smooth;scrollbar-width:none}
        html::-webkit-scrollbar{display:none}
        *{cursor:none!important;box-sizing:border-box}
        @keyframes floatA{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes floatC{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes floatD{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(0.85)}}
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .comp-row:hover{background:rgba(255,255,255,0.01)!important}
        @media(max-width:768px){
          .hero-grid{grid-template-columns:1fr!important}
          .hero-visual{display:none!important}
          .overview-grid{grid-template-columns:1fr!important}
          .reason-grid{grid-template-columns:1fr 1fr!important}
          .hero-h{font-size:52px!important}
          .sec-h{font-size:44px!important}
          .sub-h{font-size:32px!important}
          .approach-block{flex-direction:column!important;gap:24px!important}
          .comp-row{flex-direction:column!important;gap:8px!important;padding:16px 20px!important}
          .comp-label{width:100%!important}
          .comp-col{width:100%!important;text-align:left!important;padding-left:0!important}
          .cta-btns{flex-direction:column!important;align-items:center!important}
        }
        @media(max-width:480px){.reason-grid{grid-template-columns:1fr!important}}
      `}</style>

      <Cursor />

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, padding: '0 40px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none', transition: 'all 0.4s ease' }}>
        <Link to="/" style={{ ...geist, fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', color: '#fff', textDecoration: 'none' }} data-hover>XENARIQ</Link>
        <Link to="/#services" style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }} data-hover>← Back to Services</Link>
      </nav>

      {/* ══ 01. HERO ══ */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 40px 80px', position: 'relative', overflow: 'hidden', maxWidth: 1280, margin: '0 auto' }}>
        {/* Orbs */}
        <div style={{ position: 'absolute', top: '50%', left: '5%', transform: 'translateY(-50%)', width: 600, height: 600, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.08, borderRadius: '50%', pointerEvents: 'none', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', top: 80, right: 80, width: 300, height: 300, background: 'radial-gradient(circle, #00FF88, transparent)', opacity: 0.04, borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />

        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', width: '100%' }}>
          {/* LEFT */}
          <div>
            {/* Service label */}
            <div style={{ display: 'inline-block', background: '#1a1a1a', border: '1px solid rgba(0,87,255,0.4)', borderRadius: 100, padding: '6px 16px', ...dm, fontSize: 12, color: '#0057FF', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: heroActive ? 1 : 0, transition: 'opacity 0.6s ease' }}>
              Social Media Marketing
            </div>

            {/* Headline */}
            <h1 className="hero-h" style={{ ...geist, fontWeight: 700, fontSize: 96, lineHeight: 0.92, letterSpacing: '-0.03em', color: '#fff', margin: '24px 0 0' }}>
              {['Your audience', 'is online.', 'Are you showing up?'].map((line, i) => (
                <span key={i} style={{ display: 'block', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease', transitionDelay: `${0.1 + i * 0.12}s` }}>{line}</span>
              ))}
            </h1>

            {/* Subtext */}
            <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: 520, marginTop: 24, opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s ease', transitionDelay: '0.45s' }}>
              We build social media systems that grow your audience, build genuine trust, and convert followers into customers — consistently, not occasionally.
            </p>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap', opacity: heroActive ? 1 : 0, transition: 'opacity 0.7s ease', transitionDelay: '0.6s' }}>
              <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '14px 36px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 32px rgba(0,87,255,0.25)', transition: 'filter 0.2s,box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.15)'; e.currentTarget.style.boxShadow = '0 0 48px rgba(0,87,255,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(0,87,255,0.25)'; }}
              >Start Growing Today</Link>
              <Link to="/#work" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '14px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
              >See Our Work</Link>
            </div>

            {/* Social proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, opacity: heroActive ? 1 : 0, transition: 'opacity 0.7s ease', transitionDelay: '0.75s' }}>
              <span style={{ color: '#0057FF', fontSize: 16 }}>★★★★★</span>
              <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Trusted by 20+ brands across e-commerce, SaaS, and lifestyle</span>
            </div>
          </div>

          {/* RIGHT — Dashboard Visual */}
          <div className="hero-visual" style={{ position: 'relative', width: '100%', maxWidth: 480, height: 520, margin: '0 auto' }}>
            {/* Ambient orb */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 300, height: 300, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.1, borderRadius: '50%', filter: 'blur(40px)' }} />

            {/* CARD 1 — Main growth */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '80%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 20, padding: 28, animation: 'floatA 7s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.4s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Follower Growth</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 40, color: '#fff', marginTop: 8, lineHeight: 1 }}>48,200</div>
              <div style={{ ...dm, fontSize: 13, color: '#00FF88', marginTop: 4 }}>+312% in 6 months</div>
              {/* SVG Chart */}
              <svg viewBox="0 0 200 80" style={{ width: '100%', height: 80, margin: '12px 0' }} overflow="visible">
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0057FF" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#0057FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={chartPath + " L200,80 L0,80Z"} fill="url(#chartFill)" />
                <path
                  d={chartPath}
                  stroke="#0057FF" strokeWidth="2" fill="none"
                  strokeDasharray={chartLength}
                  strokeDashoffset={chartDrawn ? 0 : chartLength}
                  style={{ transition: 'stroke-dashoffset 1.2s ease-out' }}
                />
                {[{ cx: 0, cy: 72 }, { cx: 40, cy: 50 }, { cx: 80, cy: 35 }, { cx: 120, cy: 22 }, { cx: 160, cy: 8 }, { cx: 200, cy: 2 }].map((pt, i) => (
                  <circle key={i} cx={pt.cx} cy={pt.cy} r="3" fill="#0057FF" opacity={chartDrawn ? 1 : 0} style={{ transition: `opacity 0.3s ease ${0.8 + i * 0.1}s` }} />
                ))}
              </svg>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Instagram', 'TikTok', 'LinkedIn'].map(p => (
                  <span key={p} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '4px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{p}</span>
                ))}
              </div>
            </div>

            {/* CARD 2 — Engagement */}
            <div style={{ position: 'absolute', bottom: 40, right: 0, width: '56%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 16, padding: 20, animation: 'floatB 9s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.6s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Engagement Rate</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginTop: 4 }}>6.8%</div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>Industry avg: 1.1%</div>
              {[['Reels', 90], ['Carousels', 75], ['Stories', 62], ['Static', 48], ['Text', 34]].map(([label, pct], i) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: chartDrawn ? `${pct}%` : '0%', background: i < 2 ? '#0057FF' : i === 2 ? 'rgba(0,87,255,0.5)' : i === 3 ? 'rgba(0,87,255,0.3)' : 'rgba(0,87,255,0.15)', borderRadius: 2, transition: `width 1s ease ${0.8 + i * 0.1}s` }} />
                  </div>
                  <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.35)', width: 52 }}>{label}</span>
                </div>
              ))}
            </div>

            {/* CARD 3 — Reach pill */}
            <div style={{ position: 'absolute', top: 160, right: -10, background: '#111', border: '1px solid rgba(0,255,136,0.3)', borderRadius: 100, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 8, animation: 'floatC 6s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.8s', zIndex: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00FF88', animation: pulsing ? 'pulse 2s ease-in-out infinite' : 'none' }} />
              <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.75)', whiteSpace: 'nowrap' }}>Reached 2.4M people this month</span>
            </div>

            {/* CARD 4 — Content calendar */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '44%', background: '#111118', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16, animation: 'floatD 11s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '1s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>This Week</div>
              {[['Mon — Reel', '#0057FF'], ['Wed — Carousel', '#0057FF'], ['Fri — Story', '#00FF88']].map(([text, color]) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
                  <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 02. SERVICE OVERVIEW ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={overviewRef}>
        <div style={{ opacity: overviewVisible ? 1 : 0, transform: overviewVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="What It Is" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 64px' }}>
            Social media marketing<br />done right is a<br />growth engine.
          </h2>
          <div className="overview-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              Social media is where your customers already spend their time. The question is whether your brand is showing up in a way that actually earns their attention.
              <br /><br />
              Done well, social media marketing builds the kind of brand awareness, trust, and community that no paid ad can buy on its own.
              <br /><br />
              Done poorly, it's a drain on time with nothing to show for it.
            </p>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              At Xenariq, social media marketing is not about posting content. It's about building a system — a deliberate, data-informed engine that grows the right audience, says the right things, and moves people from scroll to sale.
              <br /><br />
              Every platform. Every post. Every strategy. Built around one thing: your business growth.
            </p>
          </div>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginTop: 80 }} />
        </div>
      </section>

      {/* ══ 03. WHY BRANDS NEED IT ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={whyRef}>
        <div style={{ opacity: whyVisible ? 1 : 0, transform: whyVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="Why It Matters" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 16px' }}>
            Your buyers are on<br />social media right now.
          </h2>
          <p style={{ ...dm, fontSize: 22, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginBottom: 56 }}>
            The question is who they're seeing instead of you.
          </p>
          <div className="reason-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {[
              { stat: '5.1B', title: 'Visibility at Scale', body: '5.1 billion people use social media. Your ideal customer is already there. Strategic social puts your brand directly in front of them.' },
              { stat: '73%', title: 'Trust Before Purchase', body: '73% of consumers say social media influences their purchase decisions. Your social presence is your brand\'s first impression — judged before they ever visit your website.' },
              { stat: '6.8X', title: 'Compounding Returns', body: 'A strong social presence compounds over time. Every post, every follower, every engagement builds an asset that grows in value month after month.' },
              { stat: '#1', title: 'Revenue Impact', body: 'For most consumer and B2B brands, social media is now the primary discovery channel. Brands that show up consistently and strategically win the customers others miss.' },
            ].map((r, i) => (
              <ReasonCard key={i} {...r} visible={whyVisible} delay={`${i * 0.15}s`} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ 04. WHAT MOST AGENCIES DO ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={problemRef}>
        <div style={{ opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Problem" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 16px' }}>
            Most agencies are<br />posting. Not growing.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            There's a difference between being active on social media and using it to grow a business.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, padding: '0 56px' }}>
            {problemRows.map((row, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 24, paddingTop: 32, paddingBottom: 32, borderBottom: i < problemRows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.5s ease', transitionDelay: `${i * 0.1}s` }}>
                <span style={{ ...geist, fontWeight: 700, fontSize: 13, color: 'rgba(255,255,255,0.2)', flexShrink: 0, width: 24, paddingTop: 4 }}>{row.n}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff', marginBottom: 8 }}>{row.title}</div>
                  <div style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{row.body}</div>
                </div>
                <span style={{ ...geist, fontWeight: 700, fontSize: 24, color: 'rgba(255,80,80,0.6)', flexShrink: 0 }}>✗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 05. HOW XENARIQ DOES IT DIFFERENTLY ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={approachRef}>
        <div style={{ opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Xenariq Way" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            A system built to grow<br />your brand — not just<br />your follower count.
          </h2>
          {approachBlocks.map((block, i) => (
            <div key={i} className="approach-block" style={{ display: 'flex', gap: 80, alignItems: 'center', paddingBottom: 56, borderBottom: i < approachBlocks.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', marginBottom: 56, flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateX(0)' : `translateX(${i % 2 === 0 ? -30 : 30}px)`, transition: 'all 0.7s ease', transitionDelay: `${i * 0.1}s` }}>
              <div style={{ flexShrink: 0, width: 100, textAlign: 'center' }}>
                <span style={{ ...geist, fontWeight: 700, fontSize: 80, color: 'rgba(0,87,255,0.15)', lineHeight: 1 }}>{block.n}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>{block.label}</div>
                <h3 style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff', lineHeight: 1.1, margin: '0 0 16px', whiteSpace: 'pre-line' }}>{block.title}</h3>
                <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, margin: 0 }}>{block.body}</p>
                {block.pill && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#111', border: '1px solid rgba(0,87,255,0.3)', borderRadius: 12, padding: '12px 20px', marginTop: 20, ...dm, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#0057FF' }} />
                    {block.pill}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ 06. COMPARISON ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={compRef}>
        <div style={{ opacity: compVisible ? 1 : 0, transform: compVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Difference" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 16px' }}>
            Typical agency<br />vs XENARIQ.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            See exactly what separates a posting service from a growth system.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, overflow: 'hidden' }}>
            {/* Header */}
            <div style={{ display: 'flex', background: '#111111', padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: '34%', ...dm, fontSize: 13, color: 'transparent' }}>—</div>
              <div style={{ width: '33%', textAlign: 'center', ...dm, fontWeight: 700, fontSize: 15, color: 'rgba(255,255,255,0.4)' }}>Typical Agency</div>
              <div style={{ width: '33%', textAlign: 'center', ...geist, fontWeight: 700, fontSize: 15, color: '#0057FF', background: 'rgba(0,87,255,0.05)', borderRadius: 8, padding: '2px 0' }}>XENARIQ</div>
            </div>
            {comparisonRows.map(([label, bad, good], i) => (
              <div key={i} className="comp-row" style={{ display: 'flex', padding: '20px 40px', borderBottom: i < comparisonRows.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', opacity: compVisible ? 1 : 0, transform: compVisible ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.4s ease', transitionDelay: `${i * 0.06}s` }}>
                <div className="comp-label" style={{ width: '34%', ...dm, fontSize: 15, color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center' }}>{label}</div>
                <div className="comp-col" style={{ width: '33%', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <span style={{ color: 'rgba(255,80,80,0.6)', fontWeight: 700 }}>✗</span>
                  <span style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>{bad.slice(2).trim()}</span>
                </div>
                <div className="comp-col" style={{ width: '33%', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: 'rgba(0,87,255,0.04)', borderRadius: 8, borderRight: '1px solid rgba(0,87,255,0.15)', padding: '4px 8px' }}>
                  <span style={{ color: '#00FF88', fontWeight: 700 }}>✓</span>
                  <span style={{ ...dm, fontSize: 14, color: '#fff' }}>{good.slice(2).trim()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 07. CTA ══ */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, #0057FF, transparent)', opacity: 0.08, borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '30%', right: '10%', width: 400, height: 300, background: 'radial-gradient(ellipse, #00FF88, transparent)', opacity: 0.03, borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <SectionLabel text="Get Started" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(44px,6vw,80px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Your brand deserves<br />social media that<br />actually works.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.75 }}>
            Let's build a social media system that grows your audience, builds trust, and converts followers into customers. Book a free 30-minute strategy call — no pitch, no pressure.
          </p>
          <div className="cta-btns" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 40px rgba(0,87,255,0.3)', transition: 'filter 0.2s,box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.15)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(0,87,255,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(0,87,255,0.3)'; }}
            >Book a Free Strategy Call</Link>
            <Link to="/#contact" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            >Send a Message</Link>
            <a href="https://wa.me/1234567890" data-hover target="_blank" rel="noreferrer" style={{ background: '#25D366', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, textDecoration: 'none' }}>Chat on WhatsApp</a>
          </div>
          <p style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>No pitch. No pressure. Just clarity on how to grow your brand.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 1280, margin: '0 auto' }}>
        <Link to="/" style={{ ...geist, fontWeight: 700, fontSize: 18, color: '#fff', textDecoration: 'none' }}>XENARIQ</Link>
        <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>© 2025 Xenariq. All rights reserved.</span>
      </footer>
    </div>
  );
}