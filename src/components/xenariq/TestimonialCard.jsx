import { Star } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

export default function TestimonialCard({ testimonial, index }) {
  const [ref, visible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`rounded-2xl p-8 transition-all duration-700 hover:border-blue-500/30 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{
        transitionDelay: `${index * 150}ms`,
        background: 'rgba(255,255,255,0.02)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
      
      <div className="text-4xl font-display mb-4" style={{ color: '#0057FF' }}>"</div>
      <p className="text-white/60 text-sm leading-relaxed font-body mb-8">{testimonial.text}</p>
      <div className="flex items-center gap-3">
        <div
          className="w-28 h-28 rounded-full overflow-hidden flex-shrink-0">
          
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full object-cover" />
          
        </div>
        <div>
          <div className="text-sm font-medium text-white font-body">{testimonial.name}</div>
          <div className="text-xs text-white/40 font-body">{testimonial.role}</div>
        </div>
        <div className="ml-auto flex">
          {[...Array(5)].map((_, j) =>
          <Star key={j} size={12} className="fill-yellow-400 text-yellow-400" />
          )}
        </div>
      </div>
    </div>);

}