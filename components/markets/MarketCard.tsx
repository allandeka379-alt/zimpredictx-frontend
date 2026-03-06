'use client';
import Link from 'next/link';
import { Market } from '@/types';
import { useStore } from '@/store/useStore';
import { Clock, Users, TrendingUp, Zap, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';

function CountdownTimer({ endDate, isQuickBet }: { endDate: string; isQuickBet: boolean }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [urgency, setUrgency] = useState<'normal' | 'warning' | 'critical'>('normal');

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime();
      const end = new Date(endDate).getTime();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('ENDED');
        setUrgency('critical');
        return;
      }

      if (isQuickBet) {
        const mins = Math.floor(diff / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${mins}:${secs.toString().padStart(2, '0')}`);
        setUrgency(mins < 1 ? 'critical' : mins < 3 ? 'warning' : 'normal');
      } else {
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        if (days > 30) {
          setTimeLeft(`${Math.floor(days / 30)}mo ${days % 30}d`);
        } else if (days > 0) {
          setTimeLeft(`${days}d ${hours}h`);
        } else {
          const mins = Math.floor((diff % 3600000) / 60000);
          setTimeLeft(`${hours}h ${mins}m`);
          setUrgency(hours < 6 ? 'warning' : 'normal');
        }
      }
    };
    update();
    const interval = setInterval(update, isQuickBet ? 1000 : 60000);
    return () => clearInterval(interval);
  }, [endDate, isQuickBet]);

  const colors = {
    normal: 'text-gray-400 bg-[#21262d]',
    warning: 'text-[#fbbf24] bg-[#fbbf24]/10',
    critical: 'text-[#ff4757] bg-[#ff4757]/10 animate-pulse',
  };

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono ${colors[urgency]}`}>
      <Clock size={10} />
      <span>{timeLeft}</span>
    </div>
  );
}

export default function MarketCard({ market }: { market: Market }) {
  const { isAuthenticated, setShowLoginModal } = useStore();
  const yesWidth = market.yesPrice;

  const categoryColors: Record<string, string> = {
    'Sports': '#00d26a',
    'Politics': '#58a6ff',
    'Economy': '#fbbf24',
    'Crypto': '#f97316',
    'Entertainment': '#e879f9',
    'Elections': '#58a6ff',
    'Quick Bets': '#ff4757',
    'Global': '#06b6d4',
    'War & Conflict': '#ff4757',
    'Viral & Culture': '#fbbf24',
  };

  const catColor = categoryColors[market.category] || '#8b949e';

  const handleTrade = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      setShowLoginModal(true);
    }
  };

  const formatVol = (v: number) => v >= 1000000 ? `$${(v / 1000000).toFixed(1)}M` : v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v}`;

  return (
    <Link href={`/markets/${market.id}`} className="block group">
      <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden hover:border-[#30363d] transition-all duration-300 hover:shadow-lg hover:shadow-[#00d26a]/5 h-full flex flex-col">
        {/* Image header */}
        <div className="relative h-36 overflow-hidden">
          <img
            src={market.imageUrl}
            alt={market.question}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold text-black" style={{ backgroundColor: catColor }}>
              {market.category}
            </span>
            {market.isLive && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-[#ff4757]/90 rounded-md text-[10px] font-bold text-white">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                LIVE
              </span>
            )}
          </div>

          {/* Countdown - top right */}
          <div className="absolute top-2 right-2">
            <CountdownTimer endDate={market.endDate} isQuickBet={market.isQuickBet} />
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-sm font-bold text-white mb-2 leading-snug line-clamp-2 group-hover:text-[#00d26a] transition-colors" style={{ fontFamily: 'Sora, sans-serif' }}>
            {market.question}
          </h3>

          {/* Probability bar */}
          <div className="mb-3">
            <div className="h-2 bg-[#21262d] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${yesWidth}%`,
                  background: `linear-gradient(90deg, #00d26a, ${yesWidth > 60 ? '#00d26a' : yesWidth < 40 ? '#ff4757' : '#fbbf24'})`,
                }}
              />
            </div>
          </div>

          {/* YES / NO buttons */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={handleTrade}
              className="flex-1 py-2 rounded-lg text-xs font-bold transition-all hover:brightness-110 relative overflow-hidden"
              style={{ background: '#00d26a20', color: '#00d26a', border: '1px solid #00d26a40' }}
            >
              {!isAuthenticated && <Lock size={10} className="inline mr-1" />}
              YES {market.yesPrice}¢
            </button>
            <button
              onClick={handleTrade}
              className="flex-1 py-2 rounded-lg text-xs font-bold transition-all hover:brightness-110 relative overflow-hidden"
              style={{ background: '#ff475720', color: '#ff4757', border: '1px solid #ff475740' }}
            >
              {!isAuthenticated && <Lock size={10} className="inline mr-1" />}
              NO {market.noPrice}¢
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-[10px] text-gray-500 mt-auto">
            <div className="flex items-center gap-1">
              <TrendingUp size={10} />
              <span>{formatVol(market.volume)} vol</span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={10} />
              <span>{market.traders.toLocaleString()}</span>
            </div>
            {market.isQuickBet && (
              <div className="flex items-center gap-1 text-[#ff4757]">
                <Zap size={10} />
                <span>{market.quickBetDuration}min</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
