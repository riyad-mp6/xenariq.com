import useReveal from './useReveal';
import { syne, fira, dm } from './constants';

export default function LeadGenProblem() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ padding: '120px 40px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)', transition: 'all 0.9s ease' }}>
        <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>THE PROBLEM</div>
        <h2 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1, letterSpacing: '-0.02em', margin: '0 0 16px' }}>You don't have<br />a lead problem.</h2>
        <p style={{ ...syne, fontWeight: 700, fontSize: 'clamp(24px,4vw,32px)', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', margin: '0 0 32px' }}>You have an offer and marketing problem.</p>
        <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: 620, margin: '0 auto 32px' }}>
          You can have a great service, an experienced team, and years of experience — but if the right people aren't seeing your offer or don't have a strong reason to take action, you won't get consistent leads.
        </p>
        <div style={{ background: '#111', borderLeft: '3px solid #0057FF', borderRadius: 12, padding: '20px 24px', textAlign: 'left', maxWidth: 620, margin: '0 auto' }}>
          <p style={{ ...dm, fontSize: 18, color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, margin: 0 }}>
            The good news? You don't need a complicated marketing funnel. You need a simple system built around what your customers actually want.
          </p>
        </div>
      </div>
    </section>
  );
}