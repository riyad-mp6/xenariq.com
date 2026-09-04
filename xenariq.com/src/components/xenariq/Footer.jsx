const links = ['Home', 'About', 'Services', 'Work', 'Contact'];
const socials = ['Instagram', 'LinkedIn', 'X'];

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="px-6 md:px-12 pb-8" style={{ borderTop: '1px solid rgba(0,87,255,0.15)' }}>
      <div className="max-w-7xl mx-auto py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <a href="#hero" className="font-display font-bold text-xl text-white tracking-tight">
            XENARIQ
          </a>
          <div className="flex flex-wrap justify-center gap-6">
            {links.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l === 'Home' ? 'hero' : l.toLowerCase())}
                className="text-sm text-white/40 hover:text-white transition-colors font-body"
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            {socials.map((s) => (
              <button key={s} className="text-sm text-white/30 hover:text-white/60 transition-colors font-body">
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <span className="text-xs text-white/20 font-body">© 2025 Xenariq. All rights reserved.</span>
          <div className="flex gap-4">
            <button className="text-xs text-white/20 hover:text-white/40 transition-colors font-body">Privacy Policy</button>
            <button className="text-xs text-white/20 hover:text-white/40 transition-colors font-body">Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
}