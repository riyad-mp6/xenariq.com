import useScrollAnimation from '../../hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    name: 'Grange',
    industry: 'Beauty & Skincare',
    services: ['Social Media', 'Content Strategy'],
    desc: 'Transformed a startup beauty brand into a social-first powerhouse with viral content and community engagement.',
    metrics: ['+312% Engagement', '2.4x ROAS', '15K New Followers'],
    accent: '#0057FF',
  },
  {
    name: 'UrbanEats',
    industry: 'Food Delivery',
    services: ['Paid Ads', 'SEO'],
    desc: 'Scaled a regional food delivery app to 3 new cities with precision-targeted ads and local SEO dominance.',
    metrics: ['4.1x ROAS', '-42% CPL', '28K App Downloads'],
    accent: '#FF6B35',
  },
  {
    name: 'CoreTech',
    industry: 'B2B Software',
    services: ['LinkedIn', 'Email Marketing'],
    desc: 'Built a B2B pipeline machine through thought-leadership content and automated email nurture sequences.',
    metrics: ['+180% Demo Bookings', '3.2x Email ROI', '12K LinkedIn Reach'],
    accent: '#7B2FBE',
  },
  {
    name: 'NovaBuild',
    industry: 'Real Estate',
    services: ['Meta Ads', 'Brand Strategy'],
    desc: 'Positioned a luxury real estate developer as the premium choice through cinematic social presence and targeted Meta campaigns.',
    metrics: ['+250% Lead Volume', '5.8x ROAS', '2M Impressions'],
    accent: '#00C9A7',
  },
];

function ProjectCard({ project, image, index }) {
  const [ref, visible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      data-cursor-view
      className={`relative rounded-3xl overflow-hidden transition-all duration-1000 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'}`}
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        minHeight: '500px',
      }}
    >
      <div className="grid lg:grid-cols-2 gap-8 p-8 md:p-12 h-full">
        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs px-3 py-1 rounded-full font-body" style={{ backgroundColor: `${project.accent}20`, color: project.accent }}>
              {project.industry}
            </span>
            {project.services.map((s, i) => (
              <span key={i} className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/50 font-body">{s}</span>
            ))}
          </div>

          <h3 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">{project.name}</h3>
          <p className="text-white/40 text-lg leading-relaxed font-body mb-8">{project.desc}</p>

          <div className="flex flex-wrap gap-4 mb-8">
            {project.metrics.map((m, i) => (
              <span key={i} className="text-sm font-body text-white/60">
                <span className="text-white font-medium">{m.split(' ')[0]}</span>{' '}
                {m.split(' ').slice(1).join(' ')}
                {i < project.metrics.length - 1 && <span className="ml-4 text-white/20">·</span>}
              </span>
            ))}
          </div>

          {project.name === 'Grange' ? (
            <Link to="/case-study/grange" className="flex items-center gap-2 text-sm font-body group" style={{ color: '#0057FF' }}>
              View Case Study
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          ) : project.name === 'UrbanEats' ? (
            <Link to="/case-study/urbaneats" className="flex items-center gap-2 text-sm font-body group" style={{ color: '#0057FF' }}>
              View Case Study
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          ) : project.name === 'CoreTech' ? (
            <Link to="/case-study/coretech" className="flex items-center gap-2 text-sm font-body group" style={{ color: '#0057FF' }}>
              View Case Study
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          ) : project.name === 'NovaBuild' ? (
            <Link to="/case-study/novabuild" className="flex items-center gap-2 text-sm font-body group" style={{ color: '#0057FF' }}>
              View Case Study
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <button className="flex items-center gap-2 text-sm font-body group" style={{ color: '#0057FF' }}>
              View Case Study
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-20 blur-3xl rounded-full"
            style={{ background: `radial-gradient(circle, ${project.accent}, transparent)` }}
          />
          <img
            src={image}
            alt={project.name}
            className="relative rounded-xl w-full max-w-md object-cover shadow-2xl"
            style={{ border: `1px solid ${project.accent}30` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Projects({ images }) {
  const [ref, visible] = useScrollAnimation();

  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-xs font-body uppercase tracking-[0.3em] mb-4" style={{ color: '#0057FF' }}>
            Our Work
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Results that<br />
            <span className="italic text-white/60">speak louder.</span>
          </h2>
        </div>

        <div className="space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} image={images[i]} index={i} />
          ))}
        </div>
      </div>

      <div className="absolute top-16 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        06
      </div>
    </section>
  );
}