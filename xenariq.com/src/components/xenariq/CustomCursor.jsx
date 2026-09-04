import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const circleRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [viewText, setViewText] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const circle = circleRef.current;
    if (!dot || !circle) return;

    let mx = 0, my = 0, cx = 0, cy = 0;

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    };

    const animate = () => {
      cx += (mx - cx) * 0.15;
      cy += (my - cy) * 0.15;
      circle.style.left = cx + 'px';
      circle.style.top = cy + 'px';
      requestAnimationFrame(animate);
    };

    const over = (e) => {
      const t = e.target.closest('a, button, [data-cursor-view], [data-cursor-hover]');
      if (t?.hasAttribute('data-cursor-view')) {
        setViewText(true);
        setHovered(true);
      } else if (t) {
        setHovered(true);
        setViewText(false);
      }
    };
    const out = () => { setHovered(false); setViewText(false); };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
    };
  }, []);

  // Hide on mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  if (isMobile) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
        style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#fff' }}
      />
      <div
        ref={circleRef}
        className="fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 flex items-center justify-center transition-all duration-300"
        style={{
          width: hovered ? 60 : 0,
          height: hovered ? 60 : 0,
          opacity: hovered ? 1 : 0,
          mixBlendMode: 'difference',
          backgroundColor: hovered ? 'rgba(255,255,255,0.1)' : 'transparent',
        }}
      >
        {viewText && <span className="text-white text-xs font-heading font-bold tracking-wider">VIEW</span>}
      </div>
    </>
  );
}