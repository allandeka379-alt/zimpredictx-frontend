'use client';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LoginModal from '@/components/auth/LoginModal';
import { useStore } from '@/store/useStore';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

export default function PortfolioPage() {
  const { isAuthenticated, user, positions, balance, setShowLoginModal } = useStore();

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <LoginModal />
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {!isAuthenticated ? (
          <div className="text-center py-20">
            <div className="inline-block mb-6 bg-black rounded-xl p-6">
              <img src="/beulabet-logo.png" alt="Beula Bet" className="h-16 w-auto mx-auto" />
            </div>
            <h1 className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'Sora, sans-serif' }}>Your Portfolio</h1>
            <p className="text-gray-400 mb-8">Login with Beula Bet to view your positions and trade history</p>
            <button
              onClick={() => setShowLoginModal(true)}
              className="px-8 py-3.5 rounded-xl font-bold text-base"
              style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#ffffff', fontFamily: 'Sora, sans-serif' }}
            >
              <div className="flex items-center gap-2">
                <img src="/beulabet-logo.png" alt="" className="h-5 w-auto" /> Login with Beula Bet
              </div>
            </button>
          </div>
        ) : (
          <>
            {/* Portfolio header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-black text-white" style={{ fontFamily: 'Sora, sans-serif' }}>Portfolio</h1>
                <p className="text-sm text-gray-400 mt-1">Welcome back, {user?.displayName}</p>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Balance</div>
                <div className="text-2xl font-bold text-[#00d26a]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  ${balance.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Total P&L', value: `+$${positions.reduce((s, p) => s + p.pnl, 0).toFixed(2)}`, color: '#00d26a' },
                { label: 'Open Positions', value: String(positions.length), color: '#fbbf24' },
                { label: 'Win Rate', value: '67%', color: '#58a6ff' },
              ].map((s, i) => (
                <div key={i} className="bg-[#161b22] border border-[#21262d] rounded-xl p-4 text-center">
                  <div className="text-xl font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Positions table */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#21262d]">
                <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>Open Positions</h2>
              </div>
              <div className="divide-y divide-[#21262d]">
                {positions.map((pos, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-[#21262d]/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{pos.marketQuestion}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${pos.side === 'YES' ? 'bg-[#00d26a]/10 text-[#00d26a]' : 'bg-[#ff4757]/10 text-[#ff4757]'}`}>
                          {pos.side}
                        </span>
                        <span className="text-[10px] text-gray-500">{pos.shares} shares @ {(pos.avgPrice * 100).toFixed(0)}¢</span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-sm font-bold font-mono flex items-center gap-1 ${pos.pnl >= 0 ? 'text-[#00d26a]' : 'text-[#ff4757]'}`}>
                        {pos.pnl >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {pos.pnl >= 0 ? '+' : ''}${pos.pnl.toFixed(2)}
                      </div>
                      <div className="text-[10px] text-gray-500 font-mono">{(pos.currentPrice * 100).toFixed(0)}¢</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
