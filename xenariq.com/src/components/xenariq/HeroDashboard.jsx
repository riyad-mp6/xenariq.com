import { LineChart, Line, ResponsiveContainer } from 'recharts';

const data = [
  { v: 20 }, { v: 35 }, { v: 28 }, { v: 45 }, { v: 52 }, { v: 48 }, { v: 65 }, { v: 72 }, { v: 85 }, { v: 92 },
];

export default function HeroDashboard() {
  return (
    <div className="relative">
      {/* Main dashboard card */}
      <div
        className="relative rounded-2xl p-6 w-72 md:w-80"
        style={{
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0,87,255,0.2)',
          boxShadow: '0 0 40px rgba(0,87,255,0.1)',
          animation: 'float 8s ease-in-out infinite',
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-white/40 font-body uppercase tracking-wider">Campaign Performance</span>
          <span className="text-xs px-2 py-0.5 rounded-full text-green-400 bg-green-400/10">Live</span>
        </div>
        <div className="mb-4">
          <div className="text-3xl font-display font-bold text-white">4.2x</div>
          <div className="text-xs text-white/40 mt-1">Return on Ad Spend</div>
        </div>
        <div className="h-20 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line type="monotone" dataKey="v" stroke="#0057FF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4">
          <div>
            <div className="text-lg font-bold text-white">$24.5K</div>
            <div className="text-xs text-white/30">Revenue</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white">1.2M</div>
            <div className="text-xs text-white/30">Impressions</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white">8.4%</div>
            <div className="text-xs text-white/30">CTR</div>
          </div>
        </div>
      </div>

      {/* Growth badge */}
      <div
        className="absolute -bottom-6 -left-8 md:-left-12 rounded-xl px-4 py-3"
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0,87,255,0.15)',
          animation: 'float-slow 10s ease-in-out infinite',
        }}
      >
        <div className="text-green-400 text-lg font-bold font-display">↑ 312%</div>
        <div className="text-white/40 text-xs">Growth</div>
      </div>
    </div>
  );
}