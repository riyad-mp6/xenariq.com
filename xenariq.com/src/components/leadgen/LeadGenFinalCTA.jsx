import useReveal from './useReveal';
import MagneticButton from './MagneticButton';
import { WHATSAPP_URL, EMAIL_URL, syne, fira, dm } from './constants';

export default function LeadGenFinalCTA() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 40px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 400, height: 400, background: '#0057FF', filter: 'blur(150px)', opacity: 0.12, borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)', transition: 'all 0.9s ease', position: 'relative', maxWidth: 800 }}>
        <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>FREE STRATEGY CALL</div>
        <h2 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(52px,9vw,96px)', lineHeight: 0.9, letterSpacing: '-0.03em', margin: '0 0 28px' }}>Ready to Get<br />More Leads?</h2>
        <p style={{ ...dm, fontSize: 20, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 48px' }}>
          Let's look at your business, identify the biggest opportunity, and map out what your lead-generation system could look like.
        </p>
        <div className="cta-cards" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 640, margin: '0 auto 32px' }}>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(0,87,255,0.4)', borderRadius: 16, padding: '28px 32px', textAlign: 'left', boxShadow: '0 0 40px rgba(0,87,255,0.1)' }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>📲</div>
            <div style={{ ...syne, fontWeight: 700, fontSize: 20, color: '#fff', marginBottom: 6 }}>Book on WhatsApp</div>
            <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 20 }}>Fastest response — usually within a few hours</div>
            <MagneticButton href={WHATSAPP_URL} target="_blank" className="pulse-glow btn-liquid" style={{ background: '#0057FF', color: '#fff', borderRadius: 100, padding: '14px 28px', ...syne, fontWeight: 700, fontSize: 15 }}>Chat on WhatsApp →</MagneticButton>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '28px 32px', textAlign: 'left' }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>✉️</div>
            <div style={{ ...syne, fontWeight: 700, fontSize: 20, color: '#fff', marginBottom: 6 }}>Send an Email</div>
            <div style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 20 }}>Prefer email? We'll reply within 24 hours</div>
            <MagneticButton href={EMAIL_URL} className="btn-liquid" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.4)', borderRadius: 100, padding: '14px 28px', ...syne, fontWeight: 700, fontSize: 15 }}>Email Us →</MagneticButton>
          </div>
        </div>
        <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>★★★★★  50+ businesses helped · 500K+ leads generated · 4.9/5 satisfaction</div>
      </div>
    </section>
  );
}