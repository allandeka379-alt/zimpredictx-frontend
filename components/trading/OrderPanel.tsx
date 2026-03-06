'use client';
import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Lock, ChevronDown } from 'lucide-react';

export default function OrderPanel({ yesPrice, noPrice }: { yesPrice: number; noPrice: number }) {
  const { isAuthenticated, setShowLoginModal, balance, walletType, connected, connectWallet } = useStore();
  const [side, setSide] = useState<'YES' | 'NO'>('YES');
  const [amount, setAmount] = useState('10');
  const [showWalletPicker, setShowWalletPicker] = useState(false);

  const price = side === 'YES' ? yesPrice / 100 : noPrice / 100;
  const shares = Number(amount) / price;
  const potentialPayout = shares * 1;
  const profit = potentialPayout - Number(amount);

  const wallets = [
    { type: 'ecocash' as const, name: 'EcoCash', icon: 'https://img.icons8.com/color/48/mobile-payment.png' },
    { type: 'innbucks' as const, name: 'InnBucks', icon: 'https://img.icons8.com/color/48/money-transfer.png' },
    { type: 'onemoney' as const, name: 'OneMoney', icon: 'https://img.icons8.com/color/48/wallet--v1.png' },
    { type: 'crypto' as const, name: 'MetaMask', icon: 'https://img.icons8.com/color/48/metamask-logo.png' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6 text-center">
        <Lock className="mx-auto text-gray-500 mb-3" size={32} />
        <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>Login to Trade</h3>
        <p className="text-gray-400 text-sm mb-4">Sign in with Beula Bet to place your bets</p>
        <button
          onClick={() => setShowLoginModal(true)}
          className="w-full py-3 rounded-xl font-bold text-sm"
          style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#ffffff', fontFamily: 'Sora, sans-serif' }}
        >
          <div className="flex items-center justify-center gap-2">
            <img src="/beulabet-logo.png" alt="" className="h-4 w-auto" /> Login with Beula Bet
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden">
      {/* YES/NO toggle */}
      <div className="flex">
        <button onClick={() => setSide('YES')} className={`flex-1 py-3 text-sm font-bold transition-all ${side === 'YES' ? 'bg-[#00d26a]/20 text-[#00d26a] border-b-2 border-[#00d26a]' : 'text-gray-500 hover:text-gray-300'}`}>
          YES {yesPrice}¢
        </button>
        <button onClick={() => setSide('NO')} className={`flex-1 py-3 text-sm font-bold transition-all ${side === 'NO' ? 'bg-[#ff4757]/20 text-[#ff4757] border-b-2 border-[#ff4757]' : 'text-gray-500 hover:text-gray-300'}`}>
          NO {noPrice}¢
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Wallet picker */}
        {!connected ? (
          <div>
            <label className="text-xs text-gray-500 mb-2 block">Select Payment Method</label>
            <div className="grid grid-cols-2 gap-2">
              {wallets.map(w => (
                <button key={w.type} onClick={() => connectWallet(w.type)} className="flex items-center gap-2 px-3 py-2 bg-[#0d1117] border border-[#21262d] rounded-lg hover:border-[#fbbf24]/50 transition-all text-left">
                  <img src={w.icon} alt="" className="w-5 h-5" />
                  <span className="text-xs text-gray-300">{w.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative">
            <label className="text-xs text-gray-500 mb-1 block">Payment Method</label>
            <button onClick={() => setShowWalletPicker(!showWalletPicker)} className="w-full flex items-center justify-between px-3 py-2 bg-[#0d1117] border border-[#21262d] rounded-lg">
              <div className="flex items-center gap-2">
                <img src={wallets.find(w => w.type === walletType)?.icon || ''} alt="" className="w-4 h-4" />
                <span className="text-xs text-gray-300">{wallets.find(w => w.type === walletType)?.name}</span>
              </div>
              <ChevronDown size={14} className="text-gray-500" />
            </button>
            {showWalletPicker && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl z-10">
                {wallets.map(w => (
                  <button key={w.type} onClick={() => { connectWallet(w.type); setShowWalletPicker(false); }} className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#21262d] transition-colors text-left">
                    <img src={w.icon} alt="" className="w-4 h-4" />
                    <span className="text-xs text-gray-300">{w.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Amount */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#0d1117] border border-[#21262d] rounded-lg text-white text-sm font-mono focus:border-[#00d26a] focus:outline-none transition-colors"
          />
          <div className="flex gap-1 mt-2">
            {[5, 10, 25, 50, 100].map(v => (
              <button key={v} onClick={() => setAmount(String(v))} className="flex-1 py-1 text-[10px] bg-[#21262d] text-gray-400 rounded hover:bg-[#30363d] transition-colors">
                ${v}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-[#0d1117] rounded-lg p-3 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Avg price</span>
            <span className="text-white font-mono">{(price * 100).toFixed(1)}¢</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Shares</span>
            <span className="text-white font-mono">{shares.toFixed(1)}</span>
          </div>
          <div className="flex justify-between text-xs border-t border-[#21262d] pt-2">
            <span className="text-gray-500">Potential payout</span>
            <span className="text-[#00d26a] font-bold font-mono">${potentialPayout.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Potential profit</span>
            <span className="text-[#00d26a] font-bold font-mono">+${profit.toFixed(2)}</span>
          </div>
        </div>

        {/* Trade button */}
        <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all hover:brightness-110 ${side === 'YES' ? 'bg-[#00d26a] text-black' : 'bg-[#ff4757] text-white'}`} style={{ fontFamily: 'Sora, sans-serif' }}>
          Buy {side} — ${amount}
        </button>

        <div className="text-center text-[10px] text-gray-600">
          Balance: <span className="text-gray-400 font-mono">${balance.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
