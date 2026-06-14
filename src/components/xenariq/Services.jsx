import { ArrowUpRight, Share2, Target, Search, FileText, Palette, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const services = [
  { num: '01', icon: Share2, name: 'Social Media Marketing', desc: 'Build a loyal audience that engages, shares, and buys. We create scroll-stopping content and manage communities that convert.', outcome: 'Engaged audience that buys', link: '/services/social-media-marketing' },
  { num: '02', icon: Target, name: 'Paid Advertising', desc: 'Meta Ads, Google Ads — precision-targeted campaigns that bring qualified leads at the lowest cost per acquisition.', outcome: 'Qualified leads, lower CPL', link: '/services/paid-advertising' },
  { num: '03', icon: Search, name: 'Search Engine Optimization & CRO', desc: 'Dominate page one with technical SEO, content optimization, and authority-building backlink strategies.', outcome: 'Page 1 rankings, organic traffic', link: '/services/seo-cro' },
  { num: '04', icon: FileText, name: 'Content Marketing', desc: 'Authority-building content that positions your brand as the go-to expert. Blogs, video scripts, and thought leadership.', outcome: 'Authority, reach, inbound clients', link: '/services/content-marketing' },
  { num: '05', icon: Palette, name: 'Brand Identity & Strategy', desc: 'A brand people remember — from visual identity to positioning and messaging that makes you unforgettable.', outcome: 'A brand people remember', link: '/services/brand-identity' },
  { num: '06', icon: Mail, name: 'Email Marketing & Automation', desc: 'Nurture leads and drive repeat purchases with automated email sequences that work while you sleep.', outcome: 'Repeat revenue on autopilot', link: '/services/email-marketing' },
];

function ServiceCard({ service, index }) {
  const [ref, visible] = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl p-8 transition-all duration-700 cursor-pointer hover:-translate-y-1 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{
        transitionDelay: `${index * 100}ms`,
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.05)',
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(0,87,255,0.4)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}
    >
      {service.link ? (
        <Link to={service.link} className="absolute inset-0 z-10" aria-label={`View ${service.name} service page`} />
      ) : null}
      <div className="absolute top-6 right-6 text-5xl font-display font-bold" style={{ color: 'rgba(0,87,255,0.08)' }}>
        {service.num}
      </div>
      <Icon size={28} className="mb-6" style={{ color: '#0057FF' }} />
      <h3 className="font-display font-bold text-xl md:text-2xl text-white mb-3">{service.name}</h3>
      <p className="text-white/40 text-sm leading-relaxed font-body mb-4">{service.desc}</p>
      <div className="text-sm font-body">
        <span style={{ color: '#0057FF' }}>Outcome: </span>
        <span className="text-white/60">{service.outcome}</span>
      </div>
      <ArrowUpRight
        size={20}
        className="absolute bottom-6 right-6 text-white/20 group-hover:text-white/60 transition-all duration-300 group-hover:rotate-45"
      />
    </div>
  );
}

export default function Services() {
  const [ref, visible] = useScrollAnimation();

  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-xs font-body uppercase tracking-[0.3em] mb-4" style={{ color: '#0057FF' }}>
            What We Do
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Every service built<br />
            <span className="italic text-white/60">to grow your brand.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={i} service={s} index={i} />
          ))}
        </div>
      </div>

      <div className="absolute top-16 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        04
      </div>
    </section>
  );
}