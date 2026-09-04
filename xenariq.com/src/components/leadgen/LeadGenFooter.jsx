import { syne, dm } from './constants';

export default function LeadGenFooter() {
  return (
    <footer style={{ borderTop: '1px solid rgba(0,87,255,0.15)', padding: '32px 40px', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
        <span style={{ ...syne, fontWeight: 700, fontSize: 20, color: '#fff' }}>XENARIQ</span>
        <a href="mailto:hello@xenariq.com" style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>hello@xenariq.com</a>
      </div>
      <div style={{ ...dm, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>© 2025 Xenariq. All rights reserved.</div>
    </footer>
  );
}