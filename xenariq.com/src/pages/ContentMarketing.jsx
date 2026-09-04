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
  { n: '01', title: 'Content Without a Strategy', body: 'Publishing articles on random topics with no defined audience, no keyword intent, and no connection to business goals is just activity. It produces traffic that never converts and content that never compounds.' },
  { n: '02', title: 'Volume Over Value', body: 'Producing 20 shallow articles a month creates noise, not authority. Google now rewards genuine depth, expertise, and relevance. Thin content doesn\'t rank, doesn\'t convert, and actively damages credibility.' },
  { n: '03', title: 'No Distribution System', body: 'Creating content without a distribution strategy means it never reaches the audience it was built for. Most agencies write and publish — then move on. The content simply sits there, unseen.' },
  { n: '04', title: 'Content Disconnected From Revenue', body: 'When content isn\'t connected to lead generation, nurture sequences, and sales enablement — it becomes a cost centre with no clear return. Content should feed the entire funnel, not just fill a blog page.' },
];

const approachBlocks = [
  { n: '01', label: 'AUDIENCE & INTENT RESEARCH', title: "We start with who\nyou're writing for.", body: 'Before a single word is written, we research your ideal customer — their questions, their search behaviour, their buying triggers, and the content they actually consume. Everything we create is built around that specific person and what they need to hear before they trust and buy from you.', pill: 'Every piece built around buyer intent' },
  { n: '02', label: 'FULL-FUNNEL CONTENT ARCHITECTURE', title: "Content for every\nstage of the journey.", body: 'Awareness content attracts. Consideration content educates. Decision content converts. We map your entire content ecosystem to the buyer journey — so every piece serves a specific purpose and moves your audience closer to becoming a customer.' },
  { n: '03', label: 'SEO-INTEGRATED CONTENT CREATION', title: "Content that ranks\nand keeps ranking.", body: 'Every piece of content we produce is built to rank on Google. We research the exact keywords your buyers use, structure content around search intent, and write with the depth and authority that earns and holds Page 1 positions long term.' },
  { n: '04', label: 'MULTI-CHANNEL DISTRIBUTION', title: "Great content reaches\nthe people it was built for.", body: 'We don\'t just publish and hope. Every piece of content is distributed across the channels your audience actually uses — email, social, LinkedIn, and organic search. Content with no distribution is content no one reads.' },
  { n: '05', label: 'REVENUE-CONNECTED MEASUREMENT', title: "We measure content\nby what it generates.", body: 'Traffic. Time on page. Scroll depth. Leads attributed to content. Pipeline influenced by specific articles. We track the metrics that connect content performance to business outcomes — not just pageviews and bounce rates that tell you nothing meaningful.' },
];

const comparisonRows = [
  ['Content Strategy', '✗ Random topic selection', '✓ Intent-mapped planning'],
  ['Research Depth', '✗ Surface-level topics', '✓ Deep audience research'],
  ['SEO Integration', '✗ Keywords as afterthought', '✓ SEO-first architecture'],
  ['Content Quality', '✗ Volume over substance', '✓ Authority-building depth'],
  ['Distribution', '✗ Publish and forget', '✓ Multi-channel distribution'],
  ['Funnel Alignment', '✗ Blog only, no funnel', '✓ Full-funnel content map'],
  ['Measurement', '✗ Pageviews and traffic', '✓ Leads and revenue attributed'],
  ['Long-term Value', '✗ Content with no compounding', '✓ Permanent traffic assets'],
];

const chartPath = "M0,75 C20,68 40,60 60,50 C80,40 100,30 120,22 C140,14 160,8 180,4 L200,2";
const chartLength = 340;
const miniBarHeights = [30, 45, 58, 74, 100];
const contentMix = [
  { label: 'SEO Articles', pct: 38, color: '#0057FF' },
  { label: 'Email Campaigns', pct: 26, color: '#0057FF' },
  { label: 'Case Studies', pct: 22, color: 'rgba(0,87,255,0.5)' },
  { label: 'Guides & Reports', pct: 14, color: 'rgba(0,87,255,0.3)' },
];

export default function ContentMarketing() {
  const [scrolled, setScrolled] = useState(false);
  const [heroActive, setHeroActive] = useState(false);
  const [chartDrawn, setChartDrawn] = useState(false);
  const [barsGrown, setBarsGrown] = useState(false);
  const [mixBarsGrown, setMixBarsGrown] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroActive(true), 300);
    const t2 = setTimeout(() => setChartDrawn(true), 700);
    const t3 = setTimeout(() => setBarsGrown(true), 600);
    const t4 = setTimeout(() => setMixBarsGrown(true), 900);
    const t5 = setTimeout(() => setPulsing(true), 1000);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); window.removeEventListener('scroll', onScroll); };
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
        <div style={{ position: 'absolute', top: '50%', left: '5%', transform: 'translateY(-50%)', width: 600, height: 600, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.08, borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 80, right: 80, width: 400, height: 400, background: 'radial-gradient(circle, rgba(147,51,234,0.15), transparent)', opacity: 0.06, borderRadius: '50%', filter: 'blur(70px)', pointerEvents: 'none' }} />

        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 60, alignItems: 'center', width: '100%' }}>
          {/* LEFT */}
          <div>
            <div style={{ display: 'inline-block', background: '#1a1a1a', border: '1px solid rgba(0,87,255,0.4)', borderRadius: 100, padding: '6px 16px', ...dm, fontSize: 12, color: '#0057FF', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: heroActive ? 1 : 0, transition: 'opacity 0.6s ease' }}>
              Content Marketing
            </div>

            <h1 className="hero-h" style={{ ...geist, fontWeight: 700, fontSize: 88, lineHeight: 0.92, letterSpacing: '-0.03em', color: '#fff', margin: '24px 0 0' }}>
              {['Content that earns', 'attention. Builds', 'trust. Drives revenue.'].map((line, i) => (
                <span key={i} style={{ display: 'block', opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease', transitionDelay: `${0.1 + i * 0.12}s` }}>{line}</span>
              ))}
            </h1>

            <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: 520, marginTop: 24, opacity: heroActive ? 1 : 0, transform: heroActive ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s ease', transitionDelay: '0.45s' }}>
              We build content systems that position your brand as the authority in your industry — attracting the right audience, earning their trust, and converting that trust into measurable business growth.
            </p>

            <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap', opacity: heroActive ? 1 : 0, transition: 'opacity 0.7s ease', transitionDelay: '0.6s' }}>
              <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '14px 36px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 32px rgba(0,87,255,0.25)', transition: 'filter 0.2s,box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.15)'; e.currentTarget.style.boxShadow = '0 0 48px rgba(0,87,255,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(0,87,255,0.25)'; }}
              >Build My Content Strategy</Link>
              <Link to="/#work" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '14px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
              >See Our Work</Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, opacity: heroActive ? 1 : 0, transition: 'opacity 0.7s ease', transitionDelay: '0.75s' }}>
              <span style={{ color: '#0057FF', fontSize: 16 }}>★★★★★</span>
              <span style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Content systems built for 20+ brands across multiple industries</span>
            </div>
          </div>

          {/* RIGHT — Dashboard Visual */}
          <div className="hero-visual" style={{ position: 'relative', width: '100%', maxWidth: 480, height: 540, margin: '0 auto' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 280, height: 280, background: 'radial-gradient(circle, #0057FF, transparent)', opacity: 0.08, borderRadius: '50%', filter: 'blur(50px)' }} />

            {/* CARD 1 — Content performance */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '80%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.25)', borderRadius: 20, padding: 28, animation: 'floatA 7s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.4s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Content Performance</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 48, color: '#fff', marginTop: 8, lineHeight: 1 }}>3.8M</div>
              <div style={{ ...dm, fontSize: 13, color: '#00FF88', marginTop: 4 }}>Total content impressions this quarter</div>
              {/* SVG Line Chart */}
              <svg viewBox="0 0 200 80" style={{ width: '100%', height: 80, margin: '12px 0' }} overflow="visible">
                <defs>
                  <linearGradient id="cmFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0057FF" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#0057FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={chartPath + " L200,80 L0,80Z"} fill="url(#cmFill)" />
                <path d={chartPath} stroke="#0057FF" strokeWidth="2" fill="none"
                  strokeDasharray={chartLength}
                  strokeDashoffset={chartDrawn ? 0 : chartLength}
                  style={{ transition: 'stroke-dashoffset 1.2s ease-out' }}
                />
                {[{ cx: 0, cy: 75 }, { cx: 33, cy: 55 }, { cx: 66, cy: 40 }, { cx: 100, cy: 26 }, { cx: 133, cy: 14 }, { cx: 166, cy: 6 }, { cx: 200, cy: 2 }].map((pt, i) => (
                  <circle key={i} cx={pt.cx} cy={pt.cy} r="3" fill="#0057FF" opacity={chartDrawn ? 1 : 0} style={{ transition: `opacity 0.3s ease ${0.8 + i * 0.1}s` }} />
                ))}
              </svg>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Blog Articles', 'Case Studies', 'Email', 'Guides'].map(p => (
                  <span key={p} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '4px 12px', ...dm, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{p}</span>
                ))}
              </div>
            </div>

            {/* CARD 2 — Inbound leads */}
            <div style={{ position: 'absolute', bottom: 60, right: 0, width: '54%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,87,255,0.2)', borderRadius: 16, padding: 20, animation: 'floatB 9s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.6s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Inbound Leads</div>
              <div style={{ ...geist, fontWeight: 700, fontSize: 32, color: '#fff', marginTop: 4 }}>486</div>
              <div style={{ ...dm, fontSize: 12, color: '#00FF88', marginBottom: 12 }}>Generated from content alone</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', height: 48, gap: 6 }}>
                {miniBarHeights.map((h, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ width: '100%', height: barsGrown ? `${h}%` : '0%', background: 'linear-gradient(180deg, #0057FF, rgba(0,87,255,0.3))', borderRadius: '3px 3px 0 0', transition: `height 0.5s ease ${i * 0.08}s` }} />
                    <span style={{ ...dm, fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>{['Q1','Q2','Q3','Q4','Now'][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD 3 — Authority pill */}
            <div style={{ position: 'absolute', top: 190, right: -12, background: '#111', border: '1px solid rgba(0,255,136,0.25)', borderRadius: 100, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 8, animation: 'floatC 6s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '0.8s', zIndex: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0057FF', animation: pulsing ? 'pulse 2s ease-in-out infinite' : 'none' }} />
              <span style={{ ...dm, fontSize: 12, color: 'rgba(255,255,255,0.75)', whiteSpace: 'nowrap' }}>Avg. 8.2 min time on content</span>
            </div>

            {/* CARD 4 — Content mix */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '46%', background: '#111118', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16, animation: 'floatD 11s ease-in-out infinite', opacity: heroActive ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '1s' }}>
              <div style={{ ...dm, fontSize: 10, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Content Mix</div>
              {contentMix.map((item, i) => (
                <div key={item.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>{item.label}</span>
                    <span style={{ ...dm, fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{item.pct}%</span>
                  </div>
                  <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: mixBarsGrown ? `${item.pct}%` : '0%', background: item.color, borderRadius: 2, transition: `width 0.8s ease ${i * 0.1}s` }} />
                  </div>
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
            Content marketing done<br />right builds the asset<br />no ad can replace.
          </h2>
          <div className="overview-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              Content marketing is the practice of creating valuable, relevant material that attracts your ideal customer — and keeps them coming back.
              <br /><br />
              Not promotional copy. Not generic blog posts. Genuinely useful content that positions your brand as the most trusted voice in your space.
              <br /><br />
              The brands customers choose are almost always the brands they've learned from first.
            </p>
            <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, margin: 0 }}>
              At Xenariq, content marketing is not a volume game.
              <br /><br />
              We don't produce content for the sake of producing content. Every article, guide, case study, and email we create is built around a specific business objective — organic traffic, lead generation, nurture, or conversion.
              <br /><br />
              Purpose-driven content. Measured by results. Built to compound over time.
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
            Customers buy from<br />brands they trust.<br />Content builds that trust.
          </h2>
          <p style={{ ...dm, fontSize: 22, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginBottom: 56 }}>
            Before they buy, they research. The brand that teaches them is the brand they choose.
          </p>
          <div className="reason-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {[
              { stat: '3X', title: 'More Leads Than Outbound', body: 'Content marketing generates 3X more leads than traditional outbound methods — at 62% lower cost. The customers it attracts are already educated, already interested, and far easier to close.' },
              { stat: '47', title: 'Pieces Before Purchase', body: 'B2B buyers consume an average of 47 pieces of content before making a purchase decision. The brand that produces the most useful content wins the most business — consistently.' },
              { stat: '6X', title: 'Higher Conversion Rates', body: 'Companies with consistent content marketing convert leads at 6X the rate of those without it. Content warms your audience before sales ever makes contact — making every other channel perform better.' },
              { stat: '∞', title: 'Content Compounds Forever', body: 'A well-written article keeps generating traffic and leads years after it\'s published. Unlike ads that stop the moment you stop paying, content is a permanent asset that grows in value over time.' },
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
            Most agencies produce<br />content. Not results.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            Publishing content and building a content system that generates revenue are two very different things.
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
            A content system built<br />to attract, educate,<br />and convert.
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
            See exactly what separates publishing content from building a content system.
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
        <div style={{ position: 'absolute', top: '40%', left: '5%', width: 400, height: 300, background: 'radial-gradient(ellipse, rgba(147,51,234,0.08), transparent)', borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />
        <div style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <SectionLabel text="Get Started" />
          <h2 style={{ ...geist, fontWeight: 700, fontSize: 'clamp(40px,6vw,80px)', lineHeight: 0.92, color: '#fff', margin: '0 0 24px' }}>
            Stop producing content.<br />Start building a content<br />system that converts.
          </h2>
          <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.75 }}>
            Let's build a content strategy around your specific audience, your business goals, and the results that actually matter. Book a free 30-minute strategy call.
          </p>
          <div className="cta-btns" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <Link to="/#contact" data-hover style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '16px 40px', ...geist, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 40px rgba(0,87,255,0.3)', transition: 'filter 0.2s,box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.15)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(0,87,255,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(0,87,255,0.3)'; }}
            >Build My Content Strategy</Link>
            <Link to="/#contact" data-hover style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, textDecoration: 'none', transition: 'border-color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            >Send a Message</Link>
            <a href="https://wa.me/1234567890" data-hover target="_blank" rel="noreferrer" style={{ background: '#25D366', color: '#fff', borderRadius: 100, padding: '16px 32px', ...dm, fontSize: 16, textDecoration: 'none' }}>Chat on WhatsApp</a>
          </div>
          <p style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>No pitch. No pressure. Just a clear plan for content that actually grows your business.</p>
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