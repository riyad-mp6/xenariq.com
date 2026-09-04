import useReveal from './useReveal';
import { syne, fira, dm } from './constants';

const steps = [
  { n: '01', icon: '🎯', title: 'Start With the Result', body: 'Before creating an ad or campaign, ask: what result does my customer actually want? Focus on the outcome — not your services.', outcome: 'A message that connects instantly' },
  { n: '02', icon: '✦', title: 'Make the Offer Specific', body: 'A strong offer answers four questions: What problem are you solving? What exactly are they getting? What benefit will they receive? Why act now?', outcome: 'An offer people say yes to' },
  { n: '03', icon: '→', title: 'Give a Low-Risk First Step', body: "Don't ask cold visitors to buy. Give them a free inspection, consultation, estimate, or planning session — turn strangers into leads.", outcome: 'More hands raised, less friction' },
  { n: '04', icon: '⚡', title: "Don't Waste the Lead", body: 'Someone submits their info — and then nothing. Instead, give them an immediate next step. Interest is highest right after they take action.', outcome: 'Higher conversion from lead to call' },
  { n: '05', icon: '◈', title: 'Build a Simple Funnel', body: "Ad → Landing Page → Lead Form → Thank-You Page → Book a Call. That's it. Move the right person from Problem → Lead → Customer.", outcome: 'A system that runs consistently' },
  { n: '06', icon: '↑', title: 'Scale What Works', body: "Don't pour more money into a campaign before you know the offer converts. Test your offer → message → page → conversion first. Then scale.", outcome: 'Results before you spend big' },
];

export default function LeadGenSteps() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ padding: '120px 40px', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)', transition: 'all 0.9s ease' }}>
        <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>THE FRAMEWORK</div>
        <h2 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1, letterSpacing: '-0.02em', margin: '0 0 60px' }}>A simple system<br />that actually works.</h2>
        <div className="steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {steps.map((s, i) => (
            <div key={s.n} className="step-card" data-hover style={{ background: '#111', border: '1px solid rgba(0,87,255,0.2)', borderRadius: 16, padding: 28, position: 'relative', overflow: 'hidden', opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-40px)', transition: `all 0.7s ease ${i * 0.12}s` }}>
              <div style={{ position: 'absolute', top: 16, right: 20, ...syne, fontWeight: 800, fontSize: 64, color: 'rgba(255,255,255,0.04)', lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontSize: 28, color: '#0057FF', marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{ ...syne, fontWeight: 700, fontSize: 20, color: '#fff', margin: '0 0 10px' }}>{s.title}</h3>
              <p style={{ ...dm, fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 16px' }}>{s.body}</p>
              <div style={{ ...dm, fontSize: 13, color: '#0057FF' }}>Outcome: {s.outcome}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}