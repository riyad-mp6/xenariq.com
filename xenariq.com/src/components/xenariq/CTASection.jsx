import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import MagneticButton from './MagneticButton';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import { Mail, MessageCircle, Calendar, CheckCircle } from 'lucide-react';

export default function CTASection() {
  const [ref, visible] = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', business_type: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = useMutation({
    mutationFn: (data) => base44.entities.ContactSubmission.create(data),
    onSuccess: () => setSent(true)
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    submit.mutate(form);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,87,255,0.15), transparent 50%)' }} />
      

      <div
        ref={ref}
        className={`max-w-7xl mx-auto w-full transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-5xl md:text-6xl lg:text-8xl leading-[1] mb-6">
            Ready to<br />
            <span className="italic" style={{ color: '#0057FF' }}>Dominate?</span>
          </h2>
          <p className="text-white/40 text-lg font-body max-w-xl mx-auto">
            Book a free 30-minute strategy call. No pitch. No pressure.
            Just clarity on how to grow your brand.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div
            className="rounded-2xl p-8"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            
            {sent ?
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <CheckCircle size={48} style={{ color: '#0057FF' }} className="mb-4" />
                <h3 className="font-display font-bold text-2xl text-white mb-2">Message Received</h3>
                <p className="text-white/40 font-body">We'll be in touch within 24 hours.</p>
              </div> :

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-colors"
                  required />
                
                </div>
                <div>
                  <input
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-colors"
                  required />
                
                </div>
                <div>
                  <select
                  value={form.business_type}
                  onChange={(e) => setForm({ ...form, business_type: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm font-body focus:outline-none focus:border-blue-500/50 transition-colors appearance-none">
                  
                    <option value="" className="bg-neutral-900">Business type</option>
                    <option value="E-commerce" className="bg-neutral-900">E-commerce</option>
                    <option value="SaaS" className="bg-neutral-900">SaaS</option>
                    <option value="Local Business" className="bg-neutral-900">Local Business</option>
                    <option value="Startup" className="bg-neutral-900">Startup</option>
                    <option value="Agency" className="bg-neutral-900">Agency</option>
                    <option value="Personal Brand" className="bg-neutral-900">Personal Brand</option>
                    <option value="Other" className="bg-neutral-900">Other</option>
                  </select>
                </div>
                <div>
                  <textarea
                  placeholder="Tell us about your project..."
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                  required />
                
                </div>
                <MagneticButton
                className="w-full py-4 rounded-xl text-white font-medium font-body text-sm disabled:opacity-50"
                style={{ backgroundColor: '#0057FF' }}
                onClick={handleSubmit}>
                
                  {submit.isPending ? 'Sending...' : 'Send Message →'}
                </MagneticButton>
              </form>
            }
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(0,87,255,0.1)' }}>
                <Mail size={20} style={{ color: '#0057FF' }} />
              </div>
              <div>
                <div className="text-xs text-white/40 font-body mb-0.5">Email us</div>
                <a href="mailto:hello@xenariq.com" className="text-white font-body hover:text-blue-400 transition-colors">hello@xenariq.com</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-500/10">
                <MessageCircle size={20} className="text-green-400" />
              </div>
              <div>
                <div className="text-xs text-white/40 font-body mb-0.5">Chat with us</div>
                <button className="px-5 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-body hover:bg-green-500/20 transition-colors">
                  WhatsApp →
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(0,87,255,0.1)' }}>
                <Calendar size={20} style={{ color: '#0057FF' }} />
              </div>
              <div>
                <div className="text-xs text-white/40 font-body mb-0.5">Schedule a call</div>
                <button className="px-5 py-2 rounded-full text-sm font-body transition-colors" style={{ border: '1px solid rgba(0,87,255,0.3)', color: '#0057FF' }}>
                  Book on Calendly →
                </button>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              {['Instagram', 'LinkedIn', 'X'].map((s) =>
              <button
                key={s}
                className="px-4 py-2 rounded-full text-xs text-white/40 border border-white/10 hover:border-white/30 hover:text-white/70 transition-all font-body hidden">
                
                  {s}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-16 right-8 text-[120px] font-display font-bold text-white/[0.02] leading-none pointer-events-none select-none">
        09
      </div>
    </section>);

}