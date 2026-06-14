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
      if (start >= target) { setVal(target); clearInterval(t); } else setVal(start);
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  const display = decimals ? val.toFixed(decimals) : Math.floor(val);
  return <>{prefix}{display}{suffix}</>;
}

const geist = { fontFamily: "'Geist','DM Sans',system-ui,sans-serif" };
const dm = { fontFamily: "'DM Sans',sans-serif" };
const glass = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 20 };
const blue = '#0057FF';
const green = '#00FF88';

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: blue, textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

export default function EmailMarketingService() {
  const [scrolled, setScrolled] = useState(false);
  const [heroActive, setHeroActive] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroActive(true), 200);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  const [overviewRef, overviewVisible] = useReveal();
  const [whyRef, whyVisible] = useReveal();
  const [problemRef, problemVisible] = useReveal();
  const [approachRef, approachVisible] = useReveal();
  const [compRef, compVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  const reasonCards = [
    { num: '$42', numVal: 42, numPrefix: '$', title: 'Unmatched ROI', body: 'Email generates $42 for every $1 spent — making it the single highest-returning marketing channel available to any business, at any size.' },
    { num: '4B', numVal: 4, numSuffix: 'B', title: 'Reach Without Algorithms', body: '4 billion people use email daily. Unlike social media, your message isn\'t filtered by an algorithm — it lands directly in front of the person you\'re targeting.' },
    { num: '3.5X', numVal: 3.5, numSuffix: 'X', numDec: 1, title: 'Automation That Scales', body: 'Automated email sequences convert 3.5x better than broadcast emails. A system built once keeps selling, nurturing, and re-engaging your list around the clock — without extra effort.' },
    { num: '80%', numVal: 80, numSuffix: '%', title: 'Revenue on Autopilot', body: 'Up to 80% of email revenue for top-performing brands comes from automated flows. Abandoned cart. Welcome series. Win-back. These sequences run silently and generate continuously.' },
  ];

  const problems = [
    { n: '01', title: 'Batch-and-Blast Sending', body: 'The same email sent to every subscriber regardless of where they are in the journey. No segmentation. No personalisation. No relevance. High unsubscribes. Low revenue.' },
    { n: '02', title: 'No Automation Infrastructure', body: 'Welcome emails sent manually. Abandoned carts ignored. Lapsed customers never followed up. Revenue left on the table every single day because there is no system in place to capture it.' },
    { n: '03', title: 'Copy That Doesn\'t Convert', body: 'Emails written to fill a template rather than to move a specific reader to a specific action. No clear hook. No compelling offer. No reason to click — and the numbers show it.' },
    { n: '04', title: 'Zero List Strategy', body: 'Growing a list with no plan for how to monetise it, segment it, or keep it healthy. Deliverability suffers. Open rates tank. And a list that should be generating revenue becomes a liability.' },
  ];

  const approaches = [
    { n: '01', label: 'CUSTOMER JOURNEY MAPPING', title: 'We start with the path, not the email.', body: 'Before writing a single subject line, we map your customer journey end to end — identifying every touchpoint where an email can move someone closer to buying, returning, or referring.' },
    { n: '02', label: 'AUTOMATION ARCHITECTURE', title: 'Flows that work while you sleep.', body: 'We build the complete automation infrastructure — welcome sequences, abandoned cart flows, post-purchase journeys, re-engagement campaigns, and upsell sequences. Set up once. Generating revenue continuously.' },
    { n: '03', label: 'HIGH-CONVERSION COPYWRITING', title: 'Every word has a job.', body: 'Our email copy is written to convert — with subject lines built for opens, hooks built for engagement, and CTAs built for clicks. No filler. No fluff. Every email earns its place in the sequence.' },
    { n: '04', label: 'SEGMENTATION & PERSONALISATION', title: 'The right email to the right person.', body: 'We segment your list by behaviour, purchase history, engagement level, and customer stage — so every subscriber receives emails that are relevant to them specifically, not a generic blast sent to everyone.' },
    { n: '05', label: 'PERFORMANCE & DELIVERABILITY', title: 'We optimise for revenue, not open rates.', body: 'Monthly reporting focused on what matters — revenue attributed, conversion rates, flow performance, and list health. We continuously test, refine, and improve so your email system gets stronger over time.' },
  ];

  const compRows = [
    { label: 'Automation Flows', typical: 'Basic or none', xenariq: 'Full journey automated' },
    { label: 'List Segmentation', typical: 'One list, one blast', xenariq: 'Behaviour-based segments' },
    { label: 'Email Copywriting', typical: 'Template-filled', xenariq: 'Conversion-focused copy' },
    { label: 'Customer Journey', typical: 'Not mapped', xenariq: 'End-to-end strategy' },
    { label: 'Reporting', typical: 'Open rates only', xenariq: 'Revenue-attributed insights' },
    { label: 'Deliverability', typical: 'Not monitored', xenariq: 'Actively maintained' },
    { label: 'Personalisation', typical: 'First name only', xenariq: 'Deep behavioural logic' },
    { label: 'Long-term Value', typical: 'List decays over time', xenariq: 'System compounds in value' },
  ];

  return (
    <div className="film-grain" style={{ background: '#080808', minHeight: '100vh', color: '#fff', cursor: 'none' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap');
        html { scroll-behavior: smooth; scrollbar-width: none; }
        html::-webkit-scrollbar { display: none; }
        * { cursor: none !important; box-sizing: border-box; }
        @keyframes floatA { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes floatC { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes floatD { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.5)} }
        @keyframes drawChart { from{stroke-dashoffset:400} to{stroke-dashoffset:0} }
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .rcard { transition: all 0.3s ease; }
        .rcard:hover { border-color: rgba(0,87,255,0.3) !important; transform: translateY(-4px) !important; }
        .prow { transition: background 0.2s ease; }
        .prow:hover { background: rgba(255,255,255,0.01) !important; }
        .hcard { transition: all 0.3s ease; }
        .hcard:hover { border-color: rgba(0,87,255,0.4) !important; transform: translateY(-4px) !important; }
        .chart-path { stroke-dasharray: 400; stroke-dashoffset: 400; }
        .chart-path.active { animation: drawChart 1.2s ease-out 0.8s forwards; }
        @media(max-width:768px){
          .hero-grid{flex-direction:column!important}
          .hero-text{max-width:100%!important;flex:1 1 100%!important}
          .two-col{grid-template-columns:1fr!important}
          .cards-grid{grid-template-columns:1fr!important}
          .approach-block{flex-direction:column!important;gap:24px!important}
          .comp-row > div{font-size:12px!important}
          .hero-vis{display:none!important}
        }
      `}</style>

      <Cursor />

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, padding: '0 40px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none', transition: 'all 0.4s ease' }}>
        <Link to="/" style={{ ...geist, fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', color: '#fff', textDecoration: 'none' }}>XENARIQ</Link>
        <Link to="/#services" style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }} data-hover>← Back to Services</Link>
      </nav>

      {/* ══ 01. HERO ══ */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 40px 80px', position: 'relative', overflow: 'hidden', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ position: 'absolute', top: '50%', left: '-80px', transform: 'translateY(-50%)', width: 600, height: 600, background: `radial-gradient(circle, ${blue}, transparent)`, opacity: 0.08, borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', top: '5%', right: '-60px', width: 400, height: 400, background: `radial-gradient(circle, ${green}, transparent)`, opacity: 0.04, borderRadius: '50%', pointerEvents: 'none', filter: 'blur(50px)' }} />

        <div className="hero-grid" style={{ display: 'flex', gap: 60, alignItems: 'center', width: '100%' }}>
          {/* LEFT */}
          <div className="hero-text" style={{ flex: '0 0 55%', maxWidth: '55%' }}>
            <div style={{ opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.6s ease', display: 'inline-block', background: '#1a1a1a', border: `1px solid rgba(0,87,255,0.4)`, borderRadius: 100, padding: '6px 16px', ...dm, fontSize: 12, color: blue, letterSpacing: '0.1em', marginBottom: 24 }}>
              EMAIL MARKETING & AUTOMATION
            </div>

            {['Your list is an', 'asset. Are you', 'working it?'].map((line, i) => (
              <div key={i} style={{ overflow: 'hidden' }}>
                <div style={{ ...geist, fontWeight: 800, fontSize: 'clamp(44px,7vw,96px)', lineHeight: 0.92, letterSpacing: '-0.03em', color: '#fff', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(100%)', transition: `all 0.8s ease ${120 + i * 120}ms` }}>
                  {line}
                </div>
              </div>
            ))}

            <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: 520, marginTop: 28, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.6s' }}>
              We build email marketing systems that nurture leads, recover lost revenue, and turn your subscriber list into your highest-converting sales channel — on autopilot.
            </p>

            <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.75s' }}>
              <Link to="/#contact" data-hover style={{ background: blue, color: '#fff', borderRadius: 100, padding: '14px 36px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: `0 0 32px rgba(0,87,255,0.25)`, transition: 'filter 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.15)'}
                onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}>
                Start Converting Today
              </Link>
              <a href="#results" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '14px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}>
                See Our Work
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.9s' }}>
              <span style={{ color: blue, fontSize: 14, letterSpacing: 2 }}>★★★★★</span>
              <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Email systems built for 20+ brands across e-commerce, SaaS, and professional services</span>
            </div>
          </div>

          {/* RIGHT — Dashboard */}
          <div className="hero-vis" style={{ flex: '0 0 40%', position: 'relative', height: 520, maxWidth: 480, width: '100%', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 300, height: 300, background: `radial-gradient(circle, ${blue}, transparent)`, opacity: 0.1, borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none' }} />

            {/* CARD 1 — Revenue */}
            <div style={{ ...glass, padding: 28, position: 'absolute', top: 0, left: 0, width: '80%', animation: 'floatA 7s ease-in-out infinite', zIndex: 3 }}>
              <div style={{ ...dm, fontSize: 10, color: blue, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 8 }}>Revenue From Email</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1 }}>$124,800</div>
              <div style={{ ...dm, fontSize: 13, color: green, marginTop: 4, marginBottom: 16 }}>+287% vs last quarter</div>
              {/* SVG chart */}
              <svg viewBox="0 0 280 80" style={{ width: '100%', height: 80, marginBottom: 16, overflow: 'visible' }}>
                <defs>
                  <linearGradient id="emailGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={blue} stopOpacity="0.15" />
                    <stop offset="100%" stopColor={blue} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,72 C40,68 60,58 90,48 C120,38 150,26 180,18 C210,10 240,6 280,2" stroke={blue} strokeWidth="2" fill="none" strokeLinecap="round" className={`chart-path ${heroActive ? 'active' : ''}`} />
                <path d="M0,72 C40,68 60,58 90,48 C120,38 150,26 180,18 C210,10 240,6 280,2 L280,80 L0,80Z" fill="url(#emailGrad)" />
              </svg>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Welcome', 'Nurture', 'Re-engage'].map(p => (
                  <span key={p} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '4px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{p}</span>
                ))}
              </div>
            </div>

            {/* CARD 2 — Open Rate */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid rgba(0,87,255,0.2)`, borderRadius: 16, padding: 20, position: 'absolute', bottom: 40, right: 0, width: '56%', animation: 'floatB 9s ease-in-out infinite', zIndex: 4 }}>
              <div style={{ ...dm, fontSize: 10, color: blue, textTransform: 'uppercase', letterSpacing: '0.15em' }}>Open Rate</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginTop: 4 }}>48.3%</div>
              <div style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 14 }}>Industry avg: 21.5%</div>
              {[
                ['Welcome', 92, blue],
                ['Abandoned', 78, blue],
                ['Nurture', 65, 'rgba(0,87,255,0.5)'],
                ['Promo', 50, 'rgba(0,87,255,0.3)'],
                ['Re-engage', 38, 'rgba(0,87,255,0.15)'],
              ].map(([label, pct, color]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.05)' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 2 }} />
                  </div>
                  <span style={{ ...dm, fontSize: 10, color: 'rgba(255,255,255,0.35)', width: 54, flexShrink: 0 }}>{label}</span>
                </div>
              ))}
            </div>

            {/* CARD 3 — Live pill */}
            <div style={{ background: '#111', border: `1px solid rgba(0,255,136,0.3)`, borderRadius: 100, padding: '10px 20px', position: 'absolute', top: 160, right: -10, display: 'flex', alignItems: 'center', gap: 8, animation: 'floatC 6s ease-in-out infinite', zIndex: 5, whiteSpace: 'nowrap' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: green, animation: 'pulse 2s infinite', flexShrink: 0 }} />
              <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>Automation running — 3,200 active flows</span>
            </div>

            {/* CARD 4 — Active Flows */}
            <div style={{ background: '#111118', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16, position: 'absolute', bottom: 0, left: 0, width: '44%', animation: 'floatD 11s ease-in-out infinite', zIndex: 3 }}>
              <div style={{ ...dm, fontSize: 10, color: blue, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Active Flows</div>
              {[
                ['Welcome Series', blue],
                ['Cart Recovery', blue],
                ['Win-back Flow', green],
              ].map(([label, dotColor]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
                  <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{label}</span>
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
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px', maxWidth: 820 }}>
            Email done right is the highest-ROI channel you have.
          </h2>
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              Email is not dead. It never was. It is, by every measure, still the highest-returning marketing channel available to any business — generating an average of $42 for every $1 spent.
              <br /><br />
              The problem is not email. The problem is how most businesses use it — sporadic newsletters, generic blasts, and zero automation. That's not email marketing. That's email activity.
            </p>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              At Xenariq, email marketing is a complete revenue system — built around strategic sequences, intelligent automation, and copy that actually converts.
              <br /><br />
              We map your customer journey, build the flows that move people through it, and write every word with one purpose: turning subscribers into buyers, and buyers into repeat customers. Automatically.
            </p>
          </div>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginTop: 80 }} />
        </div>
      </section>

      {/* ══ 03. WHY BRANDS NEED IT ══ */}
      <section id="results" style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={whyRef}>
        <div style={{ opacity: whyVisible ? 1 : 0, transform: whyVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="Why It Matters" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 20px' }}>
            Your email list is<br />the only audience<br />you truly own.
          </h2>
          <p style={{ ...dm, fontSize: 22, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginBottom: 60 }}>
            Social platforms change algorithms. Email goes directly to the inbox.
          </p>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20 }}>
            {reasonCards.map((c, i) => (
              <div key={i} className="rcard" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 36, opacity: whyVisible ? 1 : 0, transform: whyVisible ? 'translateY(0)' : 'translateY(24px)', transition: `all 0.6s ease ${i * 150}ms` }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 48, color: blue, lineHeight: 1, marginBottom: 14 }}>
                  {whyVisible ? <CountUp target={c.numVal} suffix={c.numSuffix || ''} prefix={c.numPrefix || ''} decimals={c.numDec || 0} active={whyVisible} /> : c.num}
                </div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff', marginBottom: 12 }}>{c.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{c.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 04. THE PROBLEM ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={problemRef}>
        <div style={{ opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Problem" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 16px' }}>
            Most brands are<br />sending emails.<br />Not building systems.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            There's a difference between an email newsletter and an email revenue engine.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, padding: '40px 56px' }}>
            {problems.map((c, i) => (
              <div key={c.n} className="prow" style={{ display: 'flex', alignItems: 'flex-start', gap: 24, paddingBottom: i < problems.length - 1 ? 32 : 0, paddingTop: i > 0 ? 32 : 0, borderBottom: i < problems.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(16px)', transition: `all 0.5s ease ${i * 100}ms` }}>
                <span style={{ ...geist, fontSize: 13, color: 'rgba(255,255,255,0.2)', fontWeight: 700, flexShrink: 0, paddingTop: 4 }}>{c.n}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <span style={{ color: 'rgba(255,80,80,0.6)', fontSize: 18, fontWeight: 700 }}>✗</span>
                    <div style={{ ...geist, fontWeight: 700, fontSize: 20, color: '#fff' }}>{c.title}</div>
                  </div>
                  <div style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{c.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 05. THE XENARIQ WAY ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={approachRef}>
        <div style={{ opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Xenariq Way" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            An email system<br />built to convert —<br />not just communicate.
          </h2>
          {approaches.map((a, i) => (
            <div key={a.n} className="approach-block" style={{ display: 'flex', alignItems: 'flex-start', gap: 60, paddingBottom: 56, paddingTop: i > 0 ? 56 : 0, borderBottom: i < approaches.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateX(0)' : `translateX(${i % 2 === 0 ? '-30px' : '30px'})`, transition: `all 0.7s ease ${i * 100}ms` }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 80, color: 'rgba(0,87,255,0.15)', lineHeight: 1, flexShrink: 0, width: 80 }}>{a.n}</div>
              <div style={{ flex: 1 }}>
                <div style={{ ...dm, fontSize: 12, color: blue, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>{a.label}</div>
                <h3 style={{ ...geist, fontWeight: 700, fontSize: 36, color: '#fff', lineHeight: 1.1, margin: '0 0 20px' }}>{a.title}</h3>
                <p style={{ ...dm, fontSize: 17, color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, margin: 0, maxWidth: 640 }}>{a.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ 06. COMPARISON ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={compRef}>
        <div style={{ opacity: compVisible ? 1 : 0, transform: compVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Difference" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 16px' }}>
            Typical agency<br />vs XENARIQ.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            See exactly what separates a newsletter service from a revenue-generating email system.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, overflow: 'hidden' }}>
            <div style={{ display: 'flex', background: '#111', padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: '30%' }} />
              <div style={{ width: '35%', textAlign: 'center', ...dm, fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.4)' }}>Typical Agency</div>
              <div style={{ width: '35%', textAlign: 'center', ...geist, fontSize: 15, fontWeight: 700, color: blue, background: 'rgba(0,87,255,0.05)', borderRadius: 8, padding: '4px 0' }}>XENARIQ</div>
            </div>
            {compRows.map((row, i) => (
              <div key={i} className="prow comp-row" style={{ display: 'flex', padding: '20px 40px', borderBottom: i < compRows.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', opacity: compVisible ? 1 : 0, transition: `opacity 0.4s ease ${i * 60}ms` }}>
                <div style={{ width: '30%', ...dm, fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: 500, paddingTop: 2 }}>{row.label}</div>
                <div style={{ width: '35%', textAlign: 'center', ...dm, fontSize: 14, color: 'rgba(255,80,80,0.6)' }}>✗ {row.typical}</div>
                <div style={{ width: '35%', textAlign: 'center', ...dm, fontSize: 14, color: green, background: 'rgba(0,87,255,0.03)', borderLeft: '1px solid rgba(0,87,255,0.1)', paddingLeft: 12 }}>✓ {row.xenariq}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 07. CTA ══ */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: `radial-gradient(ellipse, rgba(0,87,255,0.08), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '25%', right: '8%', width: 300, height: 300, background: `radial-gradient(ellipse, rgba(0,255,136,0.03), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <SectionLabel text="Get Started" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,6vw,80px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Your email list should<br />be your best-performing<br />sales channel.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Let's build an email marketing system that nurtures your leads, recovers lost revenue, and converts your list into consistent sales — automatically. Book a free 30-minute strategy call — no pitch, no pressure.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            <Link to="/#contact" data-hover style={{ background: blue, color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: `0 0 40px rgba(0,87,255,0.3)` }}>
              Book a Free Strategy Call
            </Link>
            <Link to="/#contact" data-hover style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 100, padding: '16px 32px', ...geist, fontSize: 16, textDecoration: 'none' }}>
              Send a Message
            </Link>
            <a href="https://wa.me/1234567890" data-hover style={{ background: '#25D366', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, fontWeight: 600, textDecoration: 'none' }}>
              💬 Chat on WhatsApp
            </a>
          </div>
          <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
            No pitch. No pressure. Just clarity on how to grow your revenue through email.
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 1280, margin: '0 auto', ...dm, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
        <span style={{ ...geist, fontWeight: 700, color: 'rgba(255,255,255,0.6)', fontSize: 16 }}>XENARIQ</span>
        <span>© 2025 Xenariq. All rights reserved.</span>
      </footer>
    </div>
  );
}