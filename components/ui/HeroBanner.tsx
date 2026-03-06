'use client';
import { useStore } from '@/store/useStore';
import { Zap, TrendingUp, Users, Shield } from 'lucide-react';

export default function HeroBanner() {
  const { isAuthenticated, setShowLoginModal } = useStore();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#21262d] mb-8" style={{ background: 'linear-gradient(135deg, #0a0e14 0%, #111820 50%, #0d1117 100%)' }}>
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, #00d26a 1px, transparent 1px), radial-gradient(circle at 75% 50%, #fbbf24 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="relative flex flex-col lg:flex-row items-center">
        {/* Left: Text content */}
        <div className="flex-1 p-6 lg:p-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00d26a]/10 border border-[#00d26a]/30 rounded-full mb-4">
            <div className="w-2 h-2 bg-[#00d26a] rounded-full animate-pulse" />
            <span className="text-[#00d26a] text-xs font-bold tracking-wider">LIVE MARKETS</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black text-white mb-3 leading-tight" style={{ fontFamily: 'Sora, sans-serif' }}>
            Predict What Happens<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d26a] via-[#fbbf24] to-[#00d26a]">
              in Zimbabwe & Beyond
            </span>
          </h1>
          <p className="text-gray-400 text-sm lg:text-base mb-6 max-w-lg">
            Trade on Wicknell&apos;s next car gift, the Iran war, PSL matches, and more.
            5-minute quick bets available now.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-6 justify-center lg:justify-start mb-6">
            {[
              { icon: TrendingUp, value: '$8.2M', label: 'Total Volume' },
              { icon: Users, value: '12,400+', label: 'Traders' },
              { icon: Zap, value: '24', label: 'Live Markets' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center gap-1 justify-center mb-0.5">
                  <stat.icon size={14} className="text-[#00d26a]" />
                  <span className="text-white font-bold text-lg" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{stat.value}</span>
                </div>
                <span className="text-gray-500 text-xs">{stat.label}</span>
              </div>
            ))}
          </div>

          {!isAuthenticated && (
            <button
              onClick={() => setShowLoginModal(true)}
              className="px-8 py-3.5 rounded-xl font-bold text-base transition-all hover:scale-105 shadow-lg shadow-[#fbbf24]/20"
              style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', color: '#0d1117', fontFamily: 'Sora, sans-serif' }}
            >
              <div className="flex items-center gap-2">
                <Shield size={18} />
                <span>Start Trading with Beula Bet</span>
              </div>
            </button>
          )}
        </div>

        {/* Right: Hero image - black man celebrating with cash */}
        <div className="relative w-full lg:w-[420px] h-64 lg:h-[360px] shrink-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=800&h=700&fit=crop&crop=center"
            alt="Celebration"
            className="w-full h-full object-cover object-top"
          />
          {/* Gradient fade on left side to blend with text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117] via-transparent to-transparent lg:block hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />

          {/* Floating badge */}
          <div className="absolute bottom-4 right-4 px-4 py-2 bg-[#00d26a] rounded-lg shadow-lg shadow-[#00d26a]/30">
            <span className="text-black font-black text-sm" style={{ fontFamily: 'Sora, sans-serif' }}>💰 PUT IT IN THE POCKET</span>
          </div>
        </div>
      </div>
    </div>
  );
}
