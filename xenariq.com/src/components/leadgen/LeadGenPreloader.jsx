import { useEffect, useState } from 'react';
import { syne } from './constants';

export default function LeadGenPreloader() {
  const [opacity, setOpacity] = useState(1);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOpacity(0), 1200);
    const t2 = setTimeout(() => setHidden(true), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (hidden) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#080808', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity, transition: 'opacity 0.5s ease', pointerEvents: 'none' }}>
      <span style={{ ...syne, fontWeight: 800, fontSize: 'clamp(32px,8vw,64px)', color: '#fff', letterSpacing: '-0.02em', animation: 'preloaderFade 1.2s ease' }}>XENARIQ</span>
    </div>
  );
}