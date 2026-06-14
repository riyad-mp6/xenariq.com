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
      <div ref={dot} style={{ position: 'fixed', width: 8, height: 8, background: '#fff', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9999, transition: 'width .15s,height .15s' }} />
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
const glass = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20 };
const blue = '#0057FF';
const green = '#00FF88';

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: blue, textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

function RevealSection({ children, delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(36px)', transition: `all 0.65s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

export default function SEOCROService() {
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
    { num: '92%', title: 'Traffic Goes to Page One', body: '92% of all search traffic goes to the first page of Google results. If you\'re not there, you don\'t exist to the vast majority of people searching for what you offer.' },
    { num: '0¢', title: 'Zero Cost Per Click', body: 'Unlike paid ads, organic traffic costs nothing per click. Once you rank, you receive compounding traffic with no ongoing ad spend — making SEO the highest long-term ROI channel available to any business.' },
    { num: '3.4X', title: 'CRO Multiplies Every Channel', body: 'Improving your conversion rate from 1.4% to 4.8% means you get 3.4X more customers from the same traffic — without spending more on acquisition. CRO is the lever that makes every other channel perform better.' },
    { num: '14.6%', title: 'SEO Closes More', body: 'Inbound leads from SEO have a 14.6% close rate compared to 1.7% for outbound methods like cold calls. Customers who find you through search are already looking for exactly what you offer.' },
  ];

  const problems = [
    { n: '01', title: 'Targeting Keywords Nobody Buys From', body: 'High volume keywords with low purchase intent sound impressive in reports but generate traffic that never converts. Ranking for the wrong terms is just vanity.' },
    { n: '02', title: 'SEO Without Conversion Architecture', body: 'Getting traffic to a page that isn\'t built to convert is like filling a leaking bucket. Without CRO, even top rankings fail to generate meaningful business impact.' },
    { n: '03', title: 'Keyword Stuffing Over Genuine Authority', body: 'Manipulative SEO tactics that once worked now cause penalties. Google rewards genuine expertise, relevant content, and real authority — not keyword density and link farms.' },
    { n: '04', title: 'Monthly Reports With No Strategy', body: 'Receiving a spreadsheet of keyword positions each month without a clear strategy for improvement is not SEO. It\'s reporting. And reporting alone changes nothing.' },
  ];

  const approaches = [
    { n: '01', label: 'INTENT-DRIVEN KEYWORD STRATEGY', title: 'We target keywords buyers actually use.', body: 'We don\'t chase volume. We research the specific search terms your ideal customer uses at the exact moment they\'re ready to buy — then build a ranking strategy around those high-intent, high-value keywords that actually drive revenue.' },
    { n: '02', label: 'TECHNICAL SEO FOUNDATION', title: 'If Google can\'t read it, it can\'t rank it.', body: 'We audit and fix every technical issue that stops your site from ranking — page speed, crawlability, indexation, Core Web Vitals, structured data, and mobile performance. The foundation has to be right before anything else works.' },
    { n: '03', label: 'CONTENT THAT RANKS AND CONVERTS', title: 'Authority content. Built for humans and algorithms.', body: 'We create content that earns search rankings and then converts the visitors those rankings deliver. Every article, landing page, and resource is researched, structured, and written to serve both Google and your potential customer.' },
    { n: '04', label: 'CONVERSION RATE OPTIMISATION', title: 'More traffic means nothing without better conversion.', body: 'We analyse how visitors behave on your website — where they drop off, what they click, what stops them from enquiring. Then we systematically test and improve every element of the conversion path until your website converts as well as it ranks.' },
    { n: '05', label: 'COMPOUNDING GROWTH TRACKING', title: 'Every month we build on the month before.', body: 'SEO and CRO compound. Rankings improve. Conversion rates increase. Revenue grows. We track every metric that connects to your business outcomes and report in plain language — showing exactly how organic growth is building a long-term asset for your brand.' },
  ];

  const compRows = [
    { label: 'Keyword Strategy', typical: 'Volume-chasing', xenariq: 'Intent-driven research' },
    { label: 'Technical SEO', typical: 'Surface-level fixes', xenariq: 'Full technical audit' },
    { label: 'Content Approach', typical: 'Generic articles', xenariq: 'Authority-building content' },
    { label: 'CRO Integration', typical: 'SEO only, no CRO', xenariq: 'SEO and CRO combined' },
    { label: 'Conversion Testing', typical: 'Rarely tested', xenariq: 'Systematic A/B testing' },
    { label: 'Reporting Focus', typical: 'Rankings spreadsheet', xenariq: 'Revenue impact reporting' },
    { label: 'Link Building', typical: 'Quantity over quality', xenariq: 'Authority-relevant links' },
    { label: 'Long-term Value', typical: 'Rankings without assets', xenariq: 'Compounding organic system' },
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
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.4)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideRight { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .rcard:hover { border-color: rgba(0,87,255,0.3) !important; transform: translateY(-4px) !important; }
        .rcard { transition: all 0.3s ease; }
        .prow:hover { background: rgba(255,255,255,0.01) !important; }
        .prow { transition: background 0.2s ease; }
        .hcard:hover { border-color: rgba(0,87,255,0.4) !important; transform: translateY(-4px) !important; }
        .hcard { transition: all 0.3s ease; }
        @media(max-width:768px){
          .hero-grid{flex-direction:column!important}
          .hero-text{max-width:100%!important}
          .two-col{grid-template-columns:1fr!important}
          .cards-grid{grid-template-columns:1fr!important}
          .comp-row{flex-direction:column!important;gap:8px!important}
          .comp-row > div{width:100%!important;text-align:left!important}
          .approach-block{flex-direction:column!important;gap:24px!important}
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
        {/* Orbs */}
        <div style={{ position: 'absolute', top: '50%', left: '-100px', transform: 'translateY(-50%)', width: 600, height: 600, background: `radial-gradient(circle, ${blue}, transparent)`, opacity: 0.08, borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', top: '10%', right: '-80px', width: 400, height: 400, background: `radial-gradient(circle, ${green}, transparent)`, opacity: 0.05, borderRadius: '50%', pointerEvents: 'none', filter: 'blur(50px)' }} />

        <div className="hero-grid" style={{ display: 'flex', gap: 60, alignItems: 'center', width: '100%', flexWrap: 'wrap' }}>
          {/* LEFT */}
          <div className="hero-text" style={{ flex: '0 0 55%', maxWidth: '55%' }}>
            {/* Label pill */}
            <div style={{ opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease', display: 'inline-block', background: '#1a1a1a', border: `1px solid rgba(0,87,255,0.4)`, borderRadius: 100, padding: '6px 16px', ...dm, fontSize: 12, color: blue, letterSpacing: '0.1em', marginBottom: 24 }}>
              SEO & CONVERSION RATE OPTIMISATION
            </div>

            {/* Headline */}
            {['Rank higher.', 'Convert better.', 'Grow without ads.'].map((line, i) => (
              <div key={i} style={{ overflow: 'hidden' }}>
                <div style={{ ...geist, fontWeight: 800, fontSize: 'clamp(44px,7vw,96px)', lineHeight: 0.92, letterSpacing: '-0.03em', color: '#fff', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(100%)', transition: `all 0.8s ease ${120 + i * 120}ms` }}>
                  {line}
                </div>
              </div>
            ))}

            <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: 520, marginTop: 28, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.6s' }}>
              We build SEO and conversion systems that bring the right traffic to your website — and then turn that traffic into leads, sales, and revenue. No ad spend required.
            </p>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.75s' }}>
              <Link to="/#contact" data-hover style={{ background: blue, color: '#fff', borderRadius: 100, padding: '14px 36px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: `0 0 32px rgba(0,87,255,0.25)`, transition: 'filter 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.15)'}
                onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}>
                Get a Free SEO Audit
              </Link>
              <a href="#results" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '14px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}>
                See Our Results
              </a>
            </div>

            {/* Social proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.9s' }}>
              <span style={{ color: blue, fontSize: 14, letterSpacing: 2 }}>★★★★★</span>
              <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Page 1 rankings achieved for 35+ keywords across client websites</span>
            </div>
          </div>

          {/* RIGHT — Dashboard */}
          <div style={{ flex: '0 0 40%', position: 'relative', height: 540, maxWidth: 480, width: '100%', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}>
            {/* Green orb behind */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 260, height: 260, background: `radial-gradient(circle, ${green}, transparent)`, opacity: 0.06, borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none' }} />

            {/* CARD 1 — Keyword Rankings */}
            <div style={{ ...glass, border: `1px solid rgba(0,87,255,0.25)`, padding: 28, position: 'absolute', top: 0, left: 0, width: '80%', animation: 'floatA 8s ease-in-out infinite', zIndex: 3 }}>
              <div style={{ ...dm, fontSize: 10, color: blue, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 8 }}>Keyword Rankings</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1 }}>Page 1</div>
              <div style={{ ...dm, fontSize: 13, color: green, marginTop: 4, marginBottom: 16 }}>35 keywords ranked this month</div>
              {[['best crm software', '#1'], ['project management tool', '#2'], ['email marketing platform', '#3']].map(([kw, rank], i) => (
                <div key={kw} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', animation: `slideRight 0.5s ease ${1000 + i * 100}ms both` }}>
                  <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{kw}</span>
                  <span style={{ ...geist, fontWeight: 700, fontSize: 14, color: green }}>{rank}</span>
                </div>
              ))}
              <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic', marginTop: 10 }}>↑ All moved from page 3+</div>
            </div>

            {/* CARD 2 — Conversion Rate */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid rgba(0,255,136,0.2)`, borderRadius: 16, padding: 20, position: 'absolute', bottom: 60, right: 0, width: '54%', animation: 'floatB 10s ease-in-out infinite', zIndex: 4 }}>
              <div style={{ ...dm, fontSize: 10, color: green, textTransform: 'uppercase', letterSpacing: '0.15em' }}>Conversion Rate</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginTop: 4 }}>4.8%</div>
              <div style={{ ...dm, fontSize: 12, color: green }}>↑ from 1.4% before CRO</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>Before</div>
                  <div style={{ ...geist, fontWeight: 700, fontSize: 14, color: 'rgba(255,255,255,0.35)', textDecoration: 'line-through' }}>1.4%</div>
                </div>
                <span style={{ color: blue, fontSize: 16 }}>→</span>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ ...dm, fontSize: 13, color: green }}>After</div>
                  <div style={{ ...geist, fontWeight: 700, fontSize: 14, color: green }}>4.8%</div>
                </div>
              </div>
            </div>

            {/* CARD 3 — Organic traffic pill */}
            <div style={{ background: '#111', border: `1px solid rgba(0,255,136,0.25)`, borderRadius: 100, padding: '10px 20px', position: 'absolute', top: 200, right: -12, display: 'flex', alignItems: 'center', gap: 8, animation: 'floatC 6s ease-in-out infinite', zIndex: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: green, animation: 'pulse 2s infinite', flexShrink: 0 }} />
              <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.75)', whiteSpace: 'nowrap' }}>+290% organic traffic in 6 months</span>
            </div>

            {/* CARD 4 — Traffic Sources */}
            <div style={{ background: '#111118', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16, position: 'absolute', bottom: 0, left: 0, width: '46%', animation: 'floatD 12s ease-in-out infinite', zIndex: 3 }}>
              <div style={{ ...dm, fontSize: 10, color: blue, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Traffic Sources</div>
              {[['Organic', 72, green], ['Direct', 18, blue], ['Referral', 10, 'rgba(255,255,255,0.2)']].map(([label, pct, color]) => (
                <div key={label} style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>{label}</span>
                    <span style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{pct}%</span>
                  </div>
                  <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.05)' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 2 }} />
                  </div>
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
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,72px)', lineHeight: 0.92, color: '#fff', margin: '0 0 60px', maxWidth: 900 }}>
            SEO and CRO together are the most powerful long-term growth asset you can build.
          </h2>
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              SEO gets you found. CRO makes sure being found actually turns into revenue.
              <br /><br />
              Most businesses invest in one and ignore the other — and then wonder why their traffic doesn't convert, or why their conversions don't scale.
              <br /><br />
              Done in isolation, both underperform. Done together, they compound — building a traffic and conversion system that grows in value every single month.
            </p>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              At Xenariq, SEO and CRO are treated as a single connected system.
              <br /><br />
              We don't just rank your website. We make sure every visitor who lands on it has the highest possible chance of becoming a customer.
              <br /><br />
              More of the right traffic. Converting at a higher rate. Month after month after month.
              <br /><br />
              That's the compounding growth no ad budget can replicate.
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
            Your customers are<br />searching for you.<br />Are they finding you?
          </h2>
          <p style={{ ...dm, fontSize: 22, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginBottom: 60 }}>
            If you're not on page one, you're functionally invisible to the majority of buyers.
          </p>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20 }}>
            {reasonCards.map((c, i) => (
              <div key={i} className="rcard" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 36, opacity: whyVisible ? 1 : 0, transform: whyVisible ? 'translateY(0)' : 'translateY(24px)', transition: `all 0.6s ease ${i * 150}ms` }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 48, color: blue, lineHeight: 1, marginBottom: 14 }}>{c.num}</div>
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
            Most agencies chase<br />rankings. Not revenue.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            Ranking on page one means nothing if the traffic that arrives doesn't convert into customers.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, padding: '40px 56px' }}>
            {problems.map((c, i) => (
              <div key={c.n} className="prow" style={{ display: 'flex', alignItems: 'flex-start', gap: 24, paddingBottom: i < problems.length - 1 ? 32 : 0, paddingTop: i > 0 ? 32 : 0, borderBottom: i < problems.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(16px)', transition: `all 0.5s ease ${i * 100}ms` }}>
                <span style={{ ...geist, fontSize: 13, color: 'rgba(255,255,255,0.2)', fontWeight: 700, flexShrink: 0, paddingTop: 4 }}>{c.n}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <span style={{ color: 'rgba(255,80,80,0.6)', fontSize: 16 }}>✗</span>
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
            We don't just rank<br />your website. We make<br />it generate revenue.
          </h2>
          {approaches.map((a, i) => (
            <div key={a.n} className="approach-block" style={{ display: 'flex', alignItems: 'flex-start', gap: 60, paddingBottom: 56, paddingTop: i > 0 ? 56 : 0, borderBottom: i < approaches.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateX(0)' : `translateX(${i % 2 === 0 ? '-30px' : '30px'})`, transition: `all 0.7s ease ${i * 100}ms` }}>
              <div style={{ ...geist, fontWeight: 700, fontSize: 80, color: 'rgba(0,87,255,0.12)', lineHeight: 1, flexShrink: 0, width: 80 }}>{a.n}</div>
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
            See exactly what separates chasing rankings from building a revenue system.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, overflow: 'hidden' }}>
            {/* Header */}
            <div style={{ display: 'flex', background: '#111', padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: '30%' }} />
              <div style={{ width: '35%', textAlign: 'center', ...dm, fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.4)' }}>Typical Agency</div>
              <div style={{ width: '35%', textAlign: 'center', ...geist, fontSize: 15, fontWeight: 700, color: blue, background: 'rgba(0,87,255,0.05)', borderRadius: 8, padding: '4px 0' }}>XENARIQ</div>
            </div>
            {compRows.map((row, i) => (
              <div key={i} className="prow comp-row" style={{ display: 'flex', padding: '20px 40px', borderBottom: i < compRows.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', opacity: compVisible ? 1 : 0, transition: `opacity 0.4s ease ${i * 60}ms` }}>
                <div style={{ width: '30%', ...dm, fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: 500, paddingTop: 2 }}>{row.label}</div>
                <div style={{ width: '35%', textAlign: 'center', ...dm, fontSize: 14, color: 'rgba(255,80,80,0.6)' }}>✗ {row.typical}</div>
                <div style={{ width: '35%', textAlign: 'center', ...dm, fontSize: 14, color: green, background: 'rgba(0,87,255,0.03)', borderLeft: '1px solid rgba(0,87,255,0.1)', paddingLeft: 16 }}>✓ {row.xenariq}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 07. FINAL CTA ══ */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }} ref={ctaRef}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: `radial-gradient(ellipse, rgba(0,87,255,0.08), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '30%', right: '10%', width: 300, height: 300, background: `radial-gradient(ellipse, rgba(0,255,136,0.04), transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <SectionLabel text="Get Started" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6.5vw,80px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Your website should be<br />your best salesperson.<br />Let's make it one.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Book a free SEO and CRO audit. We'll analyse your current rankings, identify your biggest conversion gaps, and show you exactly where the organic growth opportunity is.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            <Link to="/#contact" data-hover style={{ background: blue, color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: `0 0 40px rgba(0,87,255,0.3)` }}>
              Get a Free SEO Audit
            </Link>
            <Link to="/#contact" data-hover style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 100, padding: '16px 32px', ...geist, fontSize: 16, textDecoration: 'none' }}>
              Send a Message
            </Link>
            <a href="https://wa.me/1234567890" data-hover style={{ background: '#25D366', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, fontWeight: 600, textDecoration: 'none' }}>
              💬 Chat on WhatsApp
            </a>
          </div>
          <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
            No pitch. No pressure. Just a clear picture of where your organic growth is being left behind.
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