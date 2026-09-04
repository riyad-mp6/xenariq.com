import { useEffect, useRef, useState } from 'react';

export default function LeadGenCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 768) return;
    const move = (e) => {
      if (dotRef.current) { dotRef.current.style.left = e.clientX + 'px'; dotRef.current.style.top = e.clientY + 'px'; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + 'px'; ringRef.current.style.top = e.clientY + 'px'; }
    };
    const over = (e) => { if (e.target.closest('a,button,[data-hover]')) setHovered(true); };
    const out = () => setHovered(false);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
    };
  }, []);

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <>
      <div ref={dotRef} style={{ position: 'fixed', width: 8, height: 8, background: '#fff', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9999 }} />
      <div ref={ringRef} style={{ position: 'fixed', width: hovered ? 40 : 28, height: hovered ? 40 : 28, border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 9998, transition: 'width .3s, height .3s', mixBlendMode: 'difference' }} />
    </>
  );
}