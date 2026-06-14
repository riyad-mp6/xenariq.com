const items = [
  'SOCIAL MEDIA MARKETING',
  'SEO',
  'PAID ADVERTISING',
  'CONTENT STRATEGY',
  'BRAND IDENTITY',
  'EMAIL MARKETING',
  'GOOGLE ADS',
  'META ADS',
];

export default function Marquee() {
  const row = items.map((item, i) => (
    <span key={i} className="flex items-center gap-6 shrink-0">
      <span className="text-white/20 text-sm md:text-base font-body tracking-[0.2em] whitespace-nowrap">{item}</span>
      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#0057FF' }} />
    </span>
  ));

  return (
    <div className="py-8 border-y border-white/5 overflow-hidden">
      <div className="flex gap-6" style={{ animation: 'marquee 30s linear infinite', width: 'max-content' }}>
        {row}{row}
      </div>
    </div>
  );
}