import useReveal from './useReveal';
import { syne, fira, dm } from './constants';

const bullets = [
  'Where your current lead-generation process may be losing prospects',
  'What offer could make your service easier to say yes to',
  'How to structure your lead funnel from scratch',
  'How to turn more of your existing traffic into leads',
  'What to test before increasing your ad budget',
];

export default function LeadGenOnTheCall() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ padding: '120px 40px', maxWidth: 800, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)', transition: 'all 0.9s ease' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>ON THE CALL</div>
          <h2 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1, letterSpacing: '-0.02em', margin: '0 0 16px' }}>No pitch. No pressure.<br />Just clarity.</h2>
          <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.7)' }}>On the free strategy call, we'll look at your current marketing and show you:</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {bullets.map((b, i) => (
            <div key={i} style={{ background: '#111', borderLeft: '2px solid #0057FF', borderRadius: 10, padding: '16px 20px', ...dm, fontSize: 16, color: 'rgba(255,255,255,0.8)' }}>→ {b}</div>
          ))}
        </div>
        <p style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.5)', fontStyle: 'italic', textAlign: 'center', marginTop: 24 }}>
          No complicated presentation. No obligation. Just a straightforward conversation about how this could work for your business.
        </p>
      </div>
    </section>
  );
}