import { dm } from './constants';

const items = ['ROOFING', 'HVAC', 'REMODELING', 'REAL ESTATE', 'LOCAL LEAD GEN', 'PAID ADS', 'SEO', 'LANDING PAGES', 'META ADS', 'GOOGLE ADS'];

export default function LeadGenMarquee() {
  return (
    <div style={{ overflow: 'hidden', padding: '20px 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', animation: 'marquee 30s linear infinite', whiteSpace: 'nowrap', width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ ...dm, fontSize: 14, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'inline-flex', alignItems: 'center' }}>
            {item}
            <span style={{ color: '#0057FF', margin: '0 24px' }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}