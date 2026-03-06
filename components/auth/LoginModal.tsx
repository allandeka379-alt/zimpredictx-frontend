'use client';
import { useStore } from '@/store/useStore';
import { X, Zap, TrendingUp, Lock } from 'lucide-react';

export default function LoginModal() {
  const { showLoginModal, setShowLoginModal, loginWithBeulaBet, isLoading } = useStore();
  if (!showLoginModal) return null;

  const handleLogin = () => {
    // In production: redirect to beulabet.com OAuth
    // window.location.href = 'https://beulabet.com/oauth/authorize?client_id=zimpredictx&redirect_uri=...';
    // For demo: simulate the login flow
    loginWithBeulaBet();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowLoginModal(false)} />
      <div className="relative w-full max-w-md bg-[#161b22] border border-[#30363d] rounded-2xl overflow-hidden shadow-2xl">
        {/* Top accent bar */}
        <div className="h-1.5 bg-gradient-to-r from-[#2563eb] via-[#ef4444] to-[#2563eb]" />

        <button onClick={() => setShowLoginModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10">
          <X size={20} />
        </button>

        <div className="p-8">
          {/* Beula Bet logo */}
          <div className="text-center mb-6">
            <div className="inline-block mb-4 bg-black rounded-xl p-4">
              <img src="/beulabet-logo.png" alt="Beula Bet" className="h-14 w-auto mx-auto" />
            </div>
            <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>
              Login to ZimPredictX
            </h2>
            <p className="text-gray-400 text-sm">
              Use your Beula Bet account to access prediction markets
            </p>
          </div>

          {/* What you get */}
          <div className="space-y-3 mb-6">
            {[
              { icon: TrendingUp, text: 'Trade prediction markets with real odds', color: '#00d26a' },
              { icon: Zap, text: '5-minute quick bets on live PSL matches', color: '#fbbf24' },
              { icon: Lock, text: 'Secured by your Beula Bet wallet', color: '#58a6ff' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 bg-[#0d1117] rounded-lg border border-[#21262d]">
                <item.icon size={18} style={{ color: item.color }} />
                <span className="text-gray-300 text-sm">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Login button - styled to match Beula Bet branding (blue/red) */}
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 relative overflow-hidden group disabled:opacity-70"
            style={{
              background: isLoading ? '#30363d' : 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: '#ffffff',
              fontFamily: 'Sora, sans-serif',
            }}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Connecting to Beula Bet...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <img src="/beulabet-logo.png" alt="" className="h-6 w-auto" />
                <span>Login with Beula Bet</span>
              </div>
            )}
          </button>

          {/* Link to beulabet.com */}
          <p className="text-center text-gray-500 text-xs mt-4">
            Don&apos;t have an account?{' '}
            <a href="https://beulabet.com/" target="_blank" rel="noopener noreferrer" className="text-[#2563eb] hover:underline font-medium">
              Sign up at beulabet.com
            </a>
          </p>

          {/* Powered by badge */}
          <div className="mt-4 pt-4 border-t border-[#21262d] text-center">
            <span className="text-[10px] text-gray-600 tracking-wider uppercase">Prediction Markets Powered by</span>
            <div className="mt-1">
              <a href="https://beulabet.com/" target="_blank" rel="noopener noreferrer" className="inline-block">
                <img src="/beulabet-logo.png" alt="Beula Bet" className="h-6 w-auto mx-auto opacity-60 hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
