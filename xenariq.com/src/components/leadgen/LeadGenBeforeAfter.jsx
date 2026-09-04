import useReveal from './useReveal';
import { syne, fira, dm } from './constants';

const before = [
  'We provide high-quality roofing services.',
  "We're an experienced HVAC company.",
  'We are a professional remodeling company.',
  "I'm a real estate agent with 10 years of experience.",
];
const after = [
  'Get your roof inspected before the next major storm.',
  'Get your AC repaired before your home gets uncomfortable.',
  "Transform your outdated kitchen into a space you'll love.",
  'Find the right home without wasting months searching.',
];

export default function LeadGenBeforeAfter() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ padding: '120px 40px', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)', transition: 'all 0.9s ease' }}>
        <div style={{ ...dm, fontSize: 13, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>THE DIFFERENCE</div>
        <h2 style={{ ...fira, fontWeight: 600, fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1, letterSpacing: '-0.02em', margin: '0 0 60px' }}>Wrong message vs.<br />Right message.</h2>
        <div className="ba-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: 'rgba(255,50,50,0.04)', border: '1px solid rgba(255,50,50,0.2)', borderRadius: 16, padding: 32 }}>
            <div style={{ ...dm, fontSize: 11, color: '#FF4444', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 24 }}>✗ BEFORE — What most businesses say</div>
            {before.map((t, i) => (
              <div key={i} style={{ ...dm, fontSize: 16, color: 'rgba(255,255,255,0.5)', padding: '14px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>❌ "{t}"</div>
            ))}
          </div>
          <div style={{ background: 'rgba(0,87,255,0.04)', border: '1px solid rgba(0,87,255,0.3)', borderRadius: 16, padding: 32 }}>
            <div style={{ ...dm, fontSize: 11, color: '#0057FF', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 24 }}>✓ AFTER — What converts</div>
            {after.map((t, i) => (
              <div key={i} style={{ ...dm, fontSize: 16, color: '#fff', padding: '14px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>✅ "{t}"</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}