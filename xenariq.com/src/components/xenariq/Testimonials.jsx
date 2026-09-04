import useScrollAnimation from '../../hooks/useScrollAnimation';
import TestimonialCard from './TestimonialCard';

const testimonials = [
  {
    text: "XENARIQ completely transformed our digital presence. Our engagement tripled in the first month, and the leads we're getting are actually qualified. Best marketing investment we've made.",
    name: 'Ethan Parker',
    role: 'CEO, GRANGE',
    image: 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/5266a8cd4_Untitleddesign41.png',
  },
  {
    text: "Working with XENARIQ feels like having a CMO on call. The strategy was clear from day one, execution was flawless, and the results speak for themselves. Our ROAS has never been this high.",
    name: 'Ryan Mitchell',
    role: 'Founder, UrbanEats',
    image: 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/a51887a37_Untitleddesign31.png',
  },
  {
    text: "We tried 3 agencies before XENARIQ. None of them understood B2B like this. Our LinkedIn presence went from invisible to industry-leading in 90 days. Demo bookings are through the roof.",
    name: 'Claire Bennett',
    role: 'CMO, CoreTech',
    image: 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/f77a70eeb_Untitleddesign21.png',
  },
];

export default function Testimonials() {
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-xs font-body uppercase tracking-[0.3em] mb-4" style={{ color: '#0057FF' }}>
            Client Love
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Don't take<br />
            <span className="italic text-white/60">our word for it.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>
      </div>

      <div className="absolute top-16 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        08
      </div>
    </section>
  );
}