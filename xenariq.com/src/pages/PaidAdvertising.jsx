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

const geist = { fontFamily: "'Geist','DM Sans',system-ui,sans-serif" };
const dm = { fontFamily: "'DM Sans',sans-serif" };

function SectionLabel({ text }) {
  return <div style={{ fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', ...dm, marginBottom: 20 }}>{text}</div>;
}

const problemRows = [
  { n: '01', title: 'Broad Targeting That Wastes Budget', body: 'Targeting audiences that are too wide means your ads reach people who will never buy from you. Your budget gets consumed. Your results stay flat.' },
  { n: '02', title: 'Set-and-Forget Campaign Management', body: 'Launching a campaign and checking it once a month is not management. Paid advertising requires daily monitoring, constant testing, and rapid optimisation to perform. Most agencies do none of this.' },
  { n: '03', title: 'Weak Creative That Nobody Clicks', body: 'Ad creative is the single biggest factor in paid performance. Generic imagery, weak headlines, and no clear value proposition means low click rates, high costs, and campaigns that never find traction.' },
  { n: '04', title: 'No Conversion Path Behind the Ad', body: 'An ad that drives traffic to a page that doesn\'t convert is just expensive traffic. Without a landing page built to convert, optimised forms, and a follow-up system — ad spend becomes a sunk cost.' },
];

const approachBlocks = [
  { n: '01', label: 'PRECISION AUDIENCE BUILDING', title: "We find your exact buyer.\nThen we find more of them.", body: 'Before a single ad launches, we build detailed audience profiles based on your ideal customer — their demographics, interests, behaviours, and purchase intent. We then use lookalike modelling to scale what\'s working to the widest possible qualified audience.', pill: 'Audience validated before spend begins' },
  { n: '02', label: 'CREATIVE THAT CONVERTS', title: "The ad is the strategy.\nNot just the wrapper.", body: 'We develop ad creative built around your customer\'s specific pain points, desires, and objections. Every headline, every visual direction, every CTA is tested and refined until we find the combination that converts — then we scale it aggressively.' },
  { n: '03', label: 'FULL-FUNNEL CAMPAIGN ARCHITECTURE', title: "Awareness. Consideration.\nConversion. All connected.", body: 'We build campaigns across the entire funnel — cold audiences at the top, warm retargeting in the middle, and high-intent conversion campaigns at the bottom. Every stage feeds the next, compounding performance across the full system.' },
  { n: '04', label: 'DAILY OPTIMISATION', title: "We don't set and forget.\nWe optimise relentlessly.", body: 'Every campaign is monitored daily. Underperforming ad sets are paused. Winning variations are scaled. Bids are adjusted in real time. The difference between average and exceptional paid performance is what happens after launch.' },
  { n: '05', label: 'TRANSPARENT REPORTING', title: "You always know exactly\nwhere every pound went.", body: 'Every month you receive a clear, plain-language report showing what was spent, what it generated, and what we\'re doing next. No agency jargon. No vanity metrics. Just the numbers that connect directly to your business growth.' },
];

const comparisonRows = [
  ['Audience Targeting', '✗ Broad & untested', '✓ Research-validated'],
  ['Ad Creative', '✗ Generic templates', '✓ Custom & conversion-built'],
  ['Campaign Management', '✗ Monthly check-ins', '✓ Daily optimisation'],
  ['Funnel Structure', '✗ Single campaign', '✓ Full-funnel architecture'],
  ['Budget Efficiency', '✗ Spend without system', '✓ Every pound tracked'],
  ['A/B Testing', '✗ Rarely or never', '✓ Continuous testing'],
  ['Reporting', '✗ Impressions & clicks', '✓ Revenue & ROAS focused'],
  ['Landing Pages', '✗ Send to homepage', '✓ Conversion-optimised pages'],
];

const barHeights = [24, 36, 48, 62, 78, 100];

export default function PaidAdvertising() {
  const [scrolled, setScrolled] = useState(false);
  const [heroActive, setHeroActive] = useState(false);
  const [barsGrown, setBarsGrown] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroActive(true), 300);
    const t2 = setTimeout(() => setBarsGrown(true), 600);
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
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(0.8)}}
        .film-grain::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .comp-row:hover{background:rgba(255,255,255,0.01)!important}
        .reason-card{transition:all 0.3s ease}
        .reason-card:hover{transform:translateY(-4px)!important;border-color:rgba(0,87,255,0.3)!important}
        @media(max-width:768px){
          .hero-grid{grid-template-columns:1fr!important}
          .hero-visual{display:none!important}
          .overview-grid{grid-template-columns:1fr!important}
          .reason-grid{grid-template-columns:1fr 1fr!important}
          .hero-h{font-size:52px!important}
          .sec-h{font-size:44px!important}
          .approach-block{flex-direction:column!important;gap:24px!important}
          .comp-row{flex-direction:column!important;gap:8px!important;padding:16px 20px!important}
          .comp-label{width:100%!important}
          .comp-col{width:100%!important;text-align:left!important}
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
        <div style={{ position: 'absolute', top: '50%', left: '5%', transform: 'translateY(-50%)', width: 600, height: 600, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.09, borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 80, right: 80, width: 400, height: 400, background: 'radial-gradient(circle, #FF6B35, transparent)', opacity: 0.04, borderRadius: '50%', filter: 'blur(70px)', pointerEvents: 'none' }} />

        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', width: '100%' }}>
          {/* LEFT */}
          <div>
            <div style={{ display: 'inline-block', background: '#1a1a1a', border: '1px solid rgba(0,87,255,0.4)', borderRadius: 100, padding: '6px 16px', ...dm, fontSize: 12, color: '#0057FF', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: heroActive ? 1 : 0, transition: 'opacity 0.6s ease' }}>
              Paid Advertising
            </div>

            <h1 className="hero-h" style={{ ...geist, fontWeight: 700, fontSize: 88, lineHeight: 0.92, letterSpacing: '-0.03em', color: '#fff', margin: '24px 0 0' }}>
              {['Every pound spent.', 'Every lead tracked.', 'Every result proven.'].map((line, i) => (
                <span key={i} style={{ display: 'block', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease', transitionDelay: `${0.1 + i * 0.12}s` }}>{line}</span>
              ))}
            </h1>

            <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: 520, marginTop: 24, opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s ease', transitionDelay: '0.45s' }}>
              We build and manage paid advertising systems across Meta and Google that generate qualified leads, drive revenue, and deliver measurable return — not just clicks and impressions.
            </p>

            <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap', opacity: heroActive ? 1 : 0, transition: 'opacity 0.7s ease', transitionDelay: '0.6s' }}>
              <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '14px 36px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 32px rgba(0,87,255,0.25)', transition: 'filter 0.2s,box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.15)'; e.currentTarget.style.boxShadow = '0 0 48px rgba(0,87,255,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(0,87,255,0.25)'; }}
              >Get a Free Ads Audit</Link>
              <Link to="/#work" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '14px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
              >See Our Results</Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, opacity: heroActive ? 1 : 0, transition: 'opacity 0.7s ease', transitionDelay: '0.75s' }}>
              <span style={{ color: '#0057FF', fontSize: 16 }}>★★★★★</span>
              <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>4.1X average ROAS across all client campaigns</span>
            </div>
          </div>

          {/* RIGHT — Dashboard Visual */}
          <div className="hero-visual" style={{ position: 'relative', width: '100%', maxWidth: 480, height: 540, margin: '0 auto' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 280, height: 280, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.09, borderRadius: '50%', filter: 'blur(50px)' }} />

            {/* CARD 1 — ROAS */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '78%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 20, padding: 28, animation: 'floatA 8s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.4s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Return On Ad Spend</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 48, color: '#fff', marginTop: 8, lineHeight: 1 }}>4.1X</div>
              <div style={{ ...dm, fontSize: 13, color: '#00FF88', marginTop: 4 }}>Every $1 spent returned $4.10</div>
              {/* Bar chart */}
              <div style={{ display: 'flex', alignItems: 'flex-end', height: 80, gap: 8, marginTop: 16 }}>
                {barHeights.map((h, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ width: '100%', height: barsGrown ? `${h}%` : '0%', background: 'linear-gradient(180deg, #0057FF, rgba(0,87,255,0.3))', borderRadius: '4px 4px 0 0', transition: `height 0.6s ease ${i * 0.08}s` }} />
                    <span style={{ ...dm, fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>M{i + 1}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                {['Meta Ads', 'Google Ads', 'Retargeting'].map(p => (
                  <span key={p} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '4px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{p}</span>
                ))}
              </div>
            </div>

            {/* CARD 2 — Cost per lead */}
            <div style={{ position: 'absolute', bottom: 60, right: 0, width: '54%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.2)', borderRadius: 16, padding: 20, animation: 'floatB 10s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.6s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Cost Per Lead</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginTop: 4 }}>$18.40</div>
              <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginBottom: 12 }}>↓ 52% vs. industry avg</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Before</div>
                  <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'line-through' }}>$38.20</div>
                </div>
                <div style={{ color: '#0057FF', fontSize: 16 }}>→</div>
                <div>
                  <div style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>After</div>
                  <div style={{ ...geist, fontWeight: 700, fontSize: 13, color: '#00FF88' }}>$18.40</div>
                </div>
              </div>
            </div>

            {/* CARD 3 — Live spend pill */}
            <div style={{ position: 'absolute', top: 180, right: -12, background: '#111', border: '1px solid rgba(0,255,136,0.25)', borderRadius: 100, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 8, animation: 'floatC 6s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.8s', zIndex: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0057FF', animation: pulsing ? 'pulse 2s ease-in-out infinite' : 'none' }} />
              <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.75)', whiteSpace: 'nowrap' }}>$48,200 in tracked ad spend</span>
            </div>

            {/* CARD 4 — Conversions */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '46%', background: '#111118', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16, animation: 'floatD 12s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '1s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Conversions</div>
              {[['Click Rate', '4.8%', false], ['Conv. Rate', '6.2%', false], ['Leads This Mo.', '847', true]].map(([label, val, green]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{label}</span>
                  <span style={{ ...dm, fontSize: 12, color: green ? '#00FF88' : 'rgba(255,255,255,0.7)', fontWeight: green ? 700 : 400 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 02. OVERVIEW ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={overviewRef}>
        <div style={{ opacity: overviewVisible ? 1 : 0, transform: overviewVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="What It Is" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 64px' }}>
            Paid advertising done right<br />is the fastest path<br />to predictable revenue.
          </h2>
          <div className="overview-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              Paid advertising is the only marketing channel that can put your brand in front of exactly the right person at exactly the right moment — and prove the return in real time.
              <br /><br />
              But most businesses are burning budget on campaigns that were never built to perform. Wrong audiences. Weak creative. No conversion architecture. Just spend without a system.
            </p>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              At Xenariq, paid advertising is not about running ads. It's about engineering a revenue system — one where every campaign has a defined objective, every audience is researched and validated, and every pound of spend is tracked against a measurable outcome.
              <br /><br />
              Meta. Google. Retargeting. All of it built to perform — and optimised relentlessly until it does.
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
            The brands winning<br />right now are the ones<br />spending smarter.
          </h2>
          <p style={{ ...dm, fontSize: 22, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginBottom: 56 }}>
            Not more. Smarter. There's a significant difference.
          </p>
          <div className="reason-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {[
              { stat: '$8.5T', title: 'Global Digital Ad Market', body: 'Digital advertising is an $8.5 trillion industry because it works. Businesses that invest strategically in paid ads grow faster than those that don\'t — full stop.' },
              { stat: '200%', title: 'Average ROI on Google Ads', body: 'Businesses earn an average of $2 for every $1 spent on Google Search Ads. With the right strategy, that number is significantly higher — as our client results consistently show.' },
              { stat: '7X', title: 'Retargeting Converts Higher', body: 'Website visitors who are retargeted with ads are 7X more likely to convert than cold audiences. Without a retargeting system, you\'re leaving the majority of your ad spend\'s potential on the table.' },
              { stat: '3.2B', title: 'Daily Active Meta Users', body: '3.2 billion people use Meta platforms every single day. Precision targeting by interest, behaviour, location, and income means your ads reach exactly the people most likely to buy.' },
            ].map((r, i) => (
              <div key={i} className="reason-card" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 36, opacity: whyVisible ? 1 : 0, transform: whyVisible ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.5s ease', transitionDelay: `${i * 0.15}s` }}>
                <div style={{ ...geist, fontWeight: 700, fontSize: 48, color: '#0057FF', lineHeight: 1 }}>{r.stat}</div>
                <div style={{ ...geist, fontWeight: 700, fontSize: 18, color: '#fff', marginTop: 12, marginBottom: 10 }}>{r.title}</div>
                <div style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{r.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 04. PROBLEM ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={problemRef}>
        <div style={{ opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Problem" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 16px' }}>
            Most agencies spend<br />your budget. Not grow it.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            Running ads and running profitable ads are two completely different things.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, padding: '0 56px' }}>
            {problemRows.map((row, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 24, paddingTop: 32, paddingBottom: 32, borderBottom: i < problemRows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', opacity: problemVisible ? 1 : 0, transform: problemVisible ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.5s ease', transitionDelay: `${i * 0.1}s` }}>
                <span style={{ ...geist, fontWeight: 700, fontSize: 13, color: 'rgba(255,255,255,0.2)', flexShrink: 0, paddingTop: 4 }}>{row.n}</span>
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

      {/* ══ 05. APPROACH ══ */}
      <section style={{ padding: '100px 40px', maxWidth: 1280, margin: '0 auto' }} ref={approachRef}>
        <div style={{ opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateY(0)' : 'translateY(36px)', transition: 'all 0.65s ease' }}>
          <SectionLabel text="The Xenariq Way" />
          <h2 className="sec-h" style={{ ...geist, fontWeight: 700, fontSize: 72, lineHeight: 0.92, color: '#fff', margin: '0 0 80px' }}>
            A paid advertising system<br />engineered to return more<br />than it costs.
          </h2>
          {approachBlocks.map((block, i) => (
            <div key={i} className="approach-block" style={{ display: 'flex', gap: 80, alignItems: 'center', paddingBottom: 56, borderBottom: i < approachBlocks.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', marginBottom: 56, flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', opacity: approachVisible ? 1 : 0, transform: approachVisible ? 'translateX(0)' : `translateX(${i % 2 === 0 ? -30 : 30}px)`, transition: 'all 0.7s ease', transitionDelay: `${i * 0.1}s` }}>
              <div style={{ flexShrink: 0, width: 100, textAlign: 'center' }}>
                <span style={{ ...geist, fontWeight: 700, fontSize: 80, color: 'rgba(0,87,255,0.12)', lineHeight: 1 }}>{block.n}</span>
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
            See exactly what separates ad spend from ad performance.
          </p>
          <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, overflow: 'hidden' }}>
            <div style={{ display: 'flex', background: '#111111', padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: '34%' }} />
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
        <div style={{ position: 'absolute', top: '40%', left: '5%', width: 400, height: 300, background: 'radial-gradient(ellipse, rgba(255,107,53,0.06), transparent)', borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <SectionLabel text="Get Started" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(44px,6vw,80px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Stop guessing.<br />Start scaling with<br />ads that perform.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.75 }}>
            Book a free 30-minute ads audit. We'll review your current setup — or help you build one from scratch — and show you exactly where the growth opportunity is.
          </p>
          <div className="cta-btns" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 40px rgba(0,87,255,0.3)', transition: 'filter 0.2s,box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.15)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(0,87,255,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(0,87,255,0.3)'; }}
            >Get a Free Ads Audit</Link>
            <Link to="/#contact" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            >Send a Message</Link>
            <a href="https://wa.me/1234567890" data-hover target="_blank" rel="noreferrer" style={{ background: '#25D366', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, textDecoration: 'none' }}>Chat on WhatsApp</a>
          </div>
          <p style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>No pitch. No pressure. Just clarity on where your ad budget should actually be going.</p>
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