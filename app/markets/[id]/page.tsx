'use client';
import { useParams } from 'next/navigation';
import { MOCK_MARKETS } from '@/data/markets';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PriceChart from '@/components/trading/PriceChart';
import OrderPanel from '@/components/trading/OrderPanel';
import OrderBook from '@/components/trading/OrderBook';
import CommentsSection from '@/components/trading/CommentsSection';
import LoginModal from '@/components/auth/LoginModal';
import AuthOverlay from '@/components/auth/AuthOverlay';
import { useStore } from '@/store/useStore';
import { Clock, Users, TrendingUp, Zap, ArrowLeft, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

function DetailCountdown({ endDate, isQuickBet }: { endDate: string; isQuickBet: boolean }) {
  const [text, setText] = useState('');
  useEffect(() => {
    const update = () => {
      const diff = new Date(endDate).getTime() - Date.now();
      if (diff <= 0) { setText('ENDED'); return; }
      if (isQuickBet) {
        const m = Math.floor(diff / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        setText(`${m}:${s.toString().padStart(2, '0')}`);
      } else {
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        setText(d > 0 ? `${d}d ${h}h remaining` : `${h}h remaining`);
      }
    };
    update();
    const i = setInterval(update, isQuickBet ? 1000 : 60000);
    return () => clearInterval(i);
  }, [endDate, isQuickBet]);
  return <span>{text}</span>;
}

export default function MarketDetailPage() {
  const params = useParams();
  const { isAuthenticated } = useStore();
  const market = MOCK_MARKETS.find(m => m.id === params.id);

  if (!market) {
    return (
      <div className="min-h-screen bg-[#0d1117] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Market Not Found</h1>
          <Link href="/" className="text-[#00d26a] hover:underline">Back to markets</Link>
        </div>
      </div>
    );
  }

  const formatVol = (v: number) => v >= 1000000 ? `$${(v / 1000000).toFixed(1)}M` : `$${(v / 1000).toFixed(0)}K`;

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <LoginModal />
      <Header />

      {/* Hero image */}
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img src={market.imageUrl} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/60 to-transparent" />
        <div className="absolute top-4 left-4">
          <Link href="/" className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d1117]/80 backdrop-blur-sm rounded-lg text-sm text-gray-300 hover:text-white transition-colors border border-[#21262d]">
            <ArrowLeft size={14} /> Back
          </Link>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 -mt-16 relative z-10">
        {/* Title section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            {market.isLive && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-[#ff4757]/20 rounded-md text-[10px] font-bold text-[#ff4757]">
                <div className="w-1.5 h-1.5 bg-[#ff4757] rounded-full animate-pulse" /> LIVE
              </span>
            )}
            {market.isQuickBet && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-[#fbbf24]/20 rounded-md text-[10px] font-bold text-[#fbbf24]">
                <Zap size={10} /> {market.quickBetDuration}min
              </span>
            )}
            <span className="px-2 py-0.5 bg-[#21262d] rounded-md text-[10px] font-bold text-gray-400">
              {market.category}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-3" style={{ fontFamily: 'Sora, sans-serif' }}>
            {market.question}
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed max-w-3xl">{market.description}</p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            {[
              { icon: TrendingUp, label: 'Volume', value: formatVol(market.volume) },
              { icon: Users, label: 'Traders', value: market.traders.toLocaleString() },
              { icon: Clock, label: 'Ends', value: <DetailCountdown endDate={market.endDate} isQuickBet={market.isQuickBet} /> },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                <s.icon size={12} />
                <span>{s.label}:</span>
                <span className="text-gray-300 font-medium">{s.value}</span>
              </div>
            ))}
            <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors ml-auto">
              <Share2 size={12} /> Share
            </button>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PriceChart data={market.priceHistory} />
            <OrderBook data={market.orderBook} />
            <CommentsSection comments={market.comments} />

            {/* Resolution rules */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-4">
              <h3 className="text-sm font-bold text-white mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>Resolution Rules</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{market.resolutionRules}</p>
            </div>
          </div>
          <div className="space-y-6">
            <OrderPanel yesPrice={market.yesPrice} noPrice={market.noPrice} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
