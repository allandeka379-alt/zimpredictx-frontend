'use client';
import { useStore } from '@/store/useStore';
import { Lock } from 'lucide-react';

export default function AuthOverlay({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, setShowLoginModal } = useStore();

  if (isAuthenticated) return <>{children}</>;

  return (
    <div className="relative">
      <div className="blur-[6px] pointer-events-none select-none opacity-60">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center p-8 bg-[#161b22]/90 backdrop-blur-sm border border-[#30363d] rounded-2xl max-w-sm mx-4">
          <div className="w-16 h-16 mx-auto mb-4 bg-[#2563eb]/10 rounded-full flex items-center justify-center">
            <Lock className="text-[#2563eb]" size={28} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>
            Login Required
          </h3>
          <p className="text-gray-400 text-sm mb-6">
            Sign in with your Beula Bet account to trade on prediction markets
          </p>
          <button
            onClick={() => setShowLoginModal(true)}
            className="px-6 py-3 rounded-xl font-bold text-sm transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#ffffff', fontFamily: 'Sora, sans-serif' }}
          >
            <div className="flex items-center gap-2">
              <img src="/beulabet-logo.png" alt="" className="h-4 w-auto" />
              <span>Login with Beula Bet</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
