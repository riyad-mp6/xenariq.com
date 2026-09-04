import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActive(href);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-12"
        style={{
          backgroundColor: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
          <a href="#hero" onClick={() => scrollTo('#hero')} className="font-display font-bold text-xl md:text-2xl text-white tracking-tight">
            XENARIQ
          </a>
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="relative text-sm text-white/70 hover:text-white transition-colors duration-300 font-body"
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" style={{ backgroundColor: '#0057FF' }} />
                )}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full hover:w-full" style={{ transition: 'width 0.3s' }} />
              </button>
            ))}
            <button
              onClick={() => scrollTo('#contact')}
              className="px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: '#0057FF', animation: 'pulse-glow 3s ease-in-out infinite' }}
            >
              Book a Call
            </button>
          </div>
          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
            style={{ backgroundColor: '#080808' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className="absolute top-6 right-6 text-white" onClick={() => setMenuOpen(false)}>
              <X size={28} />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map((l, i) => (
                <motion.button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-5xl md:text-6xl font-display font-bold text-white hover:text-blue-500 transition-colors"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  {l.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}