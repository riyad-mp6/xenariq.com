import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import HeroDashboard from './HeroDashboard';
import { Star } from 'lucide-react';

export default function Hero({ orbImage }) {
  const lines = [
    { text: 'Making Brands', italic: false },
    { text: 'Impossible', italic: true },
    { text: 'To Ignore.', italic: false },
  ];

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Background orb */}
      <div className="absolute right-0 top-1/4 w-96 h-96 md:w-[500px] md:h-[500px] opacity-30 blur-3xl pointer-events-none">
        <img src={orbImage} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Faint blue glow bottom-left */}
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #0057FF, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
        {/* Left */}
        <div className="flex-[3] relative z-10">
          <motion.div
            className="text-xs font-body uppercase tracking-[0.3em] mb-6"
            style={{ color: '#0057FF' }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Digital Marketing Agency
          </motion.div>

          <h1 className="font-bold mb-8" style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 'clamp(48px, 10vw, 140px)', lineHeight: '0.95', letterSpacing: '-0.03em', color: '#FFFFFF' }}>
            {lines.map((l, i) => (
              <motion.span
                key={i}
                className={`block ${l.italic ? 'italic' : ''}`}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.6, ease: 'easeOut' }}
              >
                {l.text}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="text-white/50 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            Performance marketing and growth strategy for brands that are serious about scaling.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            <MagneticButton
              className="px-8 py-4 rounded-full text-white font-medium font-body text-sm"
              style={{ backgroundColor: '#0057FF', animation: 'pulse-glow 3s ease-in-out infinite' }}
              onClick={() => scrollTo('#work')}
            >
              View Our Work
            </MagneticButton>
            <MagneticButton
              className="px-8 py-4 rounded-full text-white font-medium font-body text-sm border border-white/20 hover:bg-white/5"
              onClick={() => scrollTo('#contact')}
            >
              Book Free Call
            </MagneticButton>
          </motion.div>

          <motion.div
            className="flex items-center gap-3 text-sm text-white/40 font-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span>Trusted by 20+ brands · 500K+ reach generated · 4.9/5 rated</span>
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          className="flex-[2] flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <HeroDashboard />
        </motion.div>
      </div>
    </section>
  );
}