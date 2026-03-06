import { create } from 'zustand';
import { WalletState, Position, AuthState, BeulaBetUser } from '@/types';

interface AppStore extends WalletState, AuthState {
  // Auth actions
  loginWithBeulaBet: () => void;
  logout: () => void;
  setAuthLoading: (loading: boolean) => void;
  // Wallet actions
  connectWallet: (type: WalletState['walletType']) => void;
  disconnectWallet: () => void;
  addPosition: (position: Position) => void;
  // UI state
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
}

const MOCK_USER: BeulaBetUser = {
  id: 'bb-usr-7742',
  username: 'allan_zw',
  displayName: 'Allan M.',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  balance: 2450.00,
  email: 'allan@beulabet.co.zw',
  tier: 'vip',
  joinedAt: '2025-06-15T00:00:00Z',
};

export const useStore = create<AppStore>((set) => ({
  // Auth state
  isAuthenticated: false,
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoading: false,
  showLoginModal: false,

  loginWithBeulaBet: () => {
    set({ isLoading: true });
    // Simulate OAuth flow
    setTimeout(() => {
      set({
        isAuthenticated: true,
        user: MOCK_USER,
        accessToken: 'bb_access_eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.mock',
        refreshToken: 'bb_refresh_dGhpcyBpcyBhIG1vY2sgcmVmcmVzaCB0b2tlbg.mock',
        isLoading: false,
        showLoginModal: false,
        connected: true,
        balance: MOCK_USER.balance,
        walletType: 'ecocash',
      });
    }, 1500);
  },

  logout: () => set({
    isAuthenticated: false,
    user: null,
    accessToken: null,
    refreshToken: null,
    connected: false,
    address: null,
    balance: 0,
    walletType: null,
    positions: [],
  }),

  setAuthLoading: (loading) => set({ isLoading: loading }),
  setShowLoginModal: (show) => set({ showLoginModal: show }),

  // Wallet state
  connected: false,
  address: null,
  balance: 0,
  positions: [],
  walletType: null,

  connectWallet: (type) => set({
    connected: true,
    walletType: type,
    address: type === 'crypto'
      ? '0x742d...F3a8'
      : type === 'ecocash'
        ? '+263 77•••• 234'
        : type === 'innbucks'
          ? 'INB-••••-7891'
          : '+263 71•••• 567',
    balance: 2450.00,
    positions: [
      { marketId: 'scottland-treble', marketQuestion: 'Scottland FC to win PSL, Castle Cup & CAF CL group?', side: 'YES', shares: 150, avgPrice: 0.28, currentPrice: 0.32, pnl: 6.00 },
      { marketId: 'wicknell-cars-10', marketQuestion: 'Wicknell to give out 10+ cars this month?', side: 'YES', shares: 200, avgPrice: 0.72, currentPrice: 0.78, pnl: 12.00 },
      { marketId: 'iran-ceasefire', marketQuestion: 'Iran-US ceasefire within 30 days?', side: 'NO', shares: 100, avgPrice: 0.65, currentPrice: 0.58, pnl: 7.00 },
    ],
  }),

  disconnectWallet: () => set({ connected: false, address: null, balance: 0, positions: [], walletType: null }),

  // UI state
  selectedCategory: 'All',
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
  addPosition: (position) => set((state) => ({ positions: [...state.positions, position] })),
}));
