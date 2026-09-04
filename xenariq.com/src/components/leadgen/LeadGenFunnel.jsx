import useReveal from './useReveal';
import { syne, fira, dm } from './constants';

const stages = [
  { name: 'AD', desc: 'Reach the right person with the right message' },
  { name: 'LANDING PAGE', desc: 'Explain the problem, offer value' },
  { name: 'LEAD FORM', desc: 'Name, email, phone' },
  { name: 'THANK-YOU PAGE', desc: 'Deliver value + next step' },
  { name: 'BOOK A CALL', desc: 'Qualified conversation' },
];

export default function LeadGenFunnel() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ padding: '120px 40px', maxWidth: 700, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)', transition: 'all 0.9s ease' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>THE PROCESS</div>
          <h2 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1, letterSpacing: '-0.02em', margin: '0 0 60px' }}>From stranger<br />to customer.</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {stages.map((s, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: `all 0.6s ease ${i * 0.15}s` }}>
              <div style={{ background: '#111', borderLeft: '3px solid #0057FF', borderRadius: 12, padding: '18px 24px', width: '100%', maxWidth: 420 }}>
                <div style={{ ...syne, fontWeight: 700, fontSize: 18, color: '#fff', marginBottom: 4 }}>{s.name}</div>
                <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>{s.desc}</div>
              </div>
              {i < stages.length - 1 && <div style={{ width: 0, height: 32, borderLeft: '2px dashed rgba(0,87,255,0.3)' }} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}