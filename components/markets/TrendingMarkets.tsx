'use client';
import Link from 'next/link';
import { MOCK_MARKETS } from '@/data/markets';
import { TrendingUp, Flame } from 'lucide-react';

export default function TrendingMarkets() {
  const trending = [...MOCK_MARKETS]
    .filter(m => !m.isQuickBet)
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 8);

  return (
    <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Flame size={16} className="text-[#ff4757]" />
        <h3 className="text-sm font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>
          Trending Markets
        </h3>
      </div>
      <div className="space-y-2">
        {trending.map((m, i) => (
          <Link key={m.id} href={`/markets/${m.id}`} className="flex items-start gap-3 p-2 rounded-lg hover:bg-[#21262d] transition-colors group">
            <span className="text-xs font-bold text-gray-600 mt-0.5 w-4">{i + 1}</span>
            <img src={m.imageUrl} alt="" className="w-8 h-8 rounded object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-300 leading-snug line-clamp-2 group-hover:text-white transition-colors">{m.question}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-[#00d26a] font-bold font-mono">{m.yesPrice}¢</span>
                <TrendingUp size={10} className="text-gray-600" />
                <span className="text-[10px] text-gray-600">${(m.volume / 1000).toFixed(0)}K</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
