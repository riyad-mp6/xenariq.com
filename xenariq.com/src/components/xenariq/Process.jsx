import useScrollAnimation from '../../hooks/useScrollAnimation';
import ProcessStep from './ProcessStep';

const steps = [
  { num: '01', title: 'Discovery', desc: 'We audit your current marketing, analyze competitors, and map your ideal customer journey. No guesswork — just data.' },
  { num: '02', title: 'Strategy', desc: 'A custom growth plan built around your goals, budget, and timeline. Every channel, every tactic, fully mapped out.' },
  { num: '03', title: 'Execution', desc: 'We launch, manage, and optimize campaigns across all channels. Weekly reporting keeps you in the loop, always.' },
  { num: '04', title: 'Scale', desc: 'Once we find what works, we double down. Scale budgets, expand channels, and compound your results month over month.' },
];

export default function Process() {
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-xs font-body uppercase tracking-[0.3em] mb-4" style={{ color: '#0057FF' }}>
            The Process
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            From strategy<br />
            <span className="italic text-white/60">to results.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px border-t border-dashed" style={{ borderColor: 'rgba(0,87,255,0.3)' }} />
          {steps.map((step, i) => (
            <ProcessStep key={i} step={step} index={i} />
          ))}
        </div>
      </div>

      <div className="absolute top-16 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        07
      </div>
    </section>
  );
}