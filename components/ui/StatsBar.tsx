'use client';
import { MOCK_MARKETS } from '@/data/markets';
import { TrendingUp, Users, Zap, DollarSign } from 'lucide-react';

export default function StatsBar() {
  const totalVolume = MOCK_MARKETS.reduce((s, m) => s + m.volume, 0);
  const totalTraders = MOCK_MARKETS.reduce((s, m) => s + m.traders, 0);
  const liveCount = MOCK_MARKETS.filter(m => m.isLive).length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {[
        { icon: DollarSign, label: 'Total Volume', value: `$${(totalVolume / 1000000).toFixed(1)}M`, color: '#00d26a' },
        { icon: Users, label: 'Active Traders', value: totalTraders.toLocaleString(), color: '#58a6ff' },
        { icon: TrendingUp, label: 'Markets', value: String(MOCK_MARKETS.length), color: '#fbbf24' },
        { icon: Zap, label: 'Live Now', value: String(liveCount), color: '#ff4757' },
      ].map((s, i) => (
        <div key={i} className="bg-[#161b22] border border-[#21262d] rounded-xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${s.color}15` }}>
            <s.icon size={16} style={{ color: s.color }} />
          </div>
          <div>
            <div className="text-lg font-bold text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{s.value}</div>
            <div className="text-[10px] text-gray-500">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
