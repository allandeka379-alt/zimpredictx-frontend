'use client';
import Link from 'next/link';
import { Market } from '@/types';
import { useStore } from '@/store/useStore';
import { Zap, Clock, Lock, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';

function QuickBetCard({ market }: { market: Market }) {
  const { isAuthenticated, setShowLoginModal } = useStore();
  const [timeLeft, setTimeLeft] = useState({ mins: 0, secs: 0 });
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const totalDuration = (market.quickBetDuration || 5) * 60 * 1000;
    const update = () => {
      const now = Date.now();
      const end = new Date(market.endDate).getTime();
      const diff = Math.max(0, end - now);
      setTimeLeft({ mins: Math.floor(diff / 60000), secs: Math.floor((diff % 60000) / 1000) });
      setProgress((diff / totalDuration) * 100);
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, [market.endDate, market.quickBetDuration]);

  const handleTrade = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) setShowLoginModal(true);
  };

  const isSoccer = market.tags.includes('soccer');
  const borderColor = isSoccer ? '#00d26a' : timeLeft.mins < 1 ? '#ff4757' : '#fbbf24';

  return (
    <Link href={`/markets/${market.id}`} className="block min-w-[280px] shrink-0 group">
      <div className="bg-[#161b22] border rounded-xl p-4 flex flex-col gap-3 h-full hover:border-opacity-80 transition-all hover:shadow-lg" style={{ borderColor: `${borderColor}40` }}>
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isSoccer ? (
              <span className="text-lg">⚽</span>
            ) : (
              <Zap size={14} className="text-[#fbbf24]" />
            )}
            <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: borderColor }}>
              {isSoccer ? 'LIVE MATCH' : 'QUICK BET'}
            </span>
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: borderColor }} />
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0d1117] border border-[#21262d]">
            <Clock size={10} className="text-gray-400" />
            <span className="text-xs font-mono font-bold" style={{ color: timeLeft.mins < 1 ? '#ff4757' : '#fbbf24' }}>
              {timeLeft.mins}:{timeLeft.secs.toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Image + question */}
        <div className="flex gap-3">
          <img src={market.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-white leading-snug group-hover:text-[#00d26a] transition-colors" style={{ fontFamily: 'Sora, sans-serif' }}>
              {market.question}
            </h4>
            <div className="flex items-center gap-2 mt-1">
              <TrendingUp size={10} className="text-gray-500" />
              <span className="text-[10px] text-gray-500">${(market.volume / 1000).toFixed(0)}K vol · {market.traders} traders</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-[#21262d] rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%`, backgroundColor: borderColor }} />
        </div>

        {/* YES / NO */}
        <div className="flex gap-2">
          <button onClick={handleTrade} className="flex-1 py-2 rounded-lg text-xs font-bold bg-[#00d26a]/10 text-[#00d26a] border border-[#00d26a]/30 hover:bg-[#00d26a]/20 transition-all">
            {!isAuthenticated && <Lock size={10} className="inline mr-1" />}
            YES {market.yesPrice}¢
          </button>
          <button onClick={handleTrade} className="flex-1 py-2 rounded-lg text-xs font-bold bg-[#ff4757]/10 text-[#ff4757] border border-[#ff4757]/30 hover:bg-[#ff4757]/20 transition-all">
            {!isAuthenticated && <Lock size={10} className="inline mr-1" />}
            NO {market.noPrice}¢
          </button>
        </div>
      </div>
    </Link>
  );
}

export default function QuickBetsBanner({ markets }: { markets: Market[] }) {
  const quickBets = markets.filter(m => m.isQuickBet);
  if (quickBets.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Zap size={18} className="text-[#fbbf24]" />
        <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>
          5-Minute Quick Bets
        </h2>
        <div className="w-2 h-2 bg-[#ff4757] rounded-full animate-pulse" />
        <span className="text-xs text-[#ff4757] font-bold">LIVE</span>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {quickBets.map(m => (
          <QuickBetCard key={m.id} market={m} />
        ))}
      </div>
    </div>
  );
}
