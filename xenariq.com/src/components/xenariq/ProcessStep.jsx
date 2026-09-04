import useScrollAnimation from '../../hooks/useScrollAnimation';

export default function ProcessStep({ step, index }) {
  const [ref, visible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-display font-bold text-white mb-6 relative z-10" style={{ backgroundColor: '#0057FF' }}>
        {step.num}
      </div>
      <h3 className="font-display font-bold text-xl text-white mb-3">{step.title}</h3>
      <p className="text-white/40 text-sm leading-relaxed font-body">{step.desc}</p>
    </div>
  );
}