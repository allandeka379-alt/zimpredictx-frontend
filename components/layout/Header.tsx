'use client';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Zap, LogOut, ChevronDown, Wallet, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import SearchBar from '@/components/ui/SearchBar';

export default function Header() {
  const { isAuthenticated, user, logout, setShowLoginModal, balance } = useStore();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#21262d] bg-[#0d1117]/95 backdrop-blur-xl">
      {/* Top bar - Beula Bet branding */}
      <div className="bg-black border-b border-[#21262d]">
        <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">
          <a href="https://beulabet.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src="/beulabet-logo.png" alt="Beula Bet" className="h-5 w-auto" />
          </a>
          <div className="flex items-center gap-3 text-[10px] sm:text-xs text-gray-500">
            <span className="hidden sm:inline">🟢 Markets Open</span>
            <span>{new Date().toLocaleDateString('en-ZW', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d26a] to-[#00a854] flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>
                ZimPredict<span className="text-[#00d26a]">X</span>
              </span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: '/', label: 'Markets', icon: BarChart3 },
              { href: '/portfolio', label: 'Portfolio', icon: Wallet },
            ].map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-[#161b22] rounded-lg transition-all">
                <Icon size={14} />
                {label}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className="flex-1 max-w-xs hidden lg:block">
            <SearchBar />
          </div>

          {/* Auth section */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-2 bg-[#161b22] border border-[#30363d] rounded-xl hover:border-[#2563eb]/50 transition-all"
              >
                <img src={user.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-medium text-white">{user.displayName}</div>
                  <div className="text-[10px] text-[#00d26a] font-mono">${balance.toFixed(2)}</div>
                </div>
                <ChevronDown size={14} className="text-gray-400" />
              </button>
              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                  <div className="absolute right-0 top-full mt-2 w-56 bg-[#161b22] border border-[#30363d] rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="p-3 border-b border-[#21262d]">
                      <div className="text-sm font-medium text-white">{user.displayName}</div>
                      <div className="text-xs text-gray-400">{user.email}</div>
                      <div className="mt-1 inline-block px-2 py-0.5 bg-[#2563eb]/10 text-[#2563eb] text-[10px] font-bold rounded-full uppercase">{user.tier}</div>
                    </div>
                    <Link href="/portfolio" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-300 hover:bg-[#21262d] transition-colors">
                      <Wallet size={14} /> Portfolio
                    </Link>
                    <a href="https://beulabet.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-300 hover:bg-[#21262d] transition-colors">
                      <img src="/beulabet-logo.png" alt="" className="h-3.5 w-auto" /> Beula Bet Account
                    </a>
                    <button onClick={() => { logout(); setShowUserMenu(false); }} className="flex items-center gap-2 px-3 py-2.5 text-sm text-red-400 hover:bg-[#21262d] transition-colors w-full text-left">
                      <LogOut size={14} /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#ffffff', fontFamily: 'Sora, sans-serif' }}
            >
              <img src="/beulabet-logo.png" alt="" className="h-4 w-auto hidden sm:block" />
              <span className="hidden sm:inline">Login with Beula Bet</span>
              <span className="sm:hidden">Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
