import { WHATSAPP_URL, EMAIL_URL, syne } from './constants';

export default function LeadGenStickyBar() {
  return (
    <div className="sticky-bar" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(8,8,8,0.95)', borderTop: '1px solid rgba(0,87,255,0.2)', backdropFilter: 'blur(20px)', padding: '12px 20px', display: 'none', zIndex: 100, gap: 10 }}>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ flex: 1, background: '#0057FF', color: '#fff', borderRadius: 100, padding: '12px', ...syne, fontWeight: 700, fontSize: 14, textAlign: 'center', textDecoration: 'none' }}>📲 WhatsApp</a>
      <a href={EMAIL_URL} style={{ flex: 1, background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.4)', borderRadius: 100, padding: '12px', ...syne, fontWeight: 700, fontSize: 14, textAlign: 'center', textDecoration: 'none' }}>✉️ Email</a>
    </div>
  );
}